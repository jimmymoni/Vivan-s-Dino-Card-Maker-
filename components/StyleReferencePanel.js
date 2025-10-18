// Style Reference Panel Component
// Handles style reference image upload, weight control, and color extraction

class StyleReferencePanel {
    constructor() {
        this.styleRef = {
            image: null,
            imageData: null,
            weight: 100,
            extractedColors: [],
            aestheticDescription: '',
            locked: false
        };

        this.onStyleChange = null; // Callback for when style changes
    }

    // Initialize the panel
    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Style reference container not found');
            return;
        }

        container.innerHTML = this.renderHTML();
        this.attachEventListeners();
    }

    // Render HTML structure
    renderHTML() {
        return `
            <div class="style-ref-panel">
                <div class="style-ref-header">
                    <h3>🎨 Style Reference</h3>
                    <p class="style-ref-description">Upload any image to define the visual style for your cards</p>
                </div>

                <div class="style-ref-upload">
                    <input type="file" id="style-ref-upload" accept="image/*" style="display: none;">
                    <div id="style-ref-dropzone" class="dropzone ${this.styleRef.image ? 'has-image' : ''}">
                        <div id="style-ref-preview" class="style-ref-preview">
                            ${this.styleRef.image
                                ? `<img src="${this.styleRef.imageData}" alt="Style reference">`
                                : `
                                    <div class="dropzone-placeholder">
                                        <span class="upload-icon">📸</span>
                                        <p>Drop image here or click to browse</p>
                                        <small>Any image that represents your desired style</small>
                                    </div>
                                `
                            }
                        </div>
                        ${this.styleRef.image ? `
                            <button id="remove-style-ref" class="remove-btn">✕ Remove</button>
                        ` : ''}
                    </div>
                </div>

                ${this.styleRef.image ? `
                    <div class="style-controls">
                        <div class="control-group">
                            <label for="style-weight">
                                Style Influence: <span id="style-weight-value">${this.styleRef.weight}%</span>
                            </label>
                            <input
                                type="range"
                                id="style-weight"
                                min="0"
                                max="100"
                                value="${this.styleRef.weight}"
                                class="style-slider"
                            >
                            <div class="slider-labels">
                                <span>Subtle</span>
                                <span>Moderate</span>
                                <span>Strong</span>
                            </div>
                        </div>

                        <div class="extracted-colors" id="extracted-colors">
                            <h4>Extracted Color Palette</h4>
                            <div class="color-swatches">
                                ${this.renderColorSwatches()}
                            </div>
                        </div>

                        <div class="style-actions">
                            <button id="random-style-btn" class="btn btn-secondary">
                                🎲 Random Style
                            </button>
                            <button id="lock-style-btn" class="btn ${this.styleRef.locked ? 'btn-success' : 'btn-primary'}">
                                ${this.styleRef.locked ? '🔒 Style Locked' : '🔓 Lock Style'}
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // Render color swatches
    renderColorSwatches() {
        if (this.styleRef.extractedColors.length === 0) {
            return '<p class="extracting">Analyzing colors...</p>';
        }

        return this.styleRef.extractedColors
            .map(color => `
                <div class="color-swatch" style="background-color: ${color}" title="${color}"></div>
            `)
            .join('');
    }

    // Attach event listeners
    attachEventListeners() {
        // File upload
        const uploadInput = document.getElementById('style-ref-upload');
        const dropzone = document.getElementById('style-ref-dropzone');

        if (uploadInput && dropzone) {
            dropzone.addEventListener('click', () => {
                if (!this.styleRef.image) {
                    uploadInput.click();
                }
            });

            uploadInput.addEventListener('change', (e) => this.handleFileUpload(e));

            // Drag and drop
            dropzone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropzone.classList.add('dragover');
            });

            dropzone.addEventListener('dragleave', () => {
                dropzone.classList.remove('dragover');
            });

            dropzone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
                const file = e.dataTransfer.files[0];
                if (file && file.type.startsWith('image/')) {
                    this.processImage(file);
                }
            });
        }

        // Remove button
        const removeBtn = document.getElementById('remove-style-ref');
        if (removeBtn) {
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.clearStyleReference();
            });
        }

        // Style weight slider
        const weightSlider = document.getElementById('style-weight');
        if (weightSlider) {
            weightSlider.addEventListener('input', (e) => {
                this.styleRef.weight = parseInt(e.target.value);
                document.getElementById('style-weight-value').textContent = `${this.styleRef.weight}%`;
                this.notifyChange();
            });
        }

        // Random style button
        const randomBtn = document.getElementById('random-style-btn');
        if (randomBtn) {
            randomBtn.addEventListener('click', () => this.generateRandomStyle());
        }

        // Lock style button
        const lockBtn = document.getElementById('lock-style-btn');
        if (lockBtn) {
            lockBtn.addEventListener('click', () => this.toggleLock());
        }
    }

    // Handle file upload
    handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
            this.processImage(file);
        }
    }

    // Process uploaded image
    async processImage(file) {
        const reader = new FileReader();

        reader.onload = async (e) => {
            this.styleRef.image = file;
            this.styleRef.imageData = e.target.result;

            // Extract colors from image
            await this.extractColors(e.target.result);

            // Re-render panel
            this.init('style-reference-container');

            // Notify change
            this.notifyChange();
        };

        reader.readAsDataURL(file);
    }

    // Extract dominant colors from image
    async extractColors(imageData) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');

                // Resize for faster processing
                const maxSize = 100;
                const scale = Math.min(maxSize / img.width, maxSize / img.height);
                canvas.width = img.width * scale;
                canvas.height = img.height * scale;

                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                // Get image data
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const pixels = imageData.data;

                // Simple color extraction (get samples)
                const colors = new Map();
                const step = 4; // Sample every 4th pixel

                for (let i = 0; i < pixels.length; i += step * 4) {
                    const r = pixels[i];
                    const g = pixels[i + 1];
                    const b = pixels[i + 2];
                    const a = pixels[i + 3];

                    // Skip transparent pixels
                    if (a < 128) continue;

                    // Quantize colors
                    const qr = Math.round(r / 32) * 32;
                    const qg = Math.round(g / 32) * 32;
                    const qb = Math.round(b / 32) * 32;

                    const key = `${qr},${qg},${qb}`;
                    colors.set(key, (colors.get(key) || 0) + 1);
                }

                // Get top 6 colors
                const sorted = Array.from(colors.entries())
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 6);

                this.styleRef.extractedColors = sorted.map(([rgb]) => {
                    const [r, g, b] = rgb.split(',').map(Number);
                    return `rgb(${r}, ${g}, ${b})`;
                });

                resolve();
            };

            img.src = imageData;
        });
    }

    // Clear style reference
    clearStyleReference() {
        this.styleRef = {
            image: null,
            imageData: null,
            weight: 100,
            extractedColors: [],
            aestheticDescription: '',
            locked: false
        };

        this.init('style-reference-container');
        this.notifyChange();
    }

    // Toggle lock
    toggleLock() {
        this.styleRef.locked = !this.styleRef.locked;
        this.init('style-reference-container');
        this.notifyChange();
    }

    // Generate random style (placeholder)
    generateRandomStyle() {
        // TODO: Implement random style generation
        alert('Random style generation will use a preset from the Nano Banana library');
    }

    // Notify change callback
    notifyChange() {
        if (this.onStyleChange) {
            this.onStyleChange(this.getStyleData());
        }
    }

    // Get current style data
    getStyleData() {
        return {
            ...this.styleRef,
            hasReference: this.styleRef.image !== null
        };
    }

    // Get style prompt text for Nano Banana
    getStylePromptText() {
        if (!this.styleRef.image) {
            return '';
        }

        const colorList = this.styleRef.extractedColors.join(', ');

        return `
Apply the visual style from the reference image with ${this.styleRef.weight}% influence.
Extract and use: color palette (${colorList}), lighting style, textures, overall aesthetic mood.
Maintain artistic consistency while adapting to the subject matter.
        `.trim();
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StyleReferencePanel;
}
