// Gemini API Integration for Nano Banana (Gemini 2.5 Flash Image)
// Handles image generation with proper error handling and caching

class GeminiAPI {
    constructor() {
        this.apiKey = null;
        this.baseURL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent';
        this.cache = new Map(); // Cache generated images
        this.referenceImage = null; // Store reference image for consistency
    }

    // Set API key
    setAPIKey(key) {
        this.apiKey = key;
        localStorage.setItem('gemini-api-key', key);
    }

    // Load API key from localStorage
    loadAPIKey() {
        const stored = localStorage.getItem('gemini-api-key');
        if (stored) {
            this.apiKey = stored;
            return true;
        }
        return false;
    }

    // Validate API key is set
    validateAPIKey() {
        if (!this.apiKey) {
            throw new Error('API key not set. Please enter your Gemini API key.');
        }
    }

    // Set reference image for consistency
    async setReferenceImage(imageData) {
        this.referenceImage = imageData;
    }

    // Convert image to base64 for API
    async imageToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                // Remove data:image/xxx;base64, prefix
                const base64 = reader.result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // Generate dinosaur image using Nano Banana
    async generateDinosaurImage(prompt, useReference = false, dinoId = null) {
        this.validateAPIKey();

        // Check cache first
        const cacheKey = `dino-${dinoId}-${useReference}`;
        if (dinoId && this.cache.has(cacheKey)) {
            console.log('Using cached image for', cacheKey);
            return this.cache.get(cacheKey);
        }

        try {
            // Build request body
            const requestBody = {
                contents: [{
                    parts: []
                }],
                generationConfig: {
                    temperature: 0.4, // Lower temperature for more consistency
                    topK: 32,
                    topP: 1,
                    maxOutputTokens: 8192,
                    responseMimeType: "text/plain"
                }
            };

            // Add reference image if available and requested
            if (useReference && this.referenceImage) {
                requestBody.contents[0].parts.push({
                    inlineData: {
                        mimeType: "image/jpeg",
                        data: this.referenceImage
                    }
                });
            }

            // Add text prompt
            requestBody.contents[0].parts.push({
                text: prompt
            });

            // Make API request
            const response = await fetch(`${this.baseURL}?key=${this.apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || 'API request failed');
            }

            const data = await response.json();

            // Extract generated image
            // Note: Gemini 2.5 Flash Image returns images in the response
            // The actual format may vary - adjust based on API documentation
            const imageData = this.extractImageFromResponse(data);

            // Cache the result
            if (dinoId) {
                this.cache.set(cacheKey, imageData);
            }

            return imageData;

        } catch (error) {
            console.error('Gemini API Error:', error);
            throw new Error(`Failed to generate image: ${error.message}`);
        }
    }

    // Extract image data from API response
    extractImageFromResponse(response) {
        // The Gemini 2.5 Flash Image API returns images differently
        // This is a placeholder - adjust based on actual API response format
        try {
            // Check if response contains image data
            if (response.candidates && response.candidates[0]) {
                const candidate = response.candidates[0];

                // Look for inline data (base64 image)
                if (candidate.content && candidate.content.parts) {
                    for (const part of candidate.content.parts) {
                        if (part.inlineData && part.inlineData.data) {
                            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                        }
                    }
                }
            }

            throw new Error('No image found in API response');
        } catch (error) {
            console.error('Error extracting image:', error);
            throw error;
        }
    }

    // Generate placeholder image (for testing without API)
    generatePlaceholder(dinoName, category) {
        // Create a simple SVG placeholder
        const colors = {
            carnivore: '#d32f2f',
            herbivore: '#388e3c',
            pterosaur: '#1976d2',
            marine: '#0277bd'
        };

        const color = colors[category] || '#666';

        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
                <rect width="400" height="400" fill="#f5f1e8"/>
                <circle cx="200" cy="200" r="150" fill="${color}" opacity="0.3"/>
                <text x="200" y="190" font-family="Arial" font-size="24" fill="${color}" text-anchor="middle" font-weight="bold">
                    ${dinoName}
                </text>
                <text x="200" y="220" font-family="Arial" font-size="18" fill="#666" text-anchor="middle">
                    Placeholder Image
                </text>
            </svg>
        `;

        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }

    // Clear cache
    clearCache() {
        this.cache.clear();
        console.log('Image cache cleared');
    }

    // Get cache statistics
    getCacheStats() {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys())
        };
    }

    // Batch generate images with progress callback
    async batchGenerate(dinosaurs, onProgress, useReference = false) {
        const results = [];
        let completed = 0;

        for (const dino of dinosaurs) {
            try {
                // Generate prompt
                const prompt = typeof generateDinoPrompt === 'function'
                    ? generateDinoPrompt(dino, useReference)
                    : this.createBasicPrompt(dino);

                // Generate image
                const imageData = await this.generateDinosaurImage(prompt, useReference, dino.id);

                results.push({
                    success: true,
                    dinosaur: dino,
                    imageData: imageData
                });

            } catch (error) {
                console.error(`Failed to generate ${dino.name}:`, error);
                results.push({
                    success: false,
                    dinosaur: dino,
                    error: error.message
                });
            }

            // Update progress
            completed++;
            if (onProgress) {
                onProgress(completed, dinosaurs.length);
            }

            // Add small delay to avoid rate limiting
            await this.delay(1000);
        }

        return results;
    }

    // Create basic prompt if template function not available
    createBasicPrompt(dino) {
        return `Create a trading card game artwork for ${dino.name}, a ${dino.category} dinosaur.
        ${dino.promptDetails}.
        Colors: ${dino.colors.primary} with ${dino.colors.secondary}.
        Style: 1990s collectible card game aesthetic with bold outlines,
        vibrant digital painting, cream background, centered dynamic portrait.
        Warm lighting from 45-degree angle. High detail for card print.`;
    }

    // Utility: delay function
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Test API connection
    async testConnection() {
        this.validateAPIKey();

        try {
            const testPrompt = "A simple green dinosaur, cartoon style";
            await this.generateDinosaurImage(testPrompt, false, null);
            return { success: true, message: 'API connection successful!' };
        } catch (error) {
            return { success: false, message: error.message };
        }
    }
}

// Create global instance
const geminiAPI = new GeminiAPI();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GeminiAPI;
}
