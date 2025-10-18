// Vivan's Dino Card Maker v3.0 - Main App Controller
// Kid-friendly, organized, super cool design!

class DinoCardAppV3 {
    constructor() {
        this.dinosaurs = [];
        this.components = {};
        this.state = {
            currentTab: 'front'
        };
    }

    // Initialize the application
    async init() {
        console.log('🦖 Initializing Vivan\'s Dino Card Maker v3.0...');

        try {
            // Load dinosaur data
            await this.loadDinosaurs();

            // Initialize components
            this.initializeComponents();

            // Setup event listeners
            this.setupEventListeners();

            console.log('✅ App initialized successfully!');
            this.showToast('Welcome to Dino Card Maker! Let\'s make awesome cards! 🦖', 'success');

        } catch (error) {
            console.error('Failed to initialize app:', error);
            this.showToast('Failed to start application. Please refresh the page.', 'error');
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

    // Initialize all components
    initializeComponents() {
        // Create Gemini API instance (already global from gemini.js)
        this.api = geminiAPI;

        // Style Reference Section
        this.components.styleRef = new StyleReferenceSectionV3();

        // Tab Navigation
        this.components.tabNav = new TabNavigationV3();
        this.components.tabNav.init();
        this.components.tabNav.onTabChange = (tab) => this.handleTabChange(tab);

        // Front Designer
        this.components.frontDesigner = new FrontDesignerV3(
            this.components.styleRef,
            this.api
        );
        this.components.frontDesigner.init();
        this.components.frontDesigner.onDesignLocked = (data) => this.handleFrontDesignLocked(data);

        // Dino Generator
        this.components.dinoGenerator = new DinoGeneratorV3(
            this.components.frontDesigner,
            this.api,
            this.dinosaurs
        );
        this.components.dinoGenerator.init();
    }

    // Setup global event listeners
    setupEventListeners() {
        // Export deck button
        const exportBtn = document.getElementById('export-deck-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.showExportModal());
        }

        // "Go to front tab" button
        const goToFrontBtn = document.getElementById('go-to-front-tab');
        if (goToFrontBtn) {
            goToFrontBtn.addEventListener('click', () => {
                this.components.tabNav.switchTab('front');
            });
        }
    }

    // Handle tab change
    handleTabChange(tabName) {
        this.state.currentTab = tabName;

        // Re-init dino generator when switching to it
        if (tabName === 'dino') {
            this.components.dinoGenerator.init();
        }
    }

    // Handle front design locked
    handleFrontDesignLocked(frontData) {
        console.log('Front design locked:', frontData);
        this.showToast('Front design locked! Switching to dinosaur cards...', 'success');
    }

    // Show export modal
    showExportModal() {
        const generatedCount = this.components.dinoGenerator.state.generatedCards.size;
        if (generatedCount === 0) {
            this.showToast('Generate some cards first!', 'warning');
            return;
        }

        this.showToast('Export feature coming soon! For now, use the Save buttons on each card.', 'info');
    }

    // Toast notifications
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');

        const bgColors = {
            info: 'bg-sky-blue',
            success: 'bg-dino-green',
            warning: 'bg-sunset-orange',
            error: 'bg-carnivore-red'
        };

        toast.className = `${bgColors[type]} text-white px-6 py-4 rounded-2xl shadow-lg transform translate-x-full transition-transform duration-300 flex items-center gap-3 max-w-md`;

        const icons = {
            info: 'ℹ️',
            success: '✅',
            warning: '⚠️',
            error: '❌'
        };

        toast.innerHTML = `
            <span class="text-2xl">${icons[type]}</span>
            <span class="font-semibold flex-1">${message}</span>
            <button class="text-white/80 hover:text-white text-2xl leading-none">&times;</button>
        `;

        // Add close button listener
        const closeBtn = toast.querySelector('button');
        closeBtn.addEventListener('click', () => {
            toast.classList.add('translate-x-full');
            setTimeout(() => toast.remove(), 300);
        });

        container.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.classList.remove('translate-x-full');
        }, 10);

        // Auto-remove after 4 seconds
        setTimeout(() => {
            toast.classList.add('translate-x-full');
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // Loading overlay
    showLoading(message = 'Processing...') {
        const overlay = document.getElementById('loading-overlay');
        const messageEl = document.getElementById('loading-message');

        if (overlay) overlay.classList.remove('hidden');
        if (messageEl) messageEl.textContent = message;
    }

    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) overlay.classList.add('hidden');
    }

    // Preview card (called from generated cards)
    previewCard(dinoId) {
        const card = this.components.dinoGenerator.state.generatedCards.get(dinoId);
        if (!card) return;

        this.showToast(`Preview for ${card.dinosaur.name} - Feature coming soon!`, 'info');
    }

    // Download card (called from generated cards)
    downloadCard(dinoId) {
        const card = this.components.dinoGenerator.state.generatedCards.get(dinoId);
        if (!card) return;

        // Create download link
        const link = document.createElement('a');
        link.href = card.imageData;
        link.download = `${card.dinosaur.name.replace(/\s+/g, '_')}_card.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showToast(`Downloaded ${card.dinosaur.name} card!`, 'success');
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DinoCardAppV3();
    window.app.init();
});

// Handle page unload (save state)
window.addEventListener('beforeunload', () => {
    // Could save state here if needed
    console.log('Goodbye! 🦖');
});
