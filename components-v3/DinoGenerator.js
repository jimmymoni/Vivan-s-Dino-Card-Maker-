// Dino Generator Component v3 - Kid-Friendly Redesign
// Focused ONLY on dinosaur card generation

class DinoGeneratorV3 {
    constructor(frontDesigner, geminiAPI, dinosaurs) {
        this.frontDesigner = frontDesigner;
        this.geminiAPI = geminiAPI;
        this.dinosaurs = dinosaurs;

        this.state = {
            apiKey: '',
            apiKeyTested: false,
            searchQuery: '',
            filterCategory: 'all',
            sortBy: 'name',
            sortOrder: 'asc',
            selectedDinos: new Set(),
            generatedCards: new Map(),
            isGenerating: false,
            generationProgress: 0
        };
    }

    init() {
        // Check if front design is locked
        if (!this.frontDesigner.isDesignLocked()) {
            this.showFrontNotLockedWarning();
            return;
        }

        this.hideFrontNotLockedWarning();
        this.initAPISettingsSection();
        this.initSearchFilterSection();
        this.initDinosaurGridSection();
        this.initGenerateActionSection();
        this.initGeneratedCardsSection();
    }

    showFrontNotLockedWarning() {
        const warning = document.getElementById('front-not-locked-warning');
        const content = document.getElementById('dino-generator-content');

        if (warning) warning.classList.remove('hidden');
        if (content) content.classList.add('hidden');
    }

    hideFrontNotLockedWarning() {
        const warning = document.getElementById('front-not-locked-warning');
        const content = document.getElementById('dino-generator-content');

        if (warning) warning.classList.add('hidden');
        if (content) content.classList.remove('hidden');
    }

    // Section: API Settings
    initAPISettingsSection() {
        const container = document.getElementById('api-settings-section');
        if (!container) return;

        // Load saved API key
        const savedKey = localStorage.getItem('gemini-api-key');
        if (savedKey) {
            this.state.apiKey = savedKey;
            this.geminiAPI.setAPIKey(savedKey);
        }

        container.innerHTML = `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">
                        Google Gemini API Key
                    </label>
                    <div class="flex gap-3">
                        <input type="password"
                               id="api-key-input"
                               value="${this.state.apiKey}"
                               placeholder="Paste your API key here"
                               class="flex-1 px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-dino-green focus:outline-none font-mono">
                        <button id="test-api-btn"
                                class="bg-sky-blue text-white px-6 py-3 rounded-xl font-bold hover:bg-sky-blue/90 transition-all ${!this.state.apiKey ? 'opacity-50 cursor-not-allowed' : ''}"
                                ${!this.state.apiKey ? 'disabled' : ''}>
                            ${this.state.apiKeyTested ? '✓ Tested' : '🔍 Test'}
                        </button>
                    </div>
                    <p class="text-sm text-gray-500 mt-2">
                        Get your free key at
                        <a href="https://aistudio.google.com/app/apikey" target="_blank" class="text-sky-blue hover:underline">
                            Google AI Studio
                        </a>
                    </p>
                </div>
            </div>
        `;

        this.attachAPISettingsListeners();
    }

    attachAPISettingsListeners() {
        const apiKeyInput = document.getElementById('api-key-input');
        if (apiKeyInput) {
            apiKeyInput.addEventListener('change', (e) => {
                this.state.apiKey = e.target.value.trim();
                if (this.state.apiKey) {
                    this.geminiAPI.setAPIKey(this.state.apiKey);
                    localStorage.setItem('gemini-api-key', this.state.apiKey);
                }
                this.initAPISettingsSection();
                this.initGenerateActionSection();
            });
        }

        const testBtn = document.getElementById('test-api-btn');
        if (testBtn) {
            testBtn.addEventListener('click', () => {
                this.testAPIConnection();
            });
        }
    }

    async testAPIConnection() {
        if (!this.state.apiKey) return;

        this.showToast('Testing API connection...', 'info');

        try {
            const result = await this.geminiAPI.testConnection();
            if (result.success) {
                this.state.apiKeyTested = true;
                this.showToast('API connection successful!', 'success');
                this.initAPISettingsSection();
            } else {
                this.showToast(`API test failed: ${result.message}`, 'error');
            }
        } catch (error) {
            this.showToast(`API error: ${error.message}`, 'error');
        }
    }

    // Section: Search & Filter
    initSearchFilterSection() {
        const container = document.getElementById('search-filter-section');
        if (!container) return;

        container.innerHTML = `
            <div class="grid md:grid-cols-4 gap-4">
                <!-- Search -->
                <div class="md:col-span-2">
                    <input type="text"
                           id="dino-search-input"
                           value="${this.state.searchQuery}"
                           placeholder="🔍 Search dinosaurs by name..."
                           class="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-dino-green focus:outline-none">
                </div>

                <!-- Filter by Category -->
                <div>
                    <select id="category-filter"
                            class="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-dino-green focus:outline-none font-semibold">
                        <option value="all" ${this.state.filterCategory === 'all' ? 'selected' : ''}>
                            🦖 All Dinosaurs
                        </option>
                        <option value="carnivore" ${this.state.filterCategory === 'carnivore' ? 'selected' : ''}>
                            🥩 Carnivores
                        </option>
                        <option value="herbivore" ${this.state.filterCategory === 'herbivore' ? 'selected' : ''}>
                            🌿 Herbivores
                        </option>
                        <option value="pterosaur" ${this.state.filterCategory === 'pterosaur' ? 'selected' : ''}>
                            🦅 Pterosaurs
                        </option>
                        <option value="marine" ${this.state.filterCategory === 'marine' ? 'selected' : ''}>
                            🌊 Marine
                        </option>
                    </select>
                </div>

                <!-- Sort -->
                <div>
                    <select id="sort-select"
                            class="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-dino-green focus:outline-none font-semibold">
                        <option value="name" ${this.state.sortBy === 'name' ? 'selected' : ''}>Sort: Name</option>
                        <option value="power" ${this.state.sortBy === 'power' ? 'selected' : ''}>Sort: Power</option>
                        <option value="category" ${this.state.sortBy === 'category' ? 'selected' : ''}>Sort: Category</option>
                    </select>
                </div>
            </div>

            <!-- Select All Checkbox -->
            <div class="mt-4">
                <label class="flex items-center gap-3 cursor-pointer w-fit">
                    <input type="checkbox"
                           id="select-all-checkbox"
                           ${this.state.selectedDinos.size === this.dinosaurs.length ? 'checked' : ''}
                           class="w-6 h-6 rounded border-2 border-gray-300 text-dino-green focus:ring-2 focus:ring-dino-green cursor-pointer">
                    <span class="font-bold text-lg">Select All Dinosaurs</span>
                </label>
            </div>
        `;

        this.attachSearchFilterListeners();
    }

    attachSearchFilterListeners() {
        const searchInput = document.getElementById('dino-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.state.searchQuery = e.target.value.toLowerCase();
                this.initDinosaurGridSection();
            });
        }

        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.state.filterCategory = e.target.value;
                this.initDinosaurGridSection();
            });
        }

        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.state.sortBy = e.target.value;
                this.initDinosaurGridSection();
            });
        }

        const selectAllCheckbox = document.getElementById('select-all-checkbox');
        if (selectAllCheckbox) {
            selectAllCheckbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.dinosaurs.forEach(dino => this.state.selectedDinos.add(dino.id));
                } else {
                    this.state.selectedDinos.clear();
                }
                this.initDinosaurGridSection();
                this.initGenerateActionSection();
            });
        }
    }

    // Section: Dinosaur Grid
    initDinosaurGridSection() {
        const container = document.getElementById('dinosaur-grid-section');
        if (!container) return;

        const filteredDinos = this.getFilteredAndSortedDinos();

        container.innerHTML = `
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                ${filteredDinos.map(dino => this.renderDinoCard(dino)).join('')}
            </div>

            ${filteredDinos.length === 0 ? `
                <div class="text-center py-12">
                    <div class="text-6xl mb-4">🦕</div>
                    <p class="text-xl text-gray-500">No dinosaurs found matching your search</p>
                </div>
            ` : ''}
        `;

        this.attachDinosaurGridListeners();
    }

    renderDinoCard(dino) {
        const isSelected = this.state.selectedDinos.has(dino.id);
        const isGenerated = this.state.generatedCards.has(dino.id);

        const categoryColors = {
            carnivore: 'bg-carnivore-red',
            herbivore: 'bg-herbivore-green',
            pterosaur: 'bg-pterosaur-blue',
            marine: 'bg-marine-navy'
        };

        const categoryEmojis = {
            carnivore: '🥩',
            herbivore: '🌿',
            pterosaur: '🦅',
            marine: '🌊'
        };

        return `
            <div class="dino-card bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer card-hover ${isSelected ? 'ring-4 ring-dino-green' : ''}"
                 data-dino-id="${dino.id}">
                <!-- Checkbox -->
                <div class="p-3 flex items-center gap-3">
                    <input type="checkbox"
                           class="dino-checkbox w-6 h-6 rounded border-2 border-gray-300 text-dino-green focus:ring-2 focus:ring-dino-green cursor-pointer"
                           ${isSelected ? 'checked' : ''}
                           data-dino-id="${dino.id}">
                    <h3 class="font-bold text-lg flex-1">${dino.name}</h3>
                    ${isGenerated ? '<span class="text-2xl">✓</span>' : ''}
                </div>

                <!-- Category Badge -->
                <div class="px-3 pb-2">
                    <span class="${categoryColors[dino.category]} text-white px-3 py-1 rounded-full text-sm font-semibold">
                        ${categoryEmojis[dino.category]} ${dino.category.charAt(0).toUpperCase() + dino.category.slice(1)}
                    </span>
                </div>

                <!-- Stats -->
                <div class="px-3 pb-3 text-sm space-y-1">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Size:</span>
                        <span class="font-semibold">${dino.size}m</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Power:</span>
                        <span class="font-semibold">${dino.battleValue}/100</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Intelligence:</span>
                        <span class="font-semibold">${'⭐'.repeat(dino.intelligence)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    attachDinosaurGridListeners() {
        // Dino card click (toggle selection)
        document.querySelectorAll('.dino-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't toggle if clicking checkbox directly
                if (e.target.classList.contains('dino-checkbox')) return;

                const dinoId = parseInt(card.dataset.dinoId);
                this.toggleDinoSelection(dinoId);
            });
        });

        // Checkbox click
        document.querySelectorAll('.dino-checkbox').forEach(checkbox => {
            checkbox.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent card click
                const dinoId = parseInt(checkbox.dataset.dinoId);
                this.toggleDinoSelection(dinoId);
            });
        });
    }

    toggleDinoSelection(dinoId) {
        if (this.state.selectedDinos.has(dinoId)) {
            this.state.selectedDinos.delete(dinoId);
        } else {
            this.state.selectedDinos.add(dinoId);
        }

        this.initDinosaurGridSection();
        this.initSearchFilterSection(); // Update select all checkbox
        this.initGenerateActionSection();
    }

    // Section: Generate Action
    initGenerateActionSection() {
        const container = document.getElementById('generate-action-section');
        if (!container) return;

        const selectedCount = this.state.selectedDinos.size;
        const canGenerate = selectedCount > 0 && this.state.apiKey && !this.state.isGenerating;

        container.innerHTML = `
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-2xl font-bold mb-1">
                        ${selectedCount} dinosaur${selectedCount !== 1 ? 's' : ''} selected
                    </p>
                    ${this.state.isGenerating ? `
                        <p class="text-white/90">Generating cards... ${this.state.generationProgress}%</p>
                    ` : ''}
                </div>

                <button id="generate-selected-btn"
                        class="bg-white text-dino-green px-8 py-4 rounded-2xl font-bold text-xl hover:bg-cream-paper transition-all shadow-lg ${!canGenerate ? 'opacity-50 cursor-not-allowed' : ''}"
                        ${!canGenerate ? 'disabled' : ''}>
                    ${this.state.isGenerating ? '⏳ Generating...' : '🎨 Generate Cards!'}
                </button>
            </div>

            ${this.state.isGenerating ? `
                <div class="mt-4 bg-white rounded-xl p-4">
                    <div class="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div class="bg-dino-green h-4 rounded-full transition-all duration-500"
                             style="width: ${this.state.generationProgress}%"></div>
                    </div>
                </div>
            ` : selectedCount === 0 ? `
                <p class="text-white/90 mt-2">⬆️ Select some dinosaurs to get started!</p>
            ` : !this.state.apiKey ? `
                <p class="text-white/90 mt-2">⬆️ Enter your API key first!</p>
            ` : ''}
        `;

        this.attachGenerateActionListeners();
    }

    attachGenerateActionListeners() {
        const generateBtn = document.getElementById('generate-selected-btn');
        if (generateBtn) {
            generateBtn.addEventListener('click', () => {
                this.generateSelectedCards();
            });
        }
    }

    // Section: Generated Cards
    initGeneratedCardsSection() {
        const container = document.getElementById('generated-cards-section');
        if (!container) return;

        if (this.state.generatedCards.size === 0) {
            container.classList.add('hidden');
            return;
        }

        container.classList.remove('hidden');

        const content = document.getElementById('generated-cards-content');
        if (!content) return;

        const cardsArray = Array.from(this.state.generatedCards.values());

        content.innerHTML = `
            <!-- Progress Bar -->
            <div class="mb-6">
                <div class="flex justify-between mb-2">
                    <span class="font-semibold">Deck Progress</span>
                    <span class="font-bold text-dino-green">${this.state.generatedCards.size}/40 cards</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div class="bg-gradient-to-r from-dino-green to-herbivore-green h-4 rounded-full transition-all duration-500"
                         style="width: ${(this.state.generatedCards.size / 40) * 100}%"></div>
                </div>
            </div>

            <!-- Cards Grid -->
            <div class="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                ${cardsArray.map(card => this.renderGeneratedCard(card)).join('')}
            </div>
        `;
    }

    renderGeneratedCard(card) {
        return `
            <div class="bg-gray-50 rounded-2xl overflow-hidden shadow-lg card-hover">
                <img src="${card.imageData}" alt="${card.dinosaur.name}" class="w-full h-48 object-cover">
                <div class="p-3">
                    <h3 class="font-bold mb-2">${card.dinosaur.name}</h3>
                    <div class="flex gap-2">
                        <button class="flex-1 bg-sky-blue text-white px-3 py-2 rounded-xl text-sm font-semibold hover:bg-sky-blue/90 transition-all"
                                onclick="window.app.previewCard(${card.dinosaur.id})">
                            👁️ View
                        </button>
                        <button class="flex-1 bg-dino-green text-white px-3 py-2 rounded-xl text-sm font-semibold hover:bg-dino-green/90 transition-all"
                                onclick="window.app.downloadCard(${card.dinosaur.id})">
                            💾 Save
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Helper: Get Filtered and Sorted Dinos
    getFilteredAndSortedDinos() {
        let filtered = [...this.dinosaurs];

        // Apply category filter
        if (this.state.filterCategory !== 'all') {
            filtered = filtered.filter(d => d.category === this.state.filterCategory);
        }

        // Apply search
        if (this.state.searchQuery) {
            filtered = filtered.filter(d =>
                d.name.toLowerCase().includes(this.state.searchQuery)
            );
        }

        // Apply sort
        filtered.sort((a, b) => {
            let compareValue;
            switch (this.state.sortBy) {
                case 'name':
                    compareValue = a.name.localeCompare(b.name);
                    break;
                case 'power':
                    compareValue = b.battleValue - a.battleValue;
                    break;
                case 'category':
                    compareValue = a.category.localeCompare(b.category);
                    break;
            }
            return this.state.sortOrder === 'asc' ? compareValue : -compareValue;
        });

        return filtered;
    }

    // Generate Selected Cards
    async generateSelectedCards() {
        if (this.state.isGenerating) return;
        if (this.state.selectedDinos.size === 0) return;
        if (!this.state.apiKey) return;

        const selectedDinoIds = Array.from(this.state.selectedDinos);
        const selectedDinoObjects = this.dinosaurs.filter(d => selectedDinoIds.includes(d.id));

        this.state.isGenerating = true;
        this.state.generationProgress = 0;
        this.initGenerateActionSection();

        this.showToast(`Generating ${selectedDinoObjects.length} cards...`, 'info');

        try {
            for (let i = 0; i < selectedDinoObjects.length; i++) {
                const dino = selectedDinoObjects[i];

                // Generate placeholder for now
                const imageData = await this.generatePlaceholderCard(dino);

                this.state.generatedCards.set(dino.id, {
                    dinosaur: dino,
                    imageData,
                    timestamp: Date.now()
                });

                // Update progress
                this.state.generationProgress = Math.round(((i + 1) / selectedDinoObjects.length) * 100);
                this.initGenerateActionSection();
                this.initGeneratedCardsSection();
                this.initDinosaurGridSection(); // Update checkmarks

                // Simulate API delay
                await new Promise(resolve => setTimeout(resolve, 1000));
            }

            this.showToast('All cards generated successfully!', 'success');

            // Enable export button
            const exportBtn = document.getElementById('export-deck-btn');
            if (exportBtn) {
                exportBtn.disabled = false;
            }

        } catch (error) {
            console.error('Error generating cards:', error);
            this.showToast('Failed to generate some cards. Please try again.', 'error');
        } finally {
            this.state.isGenerating = false;
            this.state.generationProgress = 0;
            this.initGenerateActionSection();
        }
    }

    async generatePlaceholderCard(dino) {
        const categoryColors = {
            carnivore: '#F44336',
            herbivore: '#8BC34A',
            pterosaur: '#03A9F4',
            marine: '#006064'
        };

        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" width="250" height="350" viewBox="0 0 250 350">
                <rect width="250" height="350" fill="${categoryColors[dino.category]}"/>
                <text x="125" y="40" font-family="Arial" font-size="20" fill="white" text-anchor="middle" font-weight="bold">
                    ${dino.name}
                </text>
                <circle cx="125" cy="175" r="80" fill="white" opacity="0.3"/>
                <text x="125" y="180" font-family="Arial" font-size="16" fill="white" text-anchor="middle">
                    ${dino.category.toUpperCase()}
                </text>
                <text x="125" y="320" font-family="Arial" font-size="14" fill="white" text-anchor="middle">
                    Power: ${dino.battleValue}
                </text>
            </svg>
        `;

        return `data:image/svg+xml;base64,${btoa(svg)}`;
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
    module.exports = DinoGeneratorV3;
}
