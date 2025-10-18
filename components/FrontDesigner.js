// Front Designer Component
// Generates and manages front card template variations

class FrontDesigner {
    constructor(styleRefPanel, geminiAPI) {
        this.styleRefPanel = styleRefPanel;
        this.geminiAPI = geminiAPI;

        this.state = {
            playerName: 'Vivan',
            deckTitle: 'Dino Battle Cards',
            playerPhoto: null,
            photoData: null,
            variations: [],
            selectedVariation: null,
            isLocked: false,
            isGenerating: false
        };

        this.onDesignLocked = null;
    }

    // Initialize the designer
    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Front designer container not found');
            return;
        }

        container.innerHTML = this.renderHTML();
        this.attachEventListeners();
    }

    // Render HTML
    renderHTML() {
        return `
            <div class="front-designer">
                ${this.renderSetupSection()}
                ${this.renderPreviewSection()}
                ${this.renderVariationsSection()}
            </div>
        `;
    }

    // Render setup section
    renderSetupSection() {
        return `
            <div class="front-designer-setup">
                <h2>Setup Card Front</h2>

                <div class="setup-grid">
                    <div class="setup-item">
                        <label for="front-player-name">Player Name:</label>
                        <input
                            type="text"
                            id="front-player-name"
                            value="${this.state.playerName}"
                            ${this.state.isLocked ? 'disabled' : ''}
                        >
                    </div>

                    <div class="setup-item">
                        <label for="front-deck-title">Deck Title:</label>
                        <input
                            type="text"
                            id="front-deck-title"
                            value="${this.state.deckTitle}"
                            ${this.state.isLocked ? 'disabled' : ''}
                        >
                    </div>

                    <div class="setup-item">
                        <label for="front-photo-upload">Player Photo:</label>
                        <input
                            type="file"
                            id="front-photo-upload"
                            accept="image/*"
                            ${this.state.isLocked ? 'disabled' : ''}
                        >
                        ${this.state.playerPhoto ? `
                            <div class="photo-preview-small">
                                <img src="${this.state.photoData}" alt="Player photo">
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    // Render preview section
    renderPreviewSection() {
        const styleData = this.styleRefPanel.getStyleData();
        const hasStyleRef = styleData.hasReference;

        return `
            <div class="front-preview-section">
                <h3>Front Card Preview</h3>

                <div class="preview-container">
                    <div class="card-preview front-card-preview">
                        ${this.state.selectedVariation
                            ? `<img src="${this.state.selectedVariation.imageData}" alt="Front card design">`
                            : this.renderPlaceholderFront()
                        }
                    </div>

                    <div class="preview-actions">
                        ${!this.state.isLocked ? `
                            <button
                                id="generate-front-variations"
                                class="btn btn-primary ${!hasStyleRef || !this.state.playerPhoto || this.state.isGenerating ? 'disabled' : ''}"
                                ${!hasStyleRef || !this.state.playerPhoto || this.state.isGenerating ? 'disabled' : ''}
                            >
                                ${this.state.isGenerating
                                    ? '⏳ Generating...'
                                    : '✨ Generate 5 Front Variations'
                                }
                            </button>
                            ${!hasStyleRef ? '<p class="hint">⬆ Upload a style reference first</p>' : ''}
                            ${!this.state.playerPhoto ? '<p class="hint">⬆ Upload a player photo first</p>' : ''}
                        ` : `
                            <button id="unlock-front-design" class="btn btn-warning">
                                🔓 Unlock to Edit
                            </button>
                            <p class="locked-message">✅ Front design locked and ready!</p>
                        `}
                    </div>
                </div>
            </div>
        `;
    }

    // Render placeholder front card
    renderPlaceholderFront() {
        return `
            <div class="placeholder-front">
                <div class="placeholder-header">
                    <h3>${this.state.deckTitle}</h3>
                </div>
                <div class="placeholder-photo">
                    ${this.state.photoData
                        ? `<img src="${this.state.photoData}" alt="Player">`
                        : '<div class="photo-icon">📸</div>'
                    }
                </div>
                <div class="placeholder-footer">
                    <p>${this.state.playerName}</p>
                </div>
            </div>
        `;
    }

    // Render variations section
    renderVariationsSection() {
        if (this.state.variations.length === 0 && !this.state.isGenerating) {
            return '';
        }

        return `
            <div class="variations-section">
                <h3>${this.state.isGenerating ? 'Generating Variations...' : 'Choose Your Favorite Design'}</h3>

                <div class="variations-grid">
                    ${this.state.variations.map((variation, index) => `
                        <div class="variation-card ${this.state.selectedVariation === variation ? 'selected' : ''}"
                             data-variation-index="${index}">
                            <img src="${variation.imageData}" alt="Variation ${index + 1}">
                            <button class="select-variation-btn">
                                ${this.state.selectedVariation === variation ? '✓ Selected' : 'Select This'}
                            </button>
                        </div>
                    `).join('')}

                    ${this.state.isGenerating ? `
                        <div class="variation-card generating">
                            <div class="loading-spinner"></div>
                            <p>Generating...</p>
                        </div>
                    `.repeat(Math.max(0, 5 - this.state.variations.length)) : ''}
                </div>

                ${this.state.selectedVariation && !this.state.isLocked ? `
                    <div class="lock-design-section">
                        <button id="lock-front-design" class="btn btn-success btn-large">
                            🔒 Lock This Design & Continue
                        </button>
                        <p class="lock-hint">This will become your final front card design</p>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // Attach event listeners
    attachEventListeners() {
        // Player name input
        const nameInput = document.getElementById('front-player-name');
        if (nameInput) {
            nameInput.addEventListener('input', (e) => {
                this.state.playerName = e.target.value;
                this.refresh();
            });
        }

        // Deck title input
        const titleInput = document.getElementById('front-deck-title');
        if (titleInput) {
            titleInput.addEventListener('input', (e) => {
                this.state.deckTitle = e.target.value;
                this.refresh();
            });
        }

        // Photo upload
        const photoInput = document.getElementById('front-photo-upload');
        if (photoInput) {
            photoInput.addEventListener('change', (e) => this.handlePhotoUpload(e));
        }

        // Generate variations button
        const generateBtn = document.getElementById('generate-front-variations');
        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generateVariations());
        }

        // Variation selection
        document.querySelectorAll('.variation-card').forEach(card => {
            card.addEventListener('click', () => {
                const index = parseInt(card.dataset.variationIndex);
                this.selectVariation(index);
            });
        });

        // Lock design button
        const lockBtn = document.getElementById('lock-front-design');
        if (lockBtn) {
            lockBtn.addEventListener('click', () => this.lockDesign());
        }

        // Unlock design button
        const unlockBtn = document.getElementById('unlock-front-design');
        if (unlockBtn) {
            unlockBtn.addEventListener('click', () => this.unlockDesign());
        }
    }

    // Handle photo upload
    handlePhotoUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            this.state.playerPhoto = file;
            this.state.photoData = e.target.result;
            this.refresh();
        };
        reader.readAsDataURL(file);
    }

    // Generate front card variations using Nano Banana
    async generateVariations() {
        if (this.state.isGenerating) return;

        const styleData = this.styleRefPanel.getStyleData();
        if (!styleData.hasReference) {
            alert('Please upload a style reference first!');
            return;
        }

        if (!this.state.playerPhoto) {
            alert('Please upload a player photo first!');
            return;
        }

        this.state.isGenerating = true;
        this.state.variations = [];
        this.refresh();

        try {
            // Generate 5 variations
            for (let i = 0; i < 5; i++) {
                const variation = await this.generateSingleVariation(i);
                this.state.variations.push(variation);
                this.refresh();
            }
        } catch (error) {
            console.error('Error generating variations:', error);
            alert(`Failed to generate variations: ${error.message}`);
        } finally {
            this.state.isGenerating = false;
            this.refresh();
        }
    }

    // Generate a single variation
    async generateSingleVariation(index) {
        const styleData = this.styleRefPanel.getStyleData();
        const stylePrompt = this.styleRefPanel.getStylePromptText();

        const variationPrompts = [
            'modern gradient design with bold typography',
            'vintage retro style with textured background',
            'minimalist clean design with geometric patterns',
            'dynamic action-oriented with angular shapes',
            'elegant sophisticated with ornate borders'
        ];

        const prompt = `
${stylePrompt}

Create a trading card FRONT design for "${this.state.deckTitle}".
Player name: "${this.state.playerName}"

Style variation: ${variationPrompts[index]}

Layout requirements:
- Header area for deck title
- Central circular area for player photo (leave space for photo insertion)
- Footer area for player name
- Card border/frame design
- Background should complement the style reference

DO NOT include the actual player photo - just design the card template.
Size: Standard poker card dimensions (2.5" x 3.5")
Orientation: Portrait
        `.trim();

        console.log(`Generating variation ${index + 1}:`, prompt);

        // TODO: Actually call Gemini API here
        // For now, generate placeholder
        const imageData = await this.generatePlaceholderVariation(index);

        return {
            index,
            prompt,
            imageData,
            style: variationPrompts[index]
        };
    }

    // Generate placeholder variation (temporary)
    async generatePlaceholderVariation(index) {
        // Create SVG placeholder
        const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6'];
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" width="250" height="350" viewBox="0 0 250 350">
                <rect width="250" height="350" fill="${colors[index]}"/>
                <text x="125" y="40" font-family="Arial" font-size="18" fill="white" text-anchor="middle" font-weight="bold">
                    ${this.state.deckTitle}
                </text>
                <circle cx="125" cy="175" r="60" fill="white" opacity="0.3"/>
                <text x="125" y="180" font-family="Arial" font-size="14" fill="white" text-anchor="middle">
                    PHOTO
                </text>
                <text x="125" y="320" font-family="Arial" font-size="16" fill="white" text-anchor="middle" font-weight="bold">
                    ${this.state.playerName}
                </text>
                <text x="125" y="340" font-family="Arial" font-size="12" fill="white" text-anchor="middle" opacity="0.7">
                    Variation ${index + 1}
                </text>
            </svg>
        `;

        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }

    // Select a variation
    selectVariation(index) {
        this.state.selectedVariation = this.state.variations[index];
        this.refresh();
    }

    // Lock the design
    lockDesign() {
        if (!this.state.selectedVariation) {
            alert('Please select a variation first!');
            return;
        }

        this.state.isLocked = true;
        this.refresh();

        if (this.onDesignLocked) {
            this.onDesignLocked(this.getFrontDesignData());
        }
    }

    // Unlock the design
    unlockDesign() {
        if (confirm('Are you sure you want to unlock and edit the front design? This will reset any dinosaur cards you\'ve generated.')) {
            this.state.isLocked = false;
            this.refresh();
        }
    }

    // Get front design data
    getFrontDesignData() {
        return {
            playerName: this.state.playerName,
            deckTitle: this.state.deckTitle,
            playerPhoto: this.state.photoData,
            designTemplate: this.state.selectedVariation,
            isLocked: this.state.isLocked
        };
    }

    // Refresh the UI
    refresh() {
        this.init('tab-front-designer');
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FrontDesigner;
}
