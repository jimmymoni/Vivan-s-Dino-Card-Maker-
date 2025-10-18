// Tab Navigation Component v3 - Kid-Friendly Design
// Simple tab switching with visual feedback

class TabNavigationV3 {
    constructor() {
        this.activeTab = 'front';
        this.onTabChange = null;
    }

    init() {
        this.attachEventListeners();
        this.switchTab('front'); // Start with front designer
    }

    attachEventListeners() {
        // Tab buttons
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', () => {
                this.switchTab(button.dataset.tab);
            });
        });

        // "Go to front tab" button in dino generator
        const goToFrontBtn = document.getElementById('go-to-front-tab');
        if (goToFrontBtn) {
            goToFrontBtn.addEventListener('click', () => {
                this.switchTab('front');
            });
        }
    }

    switchTab(tabName) {
        if (this.activeTab === tabName) return;

        this.activeTab = tabName;

        // Update tab buttons
        document.querySelectorAll('.tab-button').forEach(btn => {
            const isActive = btn.dataset.tab === tabName;
            if (isActive) {
                btn.classList.add('bg-dino-green', 'text-white', 'shadow-lg');
                btn.classList.remove('text-gray-600', 'hover:bg-gray-100');
            } else {
                btn.classList.remove('bg-dino-green', 'text-white', 'shadow-lg');
                btn.classList.add('text-gray-600', 'hover:bg-gray-100');
            }
        });

        // Update tab panes
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.add('hidden');
        });
        const activePane = document.getElementById(`tab-${tabName}`);
        if (activePane) {
            activePane.classList.remove('hidden');
        }

        // Notify listeners
        if (this.onTabChange) {
            this.onTabChange(tabName);
        }

        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    getActiveTab() {
        return this.activeTab;
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TabNavigationV3;
}
