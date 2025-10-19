// Vivan's Dino Card Generator v2.0 - Main Application Controller
// Orchestrates all components and manages application state

class DinoCardApp {
    constructor() {
        this.dinosaurs = [];
        this.components = {};
        this.state = {
            apiKeySet: false,
            frontDesignLocked: false,
            generatedCards: new Map(),
            currentModal: null
        };
    }

    // Initialize the application
    async init() {
        console.log('🦖 Initializing Vivan\'s Dino Card Generator v2.0...');

        try {
            // Load dinosaur data
            await this.loadDinosaurs();

            // Initialize Gemini API
            this.initializeAPI();

            // Initialize components
            this.initializeComponents();

            // Setup event listeners
            this.setupEventListeners();

            // Load saved state
            this.loadSavedState();

            console.log('✅ Application initialized successfully!');
            this.showToast('Welcome to Dino Card Generator v2.0!', 'success');

        } catch (error) {
            console.error('Failed to initialize app:', error);
            this.showToast('Failed to start application. Please refresh.', 'error');
        }
    }

    // Load dinosaur data
    async loadDinosaurs() {
        try {
            const response = await fetch('data/dinosaurs.json');
            this.dinosaurs = await response.json();
            console.log(`Loaded ${this.dinosaurs.length} dinosaurs`);
        } catch (error) {
            console.error('Failed to load dinosaurs:', error);
            throw new Error('Could not load dinosaur database');
        }
    }

    // Initialize Gemini API
    initializeAPI() {
        // geminiAPI is already created globally in gemini.js
        this.api = geminiAPI;

        // Try to load saved API key
        const savedKey = localStorage.getItem('gemini-api-key');
        if (savedKey) {
            this.api.setAPIKey(savedKey);
            this.state.apiKeySet = true;
            document.getElementById('api-key-input').value = savedKey;
        }
    }

    // Initialize all components
    initializeComponents() {
        // Style Reference Panel
        this.components.styleRef = new StyleReferencePanel();
        this.components.styleRef.init('style-reference-container');
        this.components.styleRef.onStyleChange = (data) => this.handleStyleChange(data);

        // Tab Navigation
        this.components.tabNav = new TabNavigation();
        this.components.tabNav.init('tab-navigation-container');
        this.components.tabNav.onTabChange = (tab) => this.handleTabChange(tab);

        // Front Designer
        this.components.frontDesigner = new FrontDesigner(
            this.components.styleRef,
            this.api
        );
        this.components.frontDesigner.init('tab-front-designer');
        this.components.frontDesigner.onDesignLocked = (data) => this.handleFrontDesignLocked(data);

        // Dino Generator
        this.components.dinoGenerator = new DinoGenerator(
            this.components.styleRef,
            this.components.frontDesigner,
            this.api,
            this.dinosaurs
        );
        this.components.dinoGenerator.init('tab-dino-generator');
        this.components.dinoGenerator.onGenerationComplete = (cards) => this.handleGenerationComplete(cards);
    }

    // Setup global event listeners
    setupEventListeners() {
        // API Key input
        const apiKeyInput = document.getElementById('api-key-input');
        if (apiKeyInput) {
            apiKeyInput.addEventListener('change', (e) => {
                const key = e.target.value.trim();
                if (key) {
                    this.api.setAPIKey(key);
                    this.state.apiKeySet = true;
                    this.showToast('API key saved', 'success');
                }
            });
        }

        // Test API button
        const testApiBtn = document.getElementById('test-api-btn');
        if (testApiBtn) {
            testApiBtn.addEventListener('click', () => this.testAPIConnection());
        }

        // Export deck button
        const exportBtn = document.getElementById('export-deck-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.showExportModal());
        }

        // Settings button
        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => this.showSettingsModal());
        }

        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modalId = e.target.dataset.modal;
                this.hideModal(modalId);
            });
        });

        // Modal background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideModal(modal.id);
                }
            });
        });

        // Custom event: Switch tab
        window.addEventListener('switchTab', (e) => {
            this.components.tabNav.switchTab(e.detail);
        });

        // Confirm export
        const confirmExportBtn = document.getElementById('confirm-export-btn');
        if (confirmExportBtn) {
            confirmExportBtn.addEventListener('click', () => this.executeExport());
        }
    }

    // Load saved state from localStorage
    loadSavedState() {
        try {
            const saved = localStorage.getItem('dino-card-app-state');
            if (saved) {
                const data = JSON.parse(saved);
                // Restore what we can
                console.log('Loaded saved state:', data);
            }
        } catch (error) {
            console.warn('Could not load saved state:', error);
        }
    }

    // Save current state
    saveState() {
        try {
            const stateToSave = {
                frontDesignLocked: this.state.frontDesignLocked,
                generatedCount: this.state.generatedCards.size,
                timestamp: Date.now()
            };
            localStorage.setItem('dino-card-app-state', JSON.stringify(stateToSave));
        } catch (error) {
            console.warn('Could not save state:', error);
        }
    }

    // Handle style change
    handleStyleChange(styleData) {
        console.log('Style reference changed:', styleData);

        // Update stats if needed
        this.updateStats();
    }

    // Handle tab change
    handleTabChange(tabName) {
        console.log('Switched to tab:', tabName);

        // Any tab-specific logic here
    }

    // Handle front design locked
    handleFrontDesignLocked(frontData) {
        console.log('Front design locked:', frontData);

        this.state.frontDesignLocked = true;

        // Enable dino generator
        this.showToast('Front design locked! Ready to generate dinosaur cards.', 'success');

        // Optionally switch to dino generator tab
        setTimeout(() => {
            this.components.tabNav.switchTab('dino-generator');
        }, 500);

        this.saveState();
    }

    // Handle generation complete
    handleGenerationComplete(cards) {
        console.log(`Generation complete: ${cards.size} cards`);

        this.state.generatedCards = cards;

        // Update stats
        this.updateStats();

        // Enable export button
        const exportBtn = document.getElementById('export-deck-btn');
        if (exportBtn && cards.size > 0) {
            exportBtn.disabled = false;
        }

        this.showToast(`Successfully generated ${cards.size} cards!`, 'success');
        this.saveState();
    }

    // Update statistics display
    updateStats() {
        const totalDinos = document.getElementById('total-dinos');
        const generatedCount = document.getElementById('generated-count');
        const completionPercent = document.getElementById('completion-percent');

        if (totalDinos) totalDinos.textContent = this.dinosaurs.length;
        if (generatedCount) generatedCount.textContent = this.state.generatedCards.size;

        if (completionPercent) {
            const percent = Math.round((this.state.generatedCards.size / this.dinosaurs.length) * 100);
            completionPercent.textContent = `${percent}%`;
        }
    }

    // Test API connection
    async testAPIConnection() {
        if (!this.state.apiKeySet) {
            this.showToast('Please enter an API key first', 'warning');
            return;
        }

        this.showLoading('Testing API connection...');

        try {
            const result = await this.api.testConnection();
            this.hideLoading();

            if (result.success) {
                this.showToast('API connection successful!', 'success');
            } else {
                this.showToast(`API test failed: ${result.message}`, 'error');
            }
        } catch (error) {
            this.hideLoading();
            this.showToast(`API test error: ${error.message}`, 'error');
        }
    }

    // Show settings modal
    showSettingsModal() {
        this.showModal('settings-modal');
    }

    // Show export modal
    showExportModal() {
        if (this.state.generatedCards.size === 0) {
            this.showToast('Generate some cards first!', 'warning');
            return;
        }
        this.showModal('export-modal');
    }

    // Execute export
    async executeExport() {
        const format = document.querySelector('input[name="export-format"]:checked')?.value;
        const includeFront = document.getElementById('export-include-front')?.checked;
        const includeBack = document.getElementById('export-include-back')?.checked;
        const highRes = document.getElementById('export-high-res')?.checked;

        console.log('Exporting:', { format, includeFront, includeBack, highRes });

        this.hideModal('export-modal');
        this.showLoading('Preparing export...');

        try {
            switch (format) {
                case 'pdf':
                    await this.exportPDF(includeFront, includeBack, highRes);
                    break;
                case 'zip':
                    await this.exportZIP(includeFront, includeBack, highRes);
                    break;
                case 'profile':
                    await this.exportProfile();
                    break;
            }

            this.hideLoading();
            this.showToast('Export complete!', 'success');

        } catch (error) {
            this.hideLoading();
            this.showToast(`Export failed: ${error.message}`, 'error');
        }
    }

    // Export as PDF
    async exportPDF(includeFront, includeBack, highRes) {
        // TODO: Implement PDF export with jsPDF
        console.log('PDF export not yet implemented');
        alert('PDF export coming soon! For now, use browser Print function.');
    }

    // Export as ZIP
    async exportZIP(includeFront, includeBack, highRes) {
        // TODO: Implement ZIP export with JSZip
        console.log('ZIP export not yet implemented');
        alert('ZIP export coming soon! You can download individual cards for now.');
    }

    // Export style profile
    async exportProfile() {
        const styleData = this.components.styleRef.getStyleData();
        const frontData = this.components.frontDesigner.getFrontDesignData();

        const profile = {
            version: '2.0',
            styleReference: {
                colors: styleData.extractedColors,
                weight: styleData.weight,
                locked: styleData.locked
            },
            frontDesign: {
                playerName: frontData.playerName,
                deckTitle: frontData.deckTitle,
                isLocked: frontData.isLocked
            },
            timestamp: Date.now()
        };

        const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dino-deck-style-profile.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    // Modal management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            this.state.currentModal = modalId;
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
            if (this.state.currentModal === modalId) {
                this.state.currentModal = null;
            }
        }
    }

    // Loading overlay
    showLoading(message = 'Processing...') {
        const overlay = document.getElementById('loading-overlay');
        const messageEl = document.getElementById('loading-message');

        if (overlay) overlay.style.display = 'flex';
        if (messageEl) messageEl.textContent = message;
    }

    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) overlay.style.display = 'none';
    }

    // Toast notifications
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        // Prevent duplicate toasts - check if same message was shown recently
        if (!this._recentToasts) this._recentToasts = new Map();
        const toastKey = `${message}-${type}`;
        const now = Date.now();

        if (this._recentToasts.has(toastKey)) {
            const lastShown = this._recentToasts.get(toastKey);
            if (now - lastShown < 500) {
                // Same message shown within 500ms, ignore duplicate
                return;
            }
        }

        this._recentToasts.set(toastKey, now);

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;

        container.appendChild(toast);

        // Auto-remove after 3 seconds
        setTimeout(() => {
            toast.classList.add('toast-fade-out');
            setTimeout(() => {
                toast.remove();
                // Clean up old entries from debounce map after toast is gone
                if (now - this._recentToasts.get(toastKey) > 3500) {
                    this._recentToasts.delete(toastKey);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DinoCardApp();
    window.app.init();
});

// Handle page unload (save state)
window.addEventListener('beforeunload', () => {
    if (window.app) {
        window.app.saveState();
    }
});
