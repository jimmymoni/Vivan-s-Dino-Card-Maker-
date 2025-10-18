// Dino Generator Component
// Manages dinosaur selection, sorting, filtering, and batch generation

class DinoGenerator {
    constructor(styleRefPanel, frontDesigner, geminiAPI, dinosaursData) {
        this.styleRefPanel = styleRefPanel;
        this.frontDesigner = frontDesigner;
        this.geminiAPI = geminiAPI;
        this.dinosaurs = dinosaursData;

        this.state = {
            sortBy: 'name', // name, power, category
            sortOrder: 'asc',
            filterCategory: 'all',
            searchQuery: '',
            selectedDinos: new Set(),
            generatedCards: new Map(),
            isGenerating: false,
            progress: { current: 0, total: 0 }
        };

        this.onGenerationComplete = null;
    }

    // Initialize the generator
    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Dino generator container not found');
            return;
        }

        container.innerHTML = this.renderHTML();
        this.attachEventListeners();
    }

    // Render HTML
    renderHTML() {
        return `
            <div class="dino-generator">
                ${this.renderWarningIfNotLocked()}
                ${this.renderControlsSection()}
                ${this.renderDinoListSection()}
                ${this.renderProgressSection()}
                ${this.renderGallerySection()}
            </div>
        `;
    }

    // Warning if front design not locked
    renderWarningIfNotLocked() {
        const frontData = this.frontDesigner.getFrontDesignData();
        if (!frontData.isLocked) {
            return `
                <div class="warning-banner">
                    <span class="warning-icon">⚠️</span>
                    <div class="warning-content">
                        <strong>Front Design Not Locked</strong>
                        <p>Please complete and lock your front card design in the Front Designer tab before generating dinosaur cards.</p>
                    </div>
                    <button id="go-to-front-designer" class="btn btn-sm btn-warning">
                        Go to Front Designer →
                    </button>
                </div>
            `;
        }
        return '';
    }

    // Render controls section
    renderControlsSection() {
        const frontLocked = this.frontDesigner.getFrontDesignData().isLocked;

        return `
            <div class="dino-controls">
                <div class="controls-header">
                    <h2>Dinosaur Card Generator</h2>
                    <div class="selection-summary">
                        <span class="selected-count">${this.state.selectedDinos.size} selected</span>
                        <span class="generated-count">${this.state.generatedCards.size} / ${this.dinosaurs.length} generated</span>
                    </div>
                </div>

                <div class="controls-grid">
                    <!-- Search and filters -->
                    <div class="control-group">
                        <label>🔍 Search Dinosaurs</label>
                        <input
                            type="text"
                            id="dino-search"
                            placeholder="Search by name..."
                            value="${this.state.searchQuery}"
                        >
                    </div>

                    <div class="control-group">
                        <label>📊 Sort By</label>
                        <select id="dino-sort" ${!frontLocked ? 'disabled' : ''}>
                            <option value="name" ${this.state.sortBy === 'name' ? 'selected' : ''}>Name (A-Z)</option>
                            <option value="power" ${this.state.sortBy === 'power' ? 'selected' : ''}>Battle Power</option>
                            <option value="category" ${this.state.sortBy === 'category' ? 'selected' : ''}>Category</option>
                        </select>
                    </div>

                    <div class="control-group">
                        <label>🏷️ Filter Category</label>
                        <select id="dino-filter" ${!frontLocked ? 'disabled' : ''}>
                            <option value="all">All (${this.dinosaurs.length})</option>
                            <option value="carnivore" ${this.state.filterCategory === 'carnivore' ? 'selected' : ''}>
                                Carnivores (${this.countByCategory('carnivore')})
                            </option>
                            <option value="herbivore" ${this.state.filterCategory === 'herbivore' ? 'selected' : ''}>
                                Herbivores (${this.countByCategory('herbivore')})
                            </option>
                            <option value="pterosaur" ${this.state.filterCategory === 'pterosaur' ? 'selected' : ''}>
                                Pterosaurs (${this.countByCategory('pterosaur')})
                            </option>
                            <option value="marine" ${this.state.filterCategory === 'marine' ? 'selected' : ''}>
                                Marine (${this.countByCategory('marine')})
                            </option>
                        </select>
                    </div>

                    <!-- Generation buttons -->
                    <div class="control-group generation-buttons">
                        <button
                            id="generate-selected"
                            class="btn btn-primary"
                            ${!frontLocked || this.state.selectedDinos.size === 0 || this.state.isGenerating ? 'disabled' : ''}
                        >
                            ✨ Generate Selected (${this.state.selectedDinos.size})
                        </button>
                        <button
                            id="generate-all"
                            class="btn btn-secondary"
                            ${!frontLocked || this.state.isGenerating ? 'disabled' : ''}
                        >
                            🚀 Generate All 40 Cards
                        </button>
                        <button
                            id="clear-generated"
                            class="btn btn-danger"
                            ${this.state.generatedCards.size === 0 || this.state.isGenerating ? 'disabled' : ''}
                        >
                            🗑️ Clear Generated
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Render dinosaur list section
    renderDinoListSection() {
        const frontLocked = this.frontDesigner.getFrontDesignData().isLocked;
        const filteredDinos = this.getFilteredAndSortedDinos();

        return `
            <div class="dino-list-section">
                <div class="list-header">
                    <h3>Select Dinosaurs (${filteredDinos.length})</h3>
                    <div class="bulk-actions">
                        <button id="select-all" class="btn-link" ${!frontLocked ? 'disabled' : ''}>
                            Select All
                        </button>
                        <button id="deselect-all" class="btn-link" ${!frontLocked ? 'disabled' : ''}>
                            Deselect All
                        </button>
                    </div>
                </div>

                <div class="dino-list-table">
                    <table>
                        <thead>
                            <tr>
                                <th width="50">
                                    <input type="checkbox" id="select-all-checkbox" ${!frontLocked ? 'disabled' : ''}>
                                </th>
                                <th>Dinosaur</th>
                                <th>Category</th>
                                <th>Power</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${filteredDinos.map(dino => this.renderDinoRow(dino, frontLocked)).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    // Render single dino row
    renderDinoRow(dino, enabled) {
        const isSelected = this.state.selectedDinos.has(dino.id);
        const isGenerated = this.state.generatedCards.has(dino.id);

        return `
            <tr class="dino-row ${isSelected ? 'selected' : ''} ${isGenerated ? 'generated' : ''}"
                data-dino-id="${dino.id}">
                <td>
                    <input
                        type="checkbox"
                        class="dino-checkbox"
                        data-dino-id="${dino.id}"
                        ${isSelected ? 'checked' : ''}
                        ${!enabled ? 'disabled' : ''}
                    >
                </td>
                <td class="dino-name">
                    <span class="dino-emoji">${this.getDinoEmoji(dino.category)}</span>
                    <strong>${dino.name}</strong>
                </td>
                <td>
                    <span class="category-badge ${dino.category}">${dino.category}</span>
                </td>
                <td>
                    <span class="power-value">${dino.battleValue}</span>
                </td>
                <td>
                    ${isGenerated
                        ? '<span class="status-badge generated">✓ Generated</span>'
                        : isSelected
                            ? '<span class="status-badge selected">Selected</span>'
                            : '<span class="status-badge pending">Pending</span>'
                    }
                </td>
            </tr>
        `;
    }

    // Render progress section
    renderProgressSection() {
        if (!this.state.isGenerating && this.state.progress.current === 0) {
            return '';
        }

        const percentage = this.state.progress.total > 0
            ? (this.state.progress.current / this.state.progress.total) * 100
            : 0;

        return `
            <div class="generation-progress">
                <h3>Generation Progress</h3>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentage}%"></div>
                </div>
                <p class="progress-text">
                    ${this.state.progress.current} / ${this.state.progress.total} cards generated
                    ${this.state.isGenerating ? '⏳' : '✓'}
                </p>
            </div>
        `;
    }

    // Render gallery section
    renderGallerySection() {
        if (this.state.generatedCards.size === 0) {
            return `
                <div class="empty-gallery">
                    <p>🦴 No cards generated yet</p>
                    <p>Select dinosaurs above and click generate!</p>
                </div>
            `;
        }

        return `
            <div class="generated-gallery">
                <h3>Generated Cards (${this.state.generatedCards.size})</h3>
                <div class="card-grid">
                    ${Array.from(this.state.generatedCards.values()).map(card => this.renderGeneratedCard(card)).join('')}
                </div>
            </div>
        `;
    }

    // Render generated card
    renderGeneratedCard(cardData) {
        return `
            <div class="generated-card-item" data-dino-id="${cardData.dino.id}">
                <div class="card-preview-mini">
                    <img src="${cardData.backImage}" alt="${cardData.dino.name}">
                </div>
                <div class="card-info">
                    <h4>${cardData.dino.name}</h4>
                    <p class="power">Power: ${cardData.dino.battleValue}</p>
                </div>
                <div class="card-actions">
                    <button class="btn-icon" data-action="view" data-dino-id="${cardData.dino.id}" title="View Card">
                        👁️
                    </button>
                    <button class="btn-icon" data-action="download" data-dino-id="${cardData.dino.id}" title="Download">
                        💾
                    </button>
                    <button class="btn-icon" data-action="regenerate" data-dino-id="${cardData.dino.id}" title="Regenerate">
                        🔃
                    </button>
                </div>
            </div>
        `;
    }

    // Attach event listeners
    attachEventListeners() {
        // Search
        const searchInput = document.getElementById('dino-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.state.searchQuery = e.target.value;
                this.refresh();
            });
        }

        // Sort
        const sortSelect = document.getElementById('dino-sort');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.state.sortBy = e.target.value;
                this.refresh();
            });
        }

        // Filter
        const filterSelect = document.getElementById('dino-filter');
        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                this.state.filterCategory = e.target.value;
                this.refresh();
            });
        }

        // Checkboxes
        document.querySelectorAll('.dino-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const dinoId = parseInt(e.target.dataset.dinoId);
                if (e.target.checked) {
                    this.state.selectedDinos.add(dinoId);
                } else {
                    this.state.selectedDinos.delete(dinoId);
                }
                this.refresh();
            });
        });

        // Select all checkbox
        const selectAllCheckbox = document.getElementById('select-all-checkbox');
        if (selectAllCheckbox) {
            selectAllCheckbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.selectAllVisible();
                } else {
                    this.deselectAll();
                }
            });
        }

        // Select/Deselect all buttons
        const selectAllBtn = document.getElementById('select-all');
        if (selectAllBtn) {
            selectAllBtn.addEventListener('click', () => this.selectAllVisible());
        }

        const deselectAllBtn = document.getElementById('deselect-all');
        if (deselectAllBtn) {
            deselectAllBtn.addEventListener('click', () => this.deselectAll());
        }

        // Generation buttons
        const generateSelectedBtn = document.getElementById('generate-selected');
        if (generateSelectedBtn) {
            generateSelectedBtn.addEventListener('click', () => this.generateSelected());
        }

        const generateAllBtn = document.getElementById('generate-all');
        if (generateAllBtn) {
            generateAllBtn.addEventListener('click', () => this.generateAll());
        }

        const clearBtn = document.getElementById('clear-generated');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearGenerated());
        }

        // Go to front designer
        const goToFrontBtn = document.getElementById('go-to-front-designer');
        if (goToFrontBtn) {
            goToFrontBtn.addEventListener('click', () => {
                // This will be handled by the main app
                window.dispatchEvent(new CustomEvent('switchTab', { detail: 'front-designer' }));
            });
        }

        // Card actions
        document.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                const dinoId = parseInt(e.currentTarget.dataset.dinoId);
                this.handleCardAction(action, dinoId);
            });
        });
    }

    // Get filtered and sorted dinosaurs
    getFilteredAndSortedDinos() {
        let filtered = [...this.dinosaurs];

        // Apply category filter
        if (this.state.filterCategory !== 'all') {
            filtered = filtered.filter(d => d.category === this.state.filterCategory);
        }

        // Apply search
        if (this.state.searchQuery) {
            const query = this.state.searchQuery.toLowerCase();
            filtered = filtered.filter(d => d.name.toLowerCase().includes(query));
        }

        // Apply sort
        filtered.sort((a, b) => {
            let compareValue;
            switch (this.state.sortBy) {
                case 'name':
                    compareValue = a.name.localeCompare(b.name);
                    break;
                case 'power':
                    compareValue = b.battleValue - a.battleValue; // Descending
                    break;
                case 'category':
                    compareValue = a.category.localeCompare(b.category);
                    break;
                default:
                    compareValue = 0;
            }
            return this.state.sortOrder === 'asc' ? compareValue : -compareValue;
        });

        return filtered;
    }

    // Count dinosaurs by category
    countByCategory(category) {
        return this.dinosaurs.filter(d => d.category === category).length;
    }

    // Get emoji for category
    getDinoEmoji(category) {
        const emojis = {
            carnivore: '🦖',
            herbivore: '🦕',
            pterosaur: '🦅',
            marine: '🐋'
        };
        return emojis[category] || '🦴';
    }

    // Select all visible dinosaurs
    selectAllVisible() {
        const visible = this.getFilteredAndSortedDinos();
        visible.forEach(dino => this.state.selectedDinos.add(dino.id));
        this.refresh();
    }

    // Deselect all
    deselectAll() {
        this.state.selectedDinos.clear();
        this.refresh();
    }

    // Generate selected dinosaurs
    async generateSelected() {
        const selected = Array.from(this.state.selectedDinos)
            .map(id => this.dinosaurs.find(d => d.id === id))
            .filter(d => d);

        await this.generateCards(selected);
    }

    // Generate all 40 cards
    async generateAll() {
        if (!confirm('Generate all 40 dinosaur cards? This may take several minutes.')) {
            return;
        }

        await this.generateCards(this.dinosaurs);
    }

    // Generate cards
    async generateCards(dinosToGenerate) {
        this.state.isGenerating = true;
        this.state.progress = { current: 0, total: dinosToGenerate.length };
        this.refresh();

        const styleData = this.styleRefPanel.getStyleData();
        const frontData = this.frontDesigner.getFrontDesignData();

        for (const dino of dinosToGenerate) {
            try {
                const cardData = await this.generateSingleCard(dino, styleData, frontData);
                this.state.generatedCards.set(dino.id, cardData);

                this.state.progress.current++;
                this.refresh();

                // Small delay between cards
                await new Promise(resolve => setTimeout(resolve, 500));

            } catch (error) {
                console.error(`Failed to generate ${dino.name}:`, error);
            }
        }

        this.state.isGenerating = false;
        this.refresh();

        if (this.onGenerationComplete) {
            this.onGenerationComplete(this.state.generatedCards);
        }
    }

    // Generate single card
    async generateSingleCard(dino, styleData, frontData) {
        // TODO: Implement actual Nano Banana generation
        // For now, return placeholder

        const placeholder = this.generatePlaceholderCard(dino);

        return {
            dino,
            frontImage: frontData.designTemplate?.imageData || placeholder,
            backImage: placeholder,
            timestamp: Date.now()
        };
    }

    // Generate placeholder card
    generatePlaceholderCard(dino) {
        const categoryColors = {
            carnivore: '#d32f2f',
            herbivore: '#388e3c',
            pterosaur: '#1976d2',
            marine: '#0277bd'
        };

        const color = categoryColors[dino.category];

        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" width="250" height="350" viewBox="0 0 250 350">
                <rect width="250" height="350" fill="#f5f1e8"/>
                <rect x="10" y="10" width="230" height="330" fill="${color}" opacity="0.1" rx="10"/>
                <text x="125" y="40" font-family="Arial" font-size="16" fill="${color}" text-anchor="middle" font-weight="bold">
                    ${dino.name}
                </text>
                <text x="125" y="60" font-family="Arial" font-size="12" fill="#666" text-anchor="middle">
                    ${dino.category.toUpperCase()}
                </text>
                <circle cx="125" cy="175" r="80" fill="${color}" opacity="0.2"/>
                <text x="125" y="185" font-family="Arial" font-size="40" text-anchor="middle">
                    ${this.getDinoEmoji(dino.category)}
                </text>
                <text x="125" y="260" font-family="Arial" font-size="12" fill="#666" text-anchor="middle">
                    Battle Power: ${dino.battleValue}
                </text>
                <text x="125" y="330" font-family="Arial" font-size="10" fill="#999" text-anchor="middle">
                    Placeholder - AI generation pending
                </text>
            </svg>
        `;

        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }

    // Clear generated cards
    clearGenerated() {
        if (confirm('Clear all generated cards? This cannot be undone.')) {
            this.state.generatedCards.clear();
            this.state.progress = { current: 0, total: 0 };
            this.refresh();
        }
    }

    // Handle card actions
    handleCardAction(action, dinoId) {
        const cardData = this.state.generatedCards.get(dinoId);
        if (!cardData) return;

        switch (action) {
            case 'view':
                // TODO: Open modal to view full card
                alert(`View card: ${cardData.dino.name}`);
                break;
            case 'download':
                this.downloadCard(cardData);
                break;
            case 'regenerate':
                this.regenerateCard(dinoId);
                break;
        }
    }

    // Download card
    downloadCard(cardData) {
        const link = document.createElement('a');
        link.download = `${cardData.dino.name.replace(/\s+/g, '-')}-card.png`;
        link.href = cardData.backImage;
        link.click();
    }

    // Regenerate single card
    async regenerateCard(dinoId) {
        const dino = this.dinosaurs.find(d => d.id === dinoId);
        if (!dino) return;

        this.state.generatedCards.delete(dinoId);
        this.refresh();

        await this.generateCards([dino]);
    }

    // Refresh UI
    refresh() {
        this.init('tab-dino-generator');
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DinoGenerator;
}
