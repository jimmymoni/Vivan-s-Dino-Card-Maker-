// Front Designer Component v3 - Kid-Friendly Redesign
// Step-by-step front card template designer

class FrontDesignerV3 {
    constructor(styleRefSection, geminiAPI) {
        this.styleRefSection = styleRefSection;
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

    init() {
        // Initialize all sections
        this.initStyleReferenceSection();
        this.initPhotoUploadSection();
        this.initCardDetailsSection();
        this.initGenerateVariationsSection();
        this.initVariationsDisplaySection();
    }

    // Section 1: Style Reference (delegated to StyleReferenceSection)
    initStyleReferenceSection() {
        this.styleRefSection.init('style-reference-section');
    }

    // Section 2: Photo Upload
    initPhotoUploadSection() {
        const container = document.getElementById('photo-upload-section');
        if (!container) return;

        container.innerHTML = `
            <div class="flex items-center gap-6">
                <!-- Upload Button -->
                <div>
                    <input type="file" id="player-photo-input" accept="image/*" class="hidden">
                    <button id="photo-upload-btn"
                            class="bg-forest text-sunshine px-8 py-4 rounded-2xl font-bold text-lg hover:bg-deep-forest hover:shadow-lg transition-all flex items-center gap-3 btn-glow ${this.state.isLocked ? 'opacity-50 cursor-not-allowed' : ''}"
                            ${this.state.isLocked ? 'disabled' : ''}>
                        <span class="text-3xl">📸</span>
                        <span>${this.state.playerPhoto ? 'Change Photo' : 'Upload Photo'}</span>
                    </button>
                    <p class="text-sm text-forest mt-2">Recommended: Square photo, clear face</p>
                </div>

                <!-- Photo Preview -->
                ${this.state.photoData ? `
                    <div class="relative">
                        <div class="w-32 h-32 rounded-2xl overflow-hidden shadow-lg border-4 border-forest">
                            <img src="${this.state.photoData}" alt="Player photo" class="w-full h-full object-cover">
                        </div>
                        ${!this.state.isLocked ? `
                            <button id="remove-photo-btn"
                                    class="absolute -top-2 -right-2 bg-deep-forest text-sunshine w-8 h-8 rounded-full hover:bg-forest transition-all font-bold">
                                ×
                            </button>
                        ` : ''}
                    </div>
                ` : `
                    <div class="w-32 h-32 rounded-2xl bg-soft-green/30 border-2 border-soft-green flex items-center justify-center text-6xl">
                        👤
                    </div>
                `}
            </div>
        `;

        this.attachPhotoUploadListeners();
    }

    attachPhotoUploadListeners() {
        const uploadBtn = document.getElementById('photo-upload-btn');
        const fileInput = document.getElementById('player-photo-input');

        if (uploadBtn && fileInput) {
            uploadBtn.addEventListener('click', () => {
                if (!this.state.isLocked) {
                    fileInput.click();
                }
            });

            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    this.handlePhotoUpload(file);
                }
            });
        }

        const removeBtn = document.getElementById('remove-photo-btn');
        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                this.state.playerPhoto = null;
                this.state.photoData = null;
                this.initPhotoUploadSection();
            });
        }
    }

    handlePhotoUpload(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            this.state.playerPhoto = file;
            this.state.photoData = e.target.result;
            this.initPhotoUploadSection();
            this.initGenerateVariationsSection(); // Update generate button state
        };
        reader.readAsDataURL(file);
    }

    // Section 3: Card Details
    initCardDetailsSection() {
        const container = document.getElementById('card-details-section');
        if (!container) return;

        container.innerHTML = `
            <div class="grid md:grid-cols-2 gap-4">
                <!-- Player Name -->
                <div>
                    <label for="player-name-input" class="block text-sm font-semibold text-deep-forest mb-2">
                        Player Name
                    </label>
                    <input type="text"
                           id="player-name-input"
                           value="${this.state.playerName}"
                           ${this.state.isLocked ? 'disabled' : ''}
                           class="w-full px-4 py-3 rounded-xl border-2 border-soft-green focus:border-forest focus:outline-none text-lg font-semibold text-deep-forest ${this.state.isLocked ? 'bg-soft-green/20 cursor-not-allowed' : ''}"
                           placeholder="Enter player name">
                </div>

                <!-- Deck Title -->
                <div>
                    <label for="deck-title-input" class="block text-sm font-semibold text-deep-forest mb-2">
                        Deck Title
                    </label>
                    <input type="text"
                           id="deck-title-input"
                           value="${this.state.deckTitle}"
                           ${this.state.isLocked ? 'disabled' : ''}
                           class="w-full px-4 py-3 rounded-xl border-2 border-soft-green focus:border-forest focus:outline-none text-lg font-semibold text-deep-forest ${this.state.isLocked ? 'bg-soft-green/20 cursor-not-allowed' : ''}"
                           placeholder="Enter deck title">
                </div>
            </div>
        `;

        this.attachCardDetailsListeners();
    }

    attachCardDetailsListeners() {
        const nameInput = document.getElementById('player-name-input');
        if (nameInput) {
            nameInput.addEventListener('input', (e) => {
                this.state.playerName = e.target.value;
            });
        }

        const titleInput = document.getElementById('deck-title-input');
        if (titleInput) {
            titleInput.addEventListener('input', (e) => {
                this.state.deckTitle = e.target.value;
            });
        }
    }

    // Section 4: Generate Variations
    initGenerateVariationsSection() {
        const container = document.getElementById('generate-variations-section');
        if (!container) return;

        const styleData = this.styleRefSection.getStyleData();
        const canGenerate = styleData.hasReference && this.state.playerPhoto && !this.state.isGenerating;

        container.innerHTML = `
            ${this.state.isLocked ? `
                <!-- Locked State -->
                <div class="text-center py-8">
                    <div class="text-6xl mb-4">✅</div>
                    <h3 class="text-2xl font-bold text-forest mb-2">Front Design Locked!</h3>
                    <p class="text-forest mb-4">Your front card template is ready to use.</p>
                    <button id="unlock-design-btn"
                            class="bg-sunshine text-deep-forest px-6 py-3 rounded-xl font-bold hover:bg-sunshine/90 transition-all shadow-md">
                        🔓 Unlock to Edit
                    </button>
                </div>
            ` : `
                <!-- Generate State -->
                <div class="text-center">
                    ${this.state.isGenerating ? `
                        <div class="py-8">
                            <div class="animate-spin w-16 h-16 border-4 border-forest border-t-transparent rounded-full mx-auto mb-4"></div>
                            <p class="text-xl font-semibold text-deep-forest">Generating awesome designs...</p>
                            <p class="text-sm text-forest mt-2">${this.state.variations.length}/5 completed</p>
                        </div>
                    ` : `
                        <button id="generate-variations-btn"
                                class="bg-gradient-to-r from-sunshine to-soft-green text-deep-forest px-12 py-6 rounded-2xl font-bold text-2xl hover:shadow-2xl transition-all accent-glow ${!canGenerate ? 'opacity-50 cursor-not-allowed' : ''}"
                                ${!canGenerate ? 'disabled' : ''}>
                            ✨ Generate 5 Awesome Designs!
                        </button>

                        ${!styleData.hasReference ? `
                            <p class="text-sm text-forest mt-3">⬆️ Upload a style reference image first (Step 1)</p>
                        ` : !this.state.playerPhoto ? `
                            <p class="text-sm text-forest mt-3">⬆️ Upload Vivan's photo first (Step 2)</p>
                        ` : `
                            <p class="text-sm text-forest mt-3">This will take about 1-2 minutes</p>
                        `}
                    `}
                </div>
            `}
        `;

        this.attachGenerateVariationsListeners();
    }

    attachGenerateVariationsListeners() {
        const generateBtn = document.getElementById('generate-variations-btn');
        if (generateBtn) {
            generateBtn.addEventListener('click', () => {
                this.generateVariations();
            });
        }

        const unlockBtn = document.getElementById('unlock-design-btn');
        if (unlockBtn) {
            unlockBtn.addEventListener('click', () => {
                this.unlockDesign();
            });
        }
    }

    // Section 5: Variations Display
    initVariationsDisplaySection() {
        const container = document.getElementById('variations-display-section');
        if (!container) return;

        if (this.state.variations.length === 0 && !this.state.isGenerating) {
            container.classList.add('hidden');
            return;
        }

        container.classList.remove('hidden');

        const gridContainer = document.getElementById('variations-grid-section');
        if (!gridContainer) return;

        gridContainer.innerHTML = `
            <!-- Variations Grid -->
            <div class="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                ${this.state.variations.map((variation, index) => `
                    <div class="variation-card cursor-pointer ${this.state.selectedVariation === variation ? 'ring-4 ring-forest' : 'hover:ring-2 hover:ring-soft-green'} rounded-2xl overflow-hidden shadow-lg transition-all"
                         data-variation-index="${index}">
                        <img src="${variation.imageData}" alt="Design ${index + 1}" class="w-full h-48 object-cover">
                        <div class="p-3 text-center ${this.state.selectedVariation === variation ? 'bg-forest text-white' : 'bg-white'}">
                            <p class="font-bold">${this.state.selectedVariation === variation ? '✓ Selected' : `Design ${index + 1}`}</p>
                        </div>
                    </div>
                `).join('')}

                ${this.state.isGenerating ? Array(5 - this.state.variations.length).fill(0).map(() => `
                    <div class="rounded-2xl overflow-hidden shadow-lg bg-soft-green/30 border-2 border-soft-green flex items-center justify-center h-64">
                        <div class="animate-spin w-12 h-12 border-4 border-forest border-t-transparent rounded-full"></div>
                    </div>
                `).join('') : ''}
            </div>

            <!-- Lock Button -->
            ${this.state.selectedVariation && !this.state.isLocked && !this.state.isGenerating ? `
                <div class="text-center">
                    <button id="lock-design-btn"
                            class="bg-gradient-to-r from-forest to-deep-forest text-sunshine px-12 py-6 rounded-2xl font-bold text-2xl hover:shadow-2xl transition-all btn-glow">
                        🔒 Lock This Design & Continue
                    </button>
                    <p class="text-sm text-forest mt-3">You can unlock and change it later if needed</p>
                </div>
            ` : ''}
        `;

        this.attachVariationsListeners();
    }

    attachVariationsListeners() {
        document.querySelectorAll('.variation-card').forEach(card => {
            card.addEventListener('click', () => {
                const index = parseInt(card.dataset.variationIndex);
                this.selectVariation(index);
            });
        });

        const lockBtn = document.getElementById('lock-design-btn');
        if (lockBtn) {
            lockBtn.addEventListener('click', () => {
                this.lockDesign();
            });
        }
    }

    // Generate Variations
    async generateVariations() {
        if (this.state.isGenerating) return;

        const styleData = this.styleRefSection.getStyleData();
        if (!styleData.hasReference) {
            this.showToast('Please upload a style reference first!', 'warning');
            return;
        }

        if (!this.state.playerPhoto) {
            this.showToast('Please upload a player photo first!', 'warning');
            return;
        }

        this.state.isGenerating = true;
        this.state.variations = [];
        this.initGenerateVariationsSection();
        this.initVariationsDisplaySection();

        try {
            const variationStyles = [
                'modern gradient design with bold typography',
                'vintage retro style with textured background',
                'minimalist clean design with geometric patterns',
                'dynamic action-oriented with angular shapes',
                'elegant sophisticated with ornate borders'
            ];

            for (let i = 0; i < 5; i++) {
                // Generate placeholder for now
                const variation = {
                    index: i,
                    style: variationStyles[i],
                    imageData: await this.generatePlaceholderVariation(i)
                };

                this.state.variations.push(variation);
                this.initVariationsDisplaySection();

                // Simulate API delay
                await new Promise(resolve => setTimeout(resolve, 500));
            }

            this.showToast('All designs generated! Pick your favorite.', 'success');
        } catch (error) {
            console.error('Error generating variations:', error);
            this.showToast('Failed to generate designs. Please try again.', 'error');
        } finally {
            this.state.isGenerating = false;
            this.initGenerateVariationsSection();
            this.initVariationsDisplaySection();
        }
    }

    async generatePlaceholderVariation(index) {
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
                    Design ${index + 1}
                </text>
            </svg>
        `;
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }

    selectVariation(index) {
        this.state.selectedVariation = this.state.variations[index];
        this.initVariationsDisplaySection();
        this.showToast('Design selected! Click "Lock" when ready.', 'info');
    }

    lockDesign() {
        if (!this.state.selectedVariation) {
            this.showToast('Please select a design first!', 'warning');
            return;
        }

        this.state.isLocked = true;
        this.styleRefSection.lockReference();

        // Refresh all sections
        this.initPhotoUploadSection();
        this.initCardDetailsSection();
        this.initGenerateVariationsSection();

        this.showToast('Front design locked! Ready to make dino cards!', 'success');

        // Notify parent
        if (this.onDesignLocked) {
            this.onDesignLocked(this.getFrontDesignData());
        }

        // Switch to dino tab after 2 seconds
        setTimeout(() => {
            if (window.app && window.app.tabNav) {
                window.app.tabNav.switchTab('dino');
            }
        }, 2000);
    }

    unlockDesign() {
        if (confirm('Are you sure you want to unlock? This will reset any dinosaur cards you\'ve generated.')) {
            this.state.isLocked = false;
            this.state.variations = [];
            this.state.selectedVariation = null;
            this.styleRefSection.unlockReference();

            // Refresh all sections
            this.initPhotoUploadSection();
            this.initCardDetailsSection();
            this.initGenerateVariationsSection();
            this.initVariationsDisplaySection();

            this.showToast('Front design unlocked. You can edit again.', 'info');
        }
    }

    getFrontDesignData() {
        return {
            playerName: this.state.playerName,
            deckTitle: this.state.deckTitle,
            playerPhoto: this.state.photoData,
            designTemplate: this.state.selectedVariation,
            isLocked: this.state.isLocked
        };
    }

    isDesignLocked() {
        return this.state.isLocked;
    }

    showToast(message, type = 'info') {
        if (window.app) {
            window.app.showToast(message, type);
        } else {
            alert(message);
        }
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FrontDesignerV3;
}
