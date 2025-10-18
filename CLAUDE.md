# Vivan's Dino Card Generator

## Project Overview

This is a web-based dinosaur trading card generator built for Vivan. It uses Google's Gemini 2.5 Flash Image API (Nano Banana) to generate AI-powered dinosaur artwork with consistent styling across a 40-card deck.

**Purpose**: Create personalized, printable dinosaur trading cards with custom player photos and AI-generated dino artwork.

**Target User**: Vivan (and anyone who wants a custom dino card deck!)

## Tech Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **AI Image Generation**: Google Gemini 2.5 Flash Image (Nano Banana) API
- **No Build Tools**: Runs directly in browser, no bundler required
- **No Framework Dependencies**: Vanilla JS for maximum simplicity

## Project Structure

```
dino-card-generator/
├── .claude/                    # Claude Code configuration
│   ├── commands/               # Custom slash commands
│   ├── agents/                 # Project-specific agents
│   └── settings.json           # Project settings
├── CLAUDE.md                   # This file - project documentation
├── index.html                  # Main application interface
├── styles.css                  # All styling, animations, print layouts
├── script.js                   # Main app logic & UI interactions
├── data/
│   ├── dinosaurs.json          # 40 dinosaur database with stats
│   └── prompts.js              # Nano Banana prompt templates
├── api/
│   └── gemini.js               # Gemini API integration wrapper
├── assets/                     # Images, icons (currently empty)
├── README.md                   # User documentation
└── QUICKSTART.md               # 3-minute setup guide
```

## Core Files

### Entry Point
- `index.html` - Main UI with card templates, controls, gallery

### Styling
- `styles.css` - Contains:
  - Global styles and CSS variables
  - Card front/back designs
  - 3D flip animations
  - Print layouts (9 cards per page)
  - Responsive breakpoints
  - Filter controls

### Application Logic
- `script.js` - Handles:
  - Photo upload and preview
  - Card generation workflow
  - API integration
  - Card rendering in gallery
  - Filter/sort functionality
  - Export/print features

### Data Layer
- `data/dinosaurs.json` - 40 dinosaurs with:
  - Physical stats (size, weight, speed)
  - Power ratings (intelligence, ferocity)
  - Fun facts with emojis
  - Battle values for gameplay
  - Color schemes for artwork
  - Detailed prompt descriptions

- `data/prompts.js` - Prompt template system:
  - Style anchor token for consistency
  - Master style specifications
  - Category-specific templates
  - Prompt generation functions

### API Integration
- `api/gemini.js` - Features:
  - API key management
  - Image generation requests
  - Response parsing
  - Caching system
  - Batch generation with progress
  - Error handling
  - Placeholder generation for testing

## Common Commands

### Development
```bash
# Start local server (Python)
python -m http.server 8000

# Start local server (Node.js)
npx serve

# Open in browser
open http://localhost:8000
```

### Testing
```bash
# No automated tests currently
# Manual testing workflow:
# 1. Open index.html
# 2. Upload test photo
# 3. Generate T-Rex card
# 4. Verify styling and data
```

## Key Workflows

### 1. Generate Single Card
1. User uploads photo → stored in `playerPhoto`
2. User clicks "Generate Test Card"
3. `generateSingleCard()` called with T-Rex data
4. `generateDinoPrompt()` creates optimized prompt
5. `geminiAPI.generateDinosaurImage()` calls API
6. Response parsed → image data extracted
7. `renderCard()` creates DOM elements
8. Card added to gallery

### 2. Batch Generate All Cards
1. Optionally generate reference card first (T-Rex)
2. Loop through all 40 dinosaurs
3. Generate each with consistent prompts
4. Update progress bar
5. Add 1-second delay between API calls
6. Handle errors gracefully (use placeholders)

### 3. Export Cards
- Individual PNG download per card
- Browser print → PDF (9 cards per page)
- Future: PDF export with jsPDF
- Future: ZIP download with JSZip

## Nano Banana Prompting Strategy

### The Secret to Consistency

**Problem**: AI image generators create wildly different styles unless carefully constrained.

**Solution**: Multi-layered consistency system

### 1. Style Anchor Token
Every prompt includes: `VIVANS-DINO-DECK-V1`

This acts as a "collection identifier" helping the AI understand these are part of a set.

### 2. Reference Image System
- First card (T-Rex) generated without reference
- Its image uploaded as reference for all subsequent cards
- API includes reference in multimodal request
- New cards match the reference style

### 3. Immutable Style Descriptors
These exact phrases appear in EVERY prompt:
- "1990s collectible trading card game aesthetic"
- "digital painting with bold black outlines"
- "vibrant saturated colors"
- "cream textured card background"
- "warm natural lighting, 45-degree side angle"

### 4. Category Templates
Different dinosaur types get custom poses:
- **Carnivores**: Aggressive hunting stance, fierce expression
- **Herbivores**: Defensive/grazing, calm but alert
- **Pterosaurs**: Soaring flight or perched, wings spread
- **Marine**: Swimming dynamically through water

### 5. Prompt Structure
```
Character Token: VIVANS-DINO-DECK-V1
Reference: [Use attached image as style guide]
Style Anchor: [Immutable style descriptors]
Subject: [Dinosaur name + physical description]
Colors: [Primary and secondary color palette]
Composition: [Pose + background]
Lighting: [Consistent lighting specification]
Constraints: [What to avoid]
```

## Code Style Guidelines

### JavaScript
- Use `const` and `let` (no `var`)
- Prefer template literals over string concatenation
- Async/await for API calls
- Clear function names describing actions
- Comments for complex logic only

### CSS
- CSS custom properties for colors/dimensions
- Mobile-first responsive design
- Organize by component/section
- Use semantic class names
- Print styles in separate `@media print` block

### HTML
- Semantic HTML5 elements
- Accessibility attributes (alt text, labels)
- Data attributes for dynamic content
- Templates for reusable components

## API Configuration

### Gemini API Setup
1. Get free key at https://aistudio.google.com/app/apikey
2. Paste in settings UI → saved to localStorage
3. Key included in API requests via query param

### API Endpoint
```
https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent
```

### Request Format
```javascript
{
  contents: [{
    parts: [
      { inlineData: { mimeType: "image/jpeg", data: base64 } }, // Reference
      { text: "prompt here" }  // Text prompt
    ]
  }],
  generationConfig: {
    temperature: 0.4,  // Lower = more consistent
    topK: 32,
    topP: 1
  }
}
```

### Response Structure
Images returned as base64 in `candidates[0].content.parts[].inlineData.data`

## Testing Instructions

### Manual Testing Checklist
- [ ] Photo upload works and shows preview
- [ ] API key saved to localStorage
- [ ] Single card generation successful
- [ ] Card data displays correctly (all stats)
- [ ] Flip animation smooth
- [ ] Filter buttons work
- [ ] Download individual card
- [ ] Print preview shows 9 cards per page
- [ ] Batch generation progress updates
- [ ] Error handling for failed API calls

### Test Data
- Use any JPG/PNG for player photo
- T-Rex (id: 1) recommended for initial test
- Try one card from each category

## Known Issues & Warnings

### API Response Format
⚠️ The actual Gemini 2.5 Flash Image response format may differ from documentation. The `extractImageFromResponse()` function is a best-guess implementation and may need adjustment based on real API responses.

### Placeholder Mode
If API calls fail, the system generates SVG placeholders for testing. These show dino name and category but aren't suitable for final cards.

### Browser Compatibility
- Works best in Chrome, Firefox, Safari (latest versions)
- Print layout optimized for Chrome
- LocalStorage required for API key persistence

### Rate Limiting
Built-in 1-second delay between batch generations. If hitting rate limits, increase delay in `geminiAPI.batchGenerate()`.

## Future Enhancements

### Planned Features
- [ ] jsPDF integration for proper PDF export
- [ ] JSZip for bulk PNG downloads
- [ ] Card back design variations
- [ ] Multiple art style presets
- [ ] Stat-based gameplay rules UI
- [ ] QR codes linking to dino facts
- [ ] Custom dinosaur addition UI

### Potential Improvements
- Backend API for server-side generation
- Database for saving generated decks
- Social sharing features
- Print-on-demand integration
- Mobile app version

## Repository Etiquette

### When Adding Features
1. Test thoroughly with single card first
2. Update this CLAUDE.md if workflow changes
3. Add comments for complex prompt logic
4. Maintain backward compatibility with saved data

### When Modifying Prompts
1. Test reference image system still works
2. Verify consistency across multiple cards
3. Document changes in `data/prompts.js` comments
4. Consider impact on already-generated cards

### Before Committing
1. Remove any API keys from code
2. Test with fresh localStorage (no cached key)
3. Verify print layout hasn't broken
4. Check mobile responsiveness

## Developer Environment

### Prerequisites
- Modern web browser
- Google Gemini API key
- Python or Node.js (for local server)
- Text editor (VS Code recommended)

### Recommended VS Code Extensions
- Live Server
- ESLint
- Prettier
- HTML CSS Support

### No Build Process
This project intentionally avoids build tools for simplicity. Files run directly in browser without transpilation or bundling.

## Quick Reference

### Important Functions

**script.js**
- `generateSingleCard(dino)` - Generate one card
- `generateAllCards()` - Batch generate 40 cards
- `renderCard(cardData)` - Create DOM elements
- `updateProgress(current, total)` - Update progress bar

**api/gemini.js**
- `setAPIKey(key)` - Store API key
- `generateDinosaurImage(prompt, useRef, id)` - Call API
- `batchGenerate(dinos, onProgress)` - Generate multiple
- `clearCache()` - Clear cached images

**data/prompts.js**
- `generateDinoPrompt(dino, useRef)` - Create full prompt
- `generateSimplePrompt(dino)` - Create basic prompt

### CSS Variables
```css
--card-width: 2.5in
--card-height: 3.5in
--primary-color: #2c5f2d
--carnivore-color: #d32f2f
--herbivore-color: #388e3c
--pterosaur-color: #1976d2
--marine-color: #0277bd
```

### Data Structure (dinosaurs.json)
```javascript
{
  id: number,
  name: string,
  category: "carnivore" | "herbivore" | "pterosaur" | "marine",
  size: number,    // meters
  weight: number,  // tons
  speed: number,   // km/h
  intelligence: 1-5,
  ferocity: 1-5,
  funFact: string,
  battleValue: number,
  colors: { primary: string, secondary: string },
  promptDetails: string
}
```

---

**Last Updated**: 2025-01-18

**Maintained By**: Claude Code for Vivan

**Questions?**: Check README.md or QUICKSTART.md for user-facing documentation
