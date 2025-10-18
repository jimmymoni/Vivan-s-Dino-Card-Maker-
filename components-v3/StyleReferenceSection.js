// Style Reference Section Component v3
// Integrated into Front Designer Tab

class StyleReferenceSectionV3 {
    constructor() {
        this.state = {
            hasReference: false,
            referenceImage: null,
            referenceData: null,
            extractedColors: [],
            weight: 100,
            locked: false
        };
    }

    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Style reference container not found');
            return;
        }

        container.innerHTML = this.renderHTML();
        this.attachEventListeners();
    }

    renderHTML() {
        return `
            <div class="style-reference-section">
                ${!this.state.hasReference ? this.renderUploadZone() : this.renderReferencePreview()}
            </div>
        `;
    }

    renderUploadZone() {
        return `
            <div id="style-upload-zone"
                 class="border-4 border-dashed border-soft-green rounded-2xl p-8 text-center hover:border-forest hover:bg-sunshine/20 transition-all cursor-pointer">
                <div class="text-6xl mb-3">🎨</div>
                <p class="text-lg font-semibold text-deep-forest mb-2">Drag & Drop an Image</p>
                <p class="text-sm text-forest mb-4">Or click to browse</p>
                <input type="file" id="style-image-input" accept="image/*" class="hidden">
                <button id="style-browse-btn"
                        class="bg-forest text-sunshine px-6 py-3 rounded-xl font-semibold hover:bg-deep-forest transition-all shadow-md">
                    📁 Choose Image
                </button>
                <p class="text-xs text-forest/70 mt-3">This helps the AI match your favorite art style!</p>
            </div>
        `;
    }

    renderReferencePreview() {
        return `
            <div class="space-y-4">
                <!-- Image Preview -->
                <div class="relative rounded-2xl overflow-hidden">
                    <img src="${this.state.referenceData}"
                         alt="Style reference"
                         class="w-full h-48 object-cover">
                    ${!this.state.locked ? `
                        <button id="remove-style-ref"
                                class="absolute top-3 right-3 bg-red-500 text-white w-8 h-8 rounded-full hover:bg-red-600 transition-all">
                            ×
                        </button>
                    ` : ''}
                </div>

                <!-- Color Palette -->
                ${this.state.extractedColors.length > 0 ? `
                    <div>
                        <p class="text-sm font-semibold text-deep-forest mb-2">🎨 Extracted Colors:</p>
                        <div class="flex gap-2">
                            ${this.state.extractedColors.map(color => `
                                <div class="w-12 h-12 rounded-xl shadow-md border-2 border-soft-green" style="background: ${color}"></div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                <!-- Style Weight Slider -->
                ${!this.state.locked ? `
                    <div>
                        <label class="flex justify-between text-sm font-semibold text-deep-forest mb-2">
                            <span>Style Strength</span>
                            <span class="text-forest font-bold">${this.state.weight}%</span>
                        </label>
                        <input type="range"
                               id="style-weight-slider"
                               min="0"
                               max="100"
                               value="${this.state.weight}"
                               class="w-full h-3 bg-soft-green/30 rounded-lg appearance-none cursor-pointer slider-thumb">
                        <div class="flex justify-between text-xs text-forest mt-1">
                            <span>Subtle</span>
                            <span>Strong</span>
                        </div>
                    </div>
                ` : `
                    <div class="bg-soft-green/30 border-2 border-forest rounded-xl p-3">
                        <p class="text-sm font-semibold text-forest">✅ Style locked at ${this.state.weight}%</p>
                    </div>
                `}
            </div>
        `;
    }

    attachEventListeners() {
        // Upload zone click
        const uploadZone = document.getElementById('style-upload-zone');
        if (uploadZone) {
            uploadZone.addEventListener('click', () => {
                document.getElementById('style-image-input').click();
            });

            // Drag & drop
            uploadZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadZone.classList.add('border-forest', 'bg-sunshine/20');
            });

            uploadZone.addEventListener('dragleave', () => {
                uploadZone.classList.remove('border-forest', 'bg-sunshine/20');
            });

            uploadZone.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadZone.classList.remove('border-forest', 'bg-sunshine/20');

                const file = e.dataTransfer.files[0];
                if (file && file.type.startsWith('image/')) {
                    this.handleImageUpload(file);
                }
            });
        }

        // Browse button
        const browseBtn = document.getElementById('style-browse-btn');
        if (browseBtn) {
            browseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                document.getElementById('style-image-input').click();
            });
        }

        // File input
        const fileInput = document.getElementById('style-image-input');
        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    this.handleImageUpload(file);
                }
            });
        }

        // Remove button
        const removeBtn = document.getElementById('remove-style-ref');
        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                this.removeReference();
            });
        }

        // Weight slider
        const slider = document.getElementById('style-weight-slider');
        if (slider) {
            slider.addEventListener('input', (e) => {
                this.state.weight = parseInt(e.target.value);
                this.refresh();
            });
        }
    }

    async handleImageUpload(file) {
        const reader = new FileReader();

        reader.onload = async (e) => {
            this.state.referenceImage = file;
            this.state.referenceData = e.target.result;
            this.state.hasReference = true;

            // Extract colors
            await this.extractColors(e.target.result);

            this.refresh();
        };

        reader.readAsDataURL(file);
    }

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

                // Get pixel data
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const pixels = imageData.data;

                // Quantize colors
                const colors = new Map();
                const step = 4;

                for (let i = 0; i < pixels.length; i += step * 4) {
                    const r = pixels[i];
                    const g = pixels[i + 1];
                    const b = pixels[i + 2];
                    const a = pixels[i + 3];

                    if (a < 128) continue; // Skip transparent

                    // Quantize to reduce color variations
                    const qr = Math.round(r / 32) * 32;
                    const qg = Math.round(g / 32) * 32;
                    const qb = Math.round(b / 32) * 32;

                    const key = `${qr},${qg},${qb}`;
                    colors.set(key, (colors.get(key) || 0) + 1);
                }

                // Sort by frequency and get top 6
                const sorted = Array.from(colors.entries())
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 6);

                this.state.extractedColors = sorted.map(([rgb]) => {
                    const [r, g, b] = rgb.split(',').map(Number);
                    return `rgb(${r}, ${g}, ${b})`;
                });

                resolve();
            };
            img.src = imageData;
        });
    }

    removeReference() {
        this.state = {
            hasReference: false,
            referenceImage: null,
            referenceData: null,
            extractedColors: [],
            weight: 100,
            locked: false
        };
        this.refresh();
    }

    lockReference() {
        this.state.locked = true;
        this.refresh();
    }

    unlockReference() {
        this.state.locked = false;
        this.refresh();
    }

    getStyleData() {
        return {
            hasReference: this.state.hasReference,
            referenceData: this.state.referenceData,
            extractedColors: this.state.extractedColors,
            weight: this.state.weight,
            locked: this.state.locked
        };
    }

    getStylePromptText() {
        if (!this.state.hasReference) return '';

        return `Style Reference Applied (Weight: ${this.state.weight}%)
Use the visual style, color palette, and aesthetic mood from the reference image.
Extracted color palette: ${this.state.extractedColors.join(', ')}
Maintain consistency with this style across all generations.`;
    }

    refresh() {
        this.init('style-reference-section');
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StyleReferenceSectionV3;
}
