// Tab Navigation Component
// Manages switching between Front Designer and Dino Generator tabs

class TabNavigation {
    constructor() {
        this.activeTab = 'front-designer';
        this.onTabChange = null;
    }

    // Initialize tab navigation
    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Tab navigation container not found');
            return;
        }

        container.innerHTML = this.renderHTML();
        this.attachEventListeners();
        this.showTab(this.activeTab);
    }

    // Render HTML
    renderHTML() {
        return `
            <div class="tab-navigation">
                <div class="tab-buttons">
                    <button class="tab-btn ${this.activeTab === 'front-designer' ? 'active' : ''}"
                            data-tab="front-designer">
                        <span class="tab-icon">🎨</span>
                        <span class="tab-label">Front Designer</span>
                        <span class="tab-description">Design card fronts</span>
                    </button>
                    <button class="tab-btn ${this.activeTab === 'dino-generator' ? 'active' : ''}"
                            data-tab="dino-generator">
                        <span class="tab-icon">🦖</span>
                        <span class="tab-label">Dino Generator</span>
                        <span class="tab-description">Generate dinosaur cards</span>
                    </button>
                </div>
            </div>

            <div class="tab-content">
                <div id="tab-front-designer" class="tab-pane ${this.activeTab === 'front-designer' ? 'active' : ''}">
                    <!-- Front Designer content will be injected here -->
                </div>
                <div id="tab-dino-generator" class="tab-pane ${this.activeTab === 'dino-generator' ? 'active' : ''}">
                    <!-- Dino Generator content will be injected here -->
                </div>
            </div>
        `;
    }

    // Attach event listeners
    attachEventListeners() {
        const tabButtons = document.querySelectorAll('.tab-btn');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.dataset.tab;
                this.switchTab(tabName);
            });
        });
    }

    // Switch to a specific tab
    switchTab(tabName) {
        if (this.activeTab === tabName) return;

        this.activeTab = tabName;

        // Update button states
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // Show/hide tab panes
        this.showTab(tabName);

        // Notify callback
        if (this.onTabChange) {
            this.onTabChange(tabName);
        }
    }

    // Show specific tab pane
    showTab(tabName) {
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });

        const targetPane = document.getElementById(`tab-${tabName}`);
        if (targetPane) {
            targetPane.classList.add('active');
        }
    }

    // Get current active tab
    getActiveTab() {
        return this.activeTab;
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TabNavigation;
}
