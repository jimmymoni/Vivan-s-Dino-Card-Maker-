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

// Generate complete prompt for a dinosaur card with multi-image reference support
function generateDinoPrompt(dinosaur, options = {}) {
  const {
    useReference = false,
    styleRefPrompt = '',
    frontCardRef = false,
    styleWeight = 100
  } = options;

  const categoryTemplate = CATEGORY_TEMPLATES[dinosaur.category];

  let prompt = `Character Token: ${STYLE_ANCHOR_TOKEN}\n\n`;

  // Multi-image reference support (like Midjourney --sref)
  if (useReference || styleRefPrompt || frontCardRef) {
    prompt += `Reference Images Applied:\n`;

    if (styleRefPrompt) {
      prompt += `- Style Reference: ${styleRefPrompt} (Weight: ${styleWeight}%)\n`;
    }

    if (frontCardRef) {
      prompt += `- Front Card Reference: Match the card design aesthetic, borders, and overall style from the front card template\n`;
    }

    if (useReference && !styleRefPrompt) {
      prompt += `- Collection Reference: Use the exact same art style as previous cards from ${STYLE_ANCHOR_TOKEN} collection\n`;
    }

    prompt += `\nMaintain: Identical lighting, color treatment, outline style, and composition structure across ALL references.\n`;
    prompt += `Blend all reference styles cohesively while adapting to the subject.\n\n`;
  }

  // Style Anchor (always identical)
  prompt += `Style Anchor: ${MASTER_STYLE.artStyle}, ${MASTER_STYLE.technique}, ${MASTER_STYLE.colorTreatment}, ${MASTER_STYLE.background}\n\n`;

  // Subject Details
  prompt += `Subject: ${dinosaur.name}\n`;
  prompt += `Type: ${dinosaur.category.charAt(0).toUpperCase() + dinosaur.category.slice(1)}\n`;
  prompt += `Physical Description: ${dinosaur.promptDetails}\n`;
  prompt += `Size: ${dinosaur.size} meters, Weight: ${dinosaur.weight} tons\n`;
  prompt += `Color Palette: ${dinosaur.colors.primary} as primary color with ${dinosaur.colors.secondary}\n`;
  prompt += `Blend subject colors harmoniously with reference palette\n\n`;

  // Composition
  prompt += `Composition: ${categoryTemplate.pose}, ${MASTER_STYLE.composition}\n`;
  prompt += `Background: ${categoryTemplate.background}, simple and uncluttered to keep focus on creature\n`;
  prompt += `Mood: ${categoryTemplate.mood}\n\n`;

  // Lighting
  prompt += `Lighting: ${MASTER_STYLE.lighting}, emphasizing texture and form\n`;
  prompt += `Match lighting direction and intensity from reference images\n\n`;

  // Technical specs
  prompt += `Technical Requirements: ${MASTER_STYLE.quality}\n`;
  prompt += `Preserve ${STYLE_ANCHOR_TOKEN} collection visual consistency\n\n`;

  // Constraints
  prompt += `Constraints: ${MASTER_STYLE.constraints}\n`;
  prompt += `NO complex backgrounds, NO multiple creatures, NO text or labels on the artwork\n`;
  prompt += `MAINTAIN bold outline style, MAINTAIN cream background treatment, MAINTAIN ${STYLE_ANCHOR_TOKEN} aesthetic\n`;
  prompt += `Keep all cards visually cohesive as part of the same deck`;

  return prompt;
}

// Generate prompt for front card template design
function generateFrontCardPrompt(options = {}) {
  const {
    styleRefPrompt = '',
    styleWeight = 100,
    deckTitle = 'Dino Battle Cards',
    playerName = 'Player',
    variationStyle = 'modern'
  } = options;

  let prompt = ``;

  // Style reference (if provided)
  if (styleRefPrompt) {
    prompt += `Style Reference: ${styleRefPrompt}\n`;
    prompt += `Apply the visual style with ${styleWeight}% influence.\n`;
    prompt += `Extract: color palette, lighting style, textures, overall aesthetic mood.\n\n`;
  }

  prompt += `Create a trading card FRONT design template.\n\n`;

  prompt += `Card Information:\n`;
  prompt += `- Deck Title: "${deckTitle}"\n`;
  prompt += `- Player Name: "${playerName}"\n`;
  prompt += `- Style Variation: ${variationStyle}\n\n`;

  prompt += `Layout Requirements:\n`;
  prompt += `- Header area for deck title (top)\n`;
  prompt += `- Central circular/oval area for player photo (LEAVE EMPTY - photo will be inserted separately)\n`;
  prompt += `- Footer area for player name (bottom)\n`;
  prompt += `- Decorative border/frame design\n`;
  prompt += `- Background pattern that complements the style reference\n\n`;

  prompt += `Design Guidelines:\n`;
  prompt += `- Trading card aesthetic (poker card dimensions: 2.5" x 3.5")\n`;
  prompt += `- Portrait orientation\n`;
  prompt += `- Bold, eye-catching design suitable for kids\n`;
  prompt += `- Leave the photo area as a placeholder (subtle indication of where photo goes)\n`;
  prompt += `- Cohesive color scheme throughout\n\n`;

  prompt += `DO NOT:\n`;
  prompt += `- Include actual photo in the design\n`;
  prompt += `- Add dinosaur imagery (this is for the FRONT only)\n`;
  prompt += `- Include too much text or clutter\n\n`;

  prompt += `Maintain visual consistency with the style reference while creating a unique, appealing card front.`;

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
    generateFrontCardPrompt,
    generateSimplePrompt,
    getAestheticJSON,
    NEGATIVE_PROMPT
  };
}
