// Vivan's Dino Card Generator - Main Script
// Handles UI interactions, card generation, and export functionality

// Global state
let dinosaurs = [];
let playerPhoto = null;
let playerName = 'Vivan';
let deckTitle = 'Dino Battle Cards';
let generatedCards = new Map(); // Store generated card data

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    await loadDinosaurs();
    initializeUI();
    loadSavedSettings();
});

// Load dinosaur data
async function loadDinosaurs() {
    try {
        const response = await fetch('data/dinosaurs.json');
        dinosaurs = await response.json();
        console.log(`Loaded ${dinosaurs.length} dinosaurs`);
        populateDinoSelect();
    } catch (error) {
        console.error('Error loading dinosaurs:', error);
        alert('Failed to load dinosaur data. Please refresh the page.');
    }
}

// Populate dinosaur select dropdown
function populateDinoSelect() {
    const select = document.getElementById('dino-select');
    select.innerHTML = '';

    dinosaurs.forEach(dino => {
        const option = document.createElement('option');
        option.value = dino.id;
        option.textContent = `${dino.name} (${dino.category})`;
        select.appendChild(option);
    });
}

// Initialize UI event listeners
function initializeUI() {
    // Photo upload
    document.getElementById('photo-upload').addEventListener('change', handlePhotoUpload);

    // Text inputs
    document.getElementById('player-name').addEventListener('input', (e) => {
        playerName = e.target.value;
    });

    document.getElementById('deck-title').addEventListener('input', (e) => {
        deckTitle = e.target.value;
    });

    // API key
    document.getElementById('api-key').addEventListener('input', (e) => {
        geminiAPI.setAPIKey(e.target.value);
    });

    // Generation buttons
    document.getElementById('generate-test').addEventListener('click', generateTestCard);
    document.getElementById('generate-batch').addEventListener('click', generateAllCards);
    document.getElementById('generate-selected').addEventListener('click', generateSelectedCards);
    document.getElementById('clear-all').addEventListener('click', clearAllCards);

    // Export buttons
    document.getElementById('export-pdf').addEventListener('click', exportToPDF);
    document.getElementById('download-zip').addEventListener('click', downloadAsZip);
    document.getElementById('print-cards').addEventListener('click', printCards);

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
}

// Load saved settings from localStorage
function loadSavedSettings() {
    geminiAPI.loadAPIKey();
    const savedKey = localStorage.getItem('gemini-api-key');
    if (savedKey) {
        document.getElementById('api-key').value = savedKey;
    }
}

// Handle photo upload
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        playerPhoto = e.target.result;

        // Update preview
        const preview = document.getElementById('photo-preview');
        preview.innerHTML = `<img src="${playerPhoto}" alt="Player photo">`;
    };
    reader.readAsDataURL(file);
}

// Generate test card (T-Rex)
async function generateTestCard() {
    const tRex = dinosaurs.find(d => d.name === 'Tyrannosaurus Rex');
    if (!tRex) {
        alert('T-Rex not found in database!');
        return;
    }

    await generateSingleCard(tRex);
}

// Generate single card
async function generateSingleCard(dino, useReference = false) {
    if (!playerPhoto) {
        alert('Please upload a photo first!');
        return;
    }

    try {
        showProgress(true);
        updateProgress(0, 1, `Generating ${dino.name}...`);

        // Generate prompt
        const prompt = generateDinoPrompt(dino, useReference);
        console.log('Generated prompt:', prompt);

        // Generate image using Gemini API
        let dinoImage;
        try {
            dinoImage = await geminiAPI.generateDinosaurImage(prompt, useReference, dino.id);
        } catch (error) {
            console.warn('API generation failed, using placeholder:', error);
            // Use placeholder for testing
            dinoImage = geminiAPI.generatePlaceholder(dino.name, dino.category);
        }

        // Create card element
        const cardData = {
            dinosaur: dino,
            dinoImage: dinoImage,
            playerPhoto: playerPhoto,
            playerName: playerName,
            deckTitle: deckTitle
        };

        generatedCards.set(dino.id, cardData);
        renderCard(cardData);

        updateProgress(1, 1, 'Complete!');
        setTimeout(() => showProgress(false), 1000);

        updateFilterCounts();

    } catch (error) {
        console.error('Error generating card:', error);
        alert(`Failed to generate card: ${error.message}`);
        showProgress(false);
    }
}

// Generate all 40 cards
async function generateAllCards() {
    if (!playerPhoto) {
        alert('Please upload a photo first!');
        return;
    }

    if (!confirm('Generate all 40 cards? This may take several minutes and will use API credits.')) {
        return;
    }

    const useReference = document.getElementById('use-reference').checked;

    try {
        showProgress(true);

        // Generate reference card first if requested
        if (useReference && generatedCards.size === 0) {
            const tRex = dinosaurs.find(d => d.name === 'Tyrannosaurus Rex');
            await generateSingleCard(tRex, false);

            // Set as reference
            const refCard = generatedCards.get(tRex.id);
            if (refCard && refCard.dinoImage) {
                const base64 = refCard.dinoImage.split(',')[1];
                await geminiAPI.setReferenceImage(base64);
            }
        }

        // Generate remaining cards
        let completed = useReference ? 1 : 0;

        for (const dino of dinosaurs) {
            // Skip if already generated (like T-Rex reference)
            if (generatedCards.has(dino.id)) continue;

            updateProgress(completed, dinosaurs.length, `Generating ${dino.name}...`);

            const prompt = generateDinoPrompt(dino, useReference);

            let dinoImage;
            try {
                dinoImage = await geminiAPI.generateDinosaurImage(prompt, useReference, dino.id);
            } catch (error) {
                console.warn(`API failed for ${dino.name}, using placeholder:`, error);
                dinoImage = geminiAPI.generatePlaceholder(dino.name, dino.category);
            }

            const cardData = {
                dinosaur: dino,
                dinoImage: dinoImage,
                playerPhoto: playerPhoto,
                playerName: playerName,
                deckTitle: deckTitle
            };

            generatedCards.set(dino.id, cardData);
            renderCard(cardData);

            completed++;
            updateProgress(completed, dinosaurs.length, `Generated ${completed} / ${dinosaurs.length}`);

            // Small delay between cards
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        updateProgress(dinosaurs.length, dinosaurs.length, 'All cards generated!');
        updateFilterCounts();
        setTimeout(() => showProgress(false), 2000);

    } catch (error) {
        console.error('Error in batch generation:', error);
        alert(`Batch generation failed: ${error.message}`);
        showProgress(false);
    }
}

// Generate selected cards
async function generateSelectedCards() {
    const select = document.getElementById('dino-select');
    const selectedIds = Array.from(select.selectedOptions).map(opt => parseInt(opt.value));

    if (selectedIds.length === 0) {
        alert('Please select at least one dinosaur!');
        return;
    }

    if (!playerPhoto) {
        alert('Please upload a photo first!');
        return;
    }

    const useReference = document.getElementById('use-reference').checked;

    for (const id of selectedIds) {
        const dino = dinosaurs.find(d => d.id === id);
        if (dino) {
            await generateSingleCard(dino, useReference);
        }
    }
}

// Render card in gallery
function renderCard(cardData) {
    const gallery = document.getElementById('card-gallery');

    // Remove empty state if present
    const emptyState = gallery.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }

    // Clone template
    const template = document.getElementById('card-template');
    const cardContainer = template.querySelector('.card-container').cloneNode(true);
    cardContainer.dataset.dinoId = cardData.dinosaur.id;
    cardContainer.dataset.category = cardData.dinosaur.category;

    // Populate front
    cardContainer.querySelector('.deck-title-display').textContent = cardData.deckTitle;
    cardContainer.querySelector('.player-photo').src = cardData.playerPhoto;
    cardContainer.querySelector('.player-name-display').textContent = cardData.playerName;

    // Populate back
    cardContainer.querySelector('.dino-name').textContent = cardData.dinosaur.name;

    const categoryBadge = cardContainer.querySelector('.dino-category');
    categoryBadge.textContent = cardData.dinosaur.category;
    categoryBadge.classList.add(cardData.dinosaur.category);

    cardContainer.querySelector('.dino-artwork').src = cardData.dinoImage;
    cardContainer.querySelector('.size-value').textContent = `${cardData.dinosaur.size}m`;
    cardContainer.querySelector('.weight-value').textContent = `${cardData.dinosaur.weight}t`;
    cardContainer.querySelector('.speed-value').textContent = `${cardData.dinosaur.speed} km/h`;

    // Render stars
    cardContainer.querySelector('.intelligence-stars').innerHTML = renderStars(cardData.dinosaur.intelligence);
    cardContainer.querySelector('.ferocity-stars').innerHTML = renderStars(cardData.dinosaur.ferocity);

    cardContainer.querySelector('.fun-fact-text').textContent = cardData.dinosaur.funFact;
    cardContainer.querySelector('.battle-number').textContent = cardData.dinosaur.battleValue;

    // Add event listeners
    const card = cardContainer.querySelector('.card');
    cardContainer.querySelector('.flip-btn').addEventListener('click', () => {
        card.classList.toggle('flipped');
    });

    cardContainer.querySelector('.download-btn').addEventListener('click', () => {
        downloadCardImage(cardData);
    });

    cardContainer.querySelector('.regenerate-btn').addEventListener('click', async () => {
        await regenerateCard(cardData.dinosaur.id);
    });

    // Add to gallery
    gallery.appendChild(cardContainer);
}

// Render star rating
function renderStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        stars += i < rating ? '★' : '☆';
    }
    return stars;
}

// Clear all cards
function clearAllCards() {
    if (!confirm('Clear all generated cards?')) return;

    generatedCards.clear();
    geminiAPI.clearCache();

    const gallery = document.getElementById('card-gallery');
    gallery.innerHTML = `
        <div class="empty-state">
            <p>🦴 No cards generated yet</p>
            <p>Upload a photo and generate your first card to get started!</p>
        </div>
    `;

    updateFilterCounts();
}

// Regenerate single card
async function regenerateCard(dinoId) {
    const dino = dinosaurs.find(d => d.id === dinoId);
    if (!dino) return;

    // Remove from cache and generated cards
    geminiAPI.cache.delete(`dino-${dinoId}-true`);
    geminiAPI.cache.delete(`dino-${dinoId}-false`);
    generatedCards.delete(dinoId);

    // Remove from DOM
    const cardElement = document.querySelector(`[data-dino-id="${dinoId}"]`);
    if (cardElement) {
        cardElement.remove();
    }

    // Regenerate
    await generateSingleCard(dino, document.getElementById('use-reference').checked);
}

// Filter cards
function handleFilterClick(event) {
    const filter = event.target.dataset.filter;

    // Update active state
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter cards
    const cards = document.querySelectorAll('.card-container');
    cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Update filter counts
function updateFilterCounts() {
    const counts = {
        all: generatedCards.size,
        carnivore: 0,
        herbivore: 0,
        pterosaur: 0,
        marine: 0
    };

    generatedCards.forEach(card => {
        counts[card.dinosaur.category]++;
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        const filter = btn.dataset.filter;
        btn.textContent = btn.textContent.replace(/\(\d+\)/, `(${counts[filter] || 0})`);
    });
}

// Progress bar helpers
function showProgress(show) {
    document.getElementById('progress-section').style.display = show ? 'block' : 'none';
}

function updateProgress(current, total, message) {
    const percentage = (current / total) * 100;
    document.getElementById('progress-fill').style.width = `${percentage}%`;
    document.getElementById('progress-text').textContent = message || `${current} / ${total} cards generated`;
}

// Download single card as PNG
async function downloadCardImage(cardData) {
    const link = document.createElement('a');
    link.download = `${cardData.dinosaur.name.replace(/\s+/g, '-')}-card.png`;
    link.href = cardData.dinoImage;
    link.click();
}

// Export to PDF
async function exportToPDF() {
    alert('PDF export functionality requires jsPDF library.\nFor now, please use Print Cards to print as PDF.');
    // TODO: Implement jsPDF integration
}

// Download all as ZIP
async function downloadAsZip() {
    alert('ZIP download functionality requires JSZip library.\nYou can download individual cards using the download button on each card.');
    // TODO: Implement JSZip integration
}

// Print cards
function printCards() {
    if (generatedCards.size === 0) {
        alert('No cards to print! Generate some cards first.');
        return;
    }

    window.print();
}

console.log('Vivan\'s Dino Card Generator initialized!');
