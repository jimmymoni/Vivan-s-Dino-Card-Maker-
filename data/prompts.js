// Nano Banana Prompt Template System for Vivan's Dino Card Generator
// Based on best practices for consistent image generation

const STYLE_ANCHOR_TOKEN = "VIVANS-DINO-DECK-V1";

// Master style specifications (keep identical across all cards)
const MASTER_STYLE = {
  artStyle: "1990s collectible trading card game aesthetic",
  technique: "digital painting with bold black outlines",
  colorTreatment: "vibrant saturated colors with high contrast",
  background: "cream textured card background",
  lighting: "warm natural lighting, 45-degree side angle, dramatic shadows",
  composition: "centered dynamic creature portrait",
  quality: "high detail suitable for 2.5x3.5 inch trading card print, 300 DPI",
  constraints: "NOT photorealistic, NOT 3D render, NOT watercolor or sketch style"
};

// Category-specific variations
const CATEGORY_TEMPLATES = {
  carnivore: {
    pose: "aggressive hunting stance, fierce expression, dynamic action pose",
    background: "prehistoric landscape with dramatic sky",
    mood: "powerful and intimidating"
  },
  herbivore: {
    pose: "defensive or grazing stance, calm but alert expression",
    background: "lush prehistoric vegetation and ferns",
    mood: "majestic and peaceful"
  },
  pterosaur: {
    pose: "soaring flight pose or perched on cliff edge, wings spread",
    background: "clear prehistoric sky with distant landscape below",
    mood: "graceful and aerial"
  },
  marine: {
    pose: "swimming dynamically through water, showing movement",
    background: "underwater prehistoric ocean with light rays from surface",
    mood: "powerful and mysterious"
  }
};

// Generate complete prompt for a dinosaur card
function generateDinoPrompt(dinosaur, useReference = false) {
  const categoryTemplate = CATEGORY_TEMPLATES[dinosaur.category];

  let prompt = `Character Token: ${STYLE_ANCHOR_TOKEN}\n\n`;

  if (useReference) {
    prompt += `Reference: Use the exact same art style as the attached reference card from ${STYLE_ANCHOR_TOKEN} collection. Maintain identical lighting, color treatment, outline style, and composition structure.\n\n`;
  }

  // Style Anchor (always identical)
  prompt += `Style Anchor: ${MASTER_STYLE.artStyle}, ${MASTER_STYLE.technique}, ${MASTER_STYLE.colorTreatment}, ${MASTER_STYLE.background}\n\n`;

  // Subject Details
  prompt += `Subject: ${dinosaur.name}\n`;
  prompt += `Type: ${dinosaur.category.charAt(0).toUpperCase() + dinosaur.category.slice(1)}\n`;
  prompt += `Physical Description: ${dinosaur.promptDetails}\n`;
  prompt += `Size: ${dinosaur.size} meters, Weight: ${dinosaur.weight} tons\n`;
  prompt += `Color Palette: ${dinosaur.colors.primary} as primary color with ${dinosaur.colors.secondary}\n\n`;

  // Composition
  prompt += `Composition: ${categoryTemplate.pose}, ${MASTER_STYLE.composition}\n`;
  prompt += `Background: ${categoryTemplate.background}, simple and uncluttered to keep focus on creature\n`;
  prompt += `Mood: ${categoryTemplate.mood}\n\n`;

  // Lighting
  prompt += `Lighting: ${MASTER_STYLE.lighting}, emphasizing texture and form\n\n`;

  // Technical specs
  prompt += `Technical Requirements: ${MASTER_STYLE.quality}\n`;
  prompt += `Preserve ${STYLE_ANCHOR_TOKEN} collection visual consistency\n\n`;

  // Constraints
  prompt += `Constraints: ${MASTER_STYLE.constraints}\n`;
  prompt += `NO complex backgrounds, NO multiple creatures, NO text or labels on the artwork\n`;
  prompt += `MAINTAIN bold outline style, MAINTAIN cream background treatment, MAINTAIN ${STYLE_ANCHOR_TOKEN} aesthetic`;

  return prompt;
}

// Generate simplified prompt for quick testing
function generateSimplePrompt(dinosaur) {
  return `${STYLE_ANCHOR_TOKEN} collection card artwork: ${dinosaur.name}, ${dinosaur.promptDetails}, ${dinosaur.colors.primary} with ${dinosaur.colors.secondary}, ${CATEGORY_TEMPLATES[dinosaur.category].pose}, 1990s trading card game style, bold outlines, vibrant colors, cream background, centered composition, ${MASTER_STYLE.lighting}`;
}

// JSON-style aesthetic specification for advanced consistency
function getAestheticJSON() {
  return {
    "character_token": STYLE_ANCHOR_TOKEN,
    "art_style": "1990s trading card game",
    "technique": "digital painting with bold outlines",
    "color_saturation": "vibrant, high contrast",
    "background": "cream textured with simple environment",
    "lighting": "warm natural, 45° side angle",
    "composition": "centered creature portrait",
    "detail_level": "high, print-ready 300 DPI",
    "constraints": {
      "avoid": ["photorealistic", "3D render", "modern digital art", "watercolor", "sketch"],
      "maintain": ["bold outlines", "cream background", "collection consistency"]
    }
  };
}

// Negative prompt (what to avoid)
const NEGATIVE_PROMPT = "NOT photorealistic, NOT 3D render, NOT modern CGI, NOT watercolor, NOT sketch, NOT loose painting, NO complex backgrounds, NO multiple characters, NO anime style, NO text or watermarks, NO blurry details";

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    STYLE_ANCHOR_TOKEN,
    MASTER_STYLE,
    CATEGORY_TEMPLATES,
    generateDinoPrompt,
    generateSimplePrompt,
    getAestheticJSON,
    NEGATIVE_PROMPT
  };
}
