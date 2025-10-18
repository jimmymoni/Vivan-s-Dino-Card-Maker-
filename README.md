# 🦖 Vivan's Dino Card Generator v2.0

An AI-powered dinosaur trading card generator using Google's Nano Banana (Gemini 2.5 Flash Image) with advanced style consistency features inspired by Midjourney's --sref system.

## ✨ Features

### 🎨 Style Reference System
- Upload reference images to guide the AI's artistic style
- Automatic color palette extraction from reference images
- Adjustable style weight (0-100%) for fine control
- Lock/unlock functionality to maintain consistency

### 🖼️ Two-Tab Workflow

#### Tab 1: Front Designer
- Upload player photo (Vivan's photo)
- Generate 5 unique front card template variations
- Select favorite design and lock it
- Customizable player name and deck title

#### Tab 2: Dino Generator
- Complete database of 40 dinosaurs across 4 categories:
  - 🥩 Carnivores (10 dinos)
  - 🌿 Herbivores (15 dinos)
  - 🦅 Pterosaurs (8 dinos)
  - 🌊 Marine Reptiles (7 dinos)
- Advanced filtering, sorting, and search
- Single card or batch generation
- Progress tracking for batch operations
- Generated card gallery with preview/download

### 📊 Complete Dinosaur Stats
Each card includes:
- Physical stats (size, weight, speed)
- Power ratings (intelligence ⭐, ferocity ⭐)
- Battle value for gameplay
- Fun facts with emojis
- Scientifically accurate color palettes

### 🚀 Advanced Features
- Multi-image reference prompting (style ref + front card + previous cards)
- LocalStorage persistence (API key, generated cards, state)
- Toast notifications for user feedback
- Modal system (settings, export, preview)
- Loading states and progress indicators
- Export options (PDF, ZIP, Style Profile)

## 🛠️ Technology Stack

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS variables
- **Vanilla JavaScript** - Component-based architecture
- **Gemini 2.5 Flash Image (Nano Banana)** - AI image generation
- **LocalStorage API** - Client-side persistence

## 📁 Project Structure

```
DINO DINO/
├── index-v2.html              # Main application HTML
├── styles-v2.css              # Complete stylesheet
├── app.js                     # Main application controller
│
├── components/                # Modular UI components
│   ├── StyleReferencePanel.js # Midjourney-style --sref system
│   ├── TabNavigation.js       # Two-tab system
│   ├── FrontDesigner.js       # Front card template designer
│   └── DinoGenerator.js       # Dinosaur selection & generation
│
├── api/
│   └── gemini.js              # Gemini API integration
│
├── data/
│   ├── dinosaurs.json         # Complete dino database (40 entries)
│   └── prompts.js             # Nano Banana prompt templates
│
├── .claude/                   # Claude Code configuration
│   ├── settings.json
│   └── commands/              # Custom slash commands
│       ├── generate-card.md
│       ├── test-prompts.md
│       ├── validate-setup.md
│       ├── add-dinosaur.md
│       └── optimize-prompts.md
│
├── CLAUDE.md                  # Developer documentation
├── README.md                  # This file
└── TESTING.md                 # Testing checklist
```

## 🚀 Getting Started

### Prerequisites

1. **Modern web browser** (Chrome, Firefox, Edge recommended)
2. **Google Gemini API key** (free tier available)
   - Get your key at https://aistudio.google.com/app/apikey

### Installation

1. Clone or download this repository
2. Open `index-v2.html` in your web browser
3. Enter your Gemini API key in the sidebar
4. Click "Test Connection" to verify setup

### Quick Start Guide

#### Step 1: Set Up Style Reference (Optional)
1. Upload a reference image that represents your desired art style
2. Adjust the style weight slider (100% = maximum influence)
3. Lock the reference to maintain consistency

#### Step 2: Design Front Card
1. Click "Front Designer" tab
2. Upload Vivan's photo
3. Enter player name and deck title
4. Click "Generate 5 Variations"
5. Select your favorite variation
6. Click "Lock This Design"

#### Step 3: Generate Dinosaur Cards
1. The app automatically switches to "Dino Generator" tab
2. Browse the 40 dinosaurs (filter/sort/search as needed)
3. Select dinosaurs using checkboxes
4. Click "Generate Selected Cards" for batch generation
   - OR click individual "Generate" buttons
5. View generated cards in the gallery
6. Preview, download, or regenerate as needed

#### Step 4: Export Your Deck
1. Click "Export Deck" button in header
2. Choose format:
   - **PDF**: Print-ready, 9 cards per page
   - **ZIP**: Individual PNG files
   - **Style Profile**: Save your style settings
3. Configure export settings
4. Click "Export Now"

## 🎨 Prompting Strategy

### Consistency Mechanisms

The app uses multiple layers to ensure all 40 cards look cohesive:

1. **Style Anchor Tokens**
   - Unique identifier: `VIVANS-DINO-DECK-V1`
   - Used across all prompts for collection consistency

2. **Multi-Image References**
   - Style reference image (optional)
   - Front card template (locked design)
   - Previous generated cards (for visual continuity)

3. **Immutable Style Descriptors**
   - Fixed across all cards:
     - Art style: "1990s collectible trading card game aesthetic"
     - Technique: "Digital painting with bold black outlines"
     - Color treatment: "Vibrant saturated colors with high contrast"
     - Background: "Cream textured card background"
     - Lighting: "Warm natural lighting, 45-degree side angle"

4. **Category-Specific Variations**
   - Carnivore: Aggressive poses, dramatic backgrounds
   - Herbivore: Peaceful poses, lush vegetation
   - Pterosaur: Flight poses, sky backgrounds
   - Marine: Swimming poses, underwater scenes

5. **Low Temperature**
   - API temperature set to 0.4 for more consistent results

### Prompt Anatomy

Each dinosaur prompt includes:
- Character token for collection identity
- Reference image metadata (if used)
- Style anchor (immutable across deck)
- Subject details (name, category, physical description)
- Color palette (from dino data + reference harmony)
- Composition guidelines (category-specific)
- Lighting specifications (matched to references)
- Technical requirements (card print quality)
- Constraints (what to avoid)

See `data/prompts.js` for complete templates.

## 🧩 Component Architecture

### StyleReferencePanel
- Handles image upload (drag & drop)
- Extracts color palette using canvas API
- Manages style weight and lock state
- Emits style change events

### TabNavigation
- Simple two-tab system
- Handles active state and visibility
- Emits tab change events

### FrontDesigner
- Photo upload and preview
- Template variation generation
- Selection and locking mechanism
- Integrates with style reference

### DinoGenerator
- Dinosaur list with rich filtering/sorting
- Single and batch generation
- Progress tracking
- Generated card gallery with actions

### Main App Controller (`app.js`)
- Orchestrates all components
- Manages global state
- Handles modal system
- Provides toast notifications
- LocalStorage persistence

## 🎮 Dinosaur Categories

### 🥩 Carnivores (10)
T-Rex, Velociraptor, Spinosaurus, Allosaurus, Carnotaurus, Dilophosaurus, Giganotosaurus, Megalosaurus, Ceratosaurus, Albertosaurus

### 🌿 Herbivores (15)
Triceratops, Stegosaurus, Brachiosaurus, Ankylosaurus, Parasaurolophus, Iguanodon, Pachycephalosaurus, Diplodocus, Apatosaurus, Styracosaurus, Maiasaura, Protoceratops, Edmontonia, Therizinosaurus, Gallimimus

### 🦅 Pterosaurs (8)
Pteranodon, Quetzalcoatlus, Rhamphorhynchus, Dimorphodon, Pterodactylus, Tapejara, Dsungaripterus, Ornithocheirus

### 🌊 Marine Reptiles (7)
Mosasaurus, Plesiosaurus, Ichthyosaurus, Elasmosaurus, Liopleurodon, Kronosaurus, Tylosaurus

## ⚙️ Configuration

### API Settings
- **Model**: gemini-2.5-flash-image
- **Temperature**: 0.4 (for consistency)
- **TopK**: 32
- **TopP**: 1
- **Max Output Tokens**: 8192

### Card Specifications
- **Dimensions**: 2.5" × 3.5" (standard poker card size)
- **Orientation**: Portrait
- **DPI**: 300 (print quality)
- **Format**: PNG/JPEG

## 🐛 Troubleshooting

### Common Issues

**Q: API test fails**
- Verify API key is correct
- Check internet connection
- Ensure you have remaining API quota
- Check browser console for detailed errors

**Q: Generated cards look inconsistent**
- Lock a style reference image
- Ensure front design is locked before generating
- Increase style weight to 100%
- Don't change reference between batches

**Q: Generation is slow**
- Normal - each card takes 5-15 seconds
- Batch generation includes 1-second delay between cards
- Consider generating overnight for full deck

**Q: Can't see generated cards**
- Check browser console for errors
- Verify API response format (see `api/gemini.js`)
- Ensure sufficient API quota remaining

**Q: Images not downloading**
- Check browser's download settings
- Ensure pop-ups are allowed
- Try different browser

## 📝 Claude Code Commands

Custom slash commands available:

- `/generate-card` - Generate a single dinosaur card
- `/test-prompts` - Test prompt variations
- `/validate-setup` - Verify project structure
- `/add-dinosaur` - Add new dinosaur to database
- `/optimize-prompts` - Analyze and improve prompts

See `.claude/commands/` for details.

## 🚧 Future Enhancements

### Planned Features
- [ ] Full PDF export with jsPDF
- [ ] ZIP export with JSZip
- [ ] Card flip animation in preview
- [ ] Print layout view (9 cards per page)
- [ ] Batch download all cards
- [ ] Import style profile
- [ ] Undo/redo functionality
- [ ] Card editing tools
- [ ] Custom dinosaur creation
- [ ] Multiple deck support

### Known Limitations
- PDF/ZIP export currently show placeholder alerts
- Card flip in preview not yet implemented
- No server-side storage (all client-side)
- Limited to 40 pre-defined dinosaurs
- Requires active internet for API calls

## 🤝 Contributing

This is a personal project for Vivan, but suggestions are welcome!

### Making Changes
1. Read `CLAUDE.md` for developer guidelines
2. Follow existing code style and component patterns
3. Test changes with `TESTING.md` checklist
4. Update documentation as needed

### Adding Dinosaurs
1. Edit `data/dinosaurs.json`
2. Follow existing JSON structure
3. Ensure unique ID and complete stats
4. Add to appropriate category
5. Include prompt details for AI generation

## 📄 License

Personal project - all rights reserved.
The Gemini API usage is subject to Google's terms of service.

## 🙏 Acknowledgments

- Built with **Claude Code** by Anthropic
- Powered by **Google Gemini 2.5 Flash Image** (Nano Banana)
- Inspired by **Midjourney's** style reference system
- Created with ❤️ for **Vivan**

## 📞 Support

For issues or questions:
1. Check `CLAUDE.md` for developer docs
2. Review `TESTING.md` for troubleshooting
3. Check browser console for errors
4. Verify API key and quota

---

**Version**: 2.0
**Last Updated**: 2025-10-18
**Made with**: Claude Code
