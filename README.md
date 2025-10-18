# Vivan's Dino Card Generator

A custom dinosaur trading card generator powered by Google's Gemini 2.5 Flash Image (Nano Banana) API. Create a complete deck of 40 unique dinosaur cards with custom artwork, stats, and personalized player photos!

## Features

- **40 Unique Dinosaurs**: Complete database including carnivores, herbivores, pterosaurs, and marine reptiles
- **AI-Powered Artwork**: Uses Nano Banana API with optimized prompts for consistent card generation
- **Personalized Cards**: Upload your own photo for the card fronts
- **Professional Design**: Vintage 1990s trading card game aesthetic
- **Interactive Cards**: Flip animation to view front and back
- **Print Ready**: Export and print cards at standard poker size (2.5" x 3.5")
- **Battle Stats**: Each card includes size, weight, speed, intelligence, ferocity, and battle power ratings

## Project Structure

```
dino-card-generator/
├── index.html              # Main application interface
├── styles.css              # All styling and animations
├── script.js               # Main application logic
├── data/
│   ├── dinosaurs.json      # 40 dinosaur database with stats
│   └── prompts.js          # Nano Banana prompt templates
├── api/
│   └── gemini.js           # Gemini API integration
└── README.md               # This file
```

## Getting Started

### Prerequisites

1. **Google Gemini API Key** (Free)
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Get API Key" to generate a free key

2. **Modern Web Browser**
   - Chrome, Firefox, Safari, or Edge (latest version)

3. **Local Web Server** (for development)
   - Python: `python -m http.server 8000`
   - Node.js: `npx serve`
   - VS Code: Use Live Server extension

### Installation

1. **Download/Clone the Project**
   ```bash
   # All files are already in the current directory
   cd "C:\Users\Tomso\OneDrive\Documents\DINO DINO"
   ```

2. **Start Local Server**
   ```bash
   # Using Python (if installed)
   python -m http.server 8000

   # Using Node.js (if installed)
   npx serve
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:8000`
   - Or simply open `index.html` directly in your browser

## How to Use

### Step 1: Setup Your Deck

1. **Upload Vivan's Photo**
   - Click "Choose File" under "Upload Vivan's Photo"
   - Select a clear photo (face visible, good lighting)
   - Preview will appear below

2. **Enter Player Details**
   - Player Name: "Vivan" (or customize)
   - Deck Title: "Dino Battle Cards" (or customize)

3. **Add API Key**
   - Paste your Google Gemini API key
   - Check "Use reference image for consistency" (recommended)

### Step 2: Generate Cards

**Option A: Test Single Card (Recommended First)**
- Click "Generate Test Card (T-Rex)"
- Verify the card looks good before generating more

**Option B: Generate All 40 Cards**
- Click "Generate All 40 Cards"
- Wait 5-10 minutes for complete generation
- Estimated cost: ~$0.80 at $0.02/image

**Option C: Generate Selected Cards**
- Select specific dinosaurs from the list (Ctrl+Click for multiple)
- Click "Generate Selected Cards"

### Step 3: View & Customize

- Click cards to flip between front and back
- Use category filters (Carnivores, Herbivores, etc.)
- Download individual cards with the download button
- Regenerate any card if you want a different artwork

### Step 4: Export & Print

**Print Cards**
- Click "Print Cards" button
- Use browser print dialog
- Select "Save as PDF" for digital version
- Or print directly to create physical cards

**Individual Downloads**
- Click download button on any card
- Saves as high-quality PNG image

## Nano Banana Prompting Strategy

### Why Consistency Matters

The key to creating a cohesive card deck is maintaining visual consistency across all 40 cards. This project uses advanced prompting techniques:

### Master Prompt Template

Each dinosaur uses this structure:

```
Character Token: VIVANS-DINO-DECK-V1
Style Anchor: 1990s collectible trading card game aesthetic
Subject: [Dinosaur details]
Composition: Centered dynamic portrait
Lighting: Warm natural lighting, 45-degree angle
Constraints: Bold outlines, cream background
```

### Key Consistency Features

1. **Style Anchor Token**: `VIVANS-DINO-DECK-V1` appears in every prompt
2. **Reference Image**: First generated card (T-Rex) used as visual reference
3. **Immutable Descriptors**: Same exact phrases for style, lighting, and background
4. **Category Templates**: Customized poses for carnivores, herbivores, pterosaurs, and marine reptiles

### Prompt Customization

Want to modify the art style? Edit `data/prompts.js`:

```javascript
const MASTER_STYLE = {
  artStyle: "YOUR STYLE HERE",
  technique: "YOUR TECHNIQUE",
  // ... other settings
};
```

## Dinosaur Database

### 40 Cards Breakdown

- **15 Carnivores**: T-Rex, Velociraptor, Spinosaurus, Allosaurus, etc.
- **15 Herbivores**: Triceratops, Stegosaurus, Brachiosaurus, etc.
- **5 Pterosaurs**: Pteranodon, Quetzalcoatlus, etc.
- **5 Marine Reptiles**: Mosasaurus, Plesiosaurus, etc.

### Card Attributes

Each card includes:
- Name & Category
- Physical Stats (Size, Weight, Speed)
- Power Ratings (Intelligence & Ferocity 1-5 stars)
- Fun Fact with emojis
- Battle Power Value (for gameplay)

### Adding Custom Dinosaurs

Edit `data/dinosaurs.json`:

```json
{
  "id": 41,
  "name": "Your Dinosaur",
  "category": "carnivore",
  "size": 10,
  "weight": 5,
  "speed": 45,
  "intelligence": 4,
  "ferocity": 5,
  "funFact": "Amazing fact here! 🦖",
  "battleValue": 85,
  "colors": {
    "primary": "green",
    "secondary": "orange stripes"
  },
  "promptDetails": "detailed physical description for AI"
}
```

## API Usage & Costs

### Gemini 2.5 Flash Image (Nano Banana)

- **Model**: `gemini-2.5-flash-image`
- **Cost**: ~$30 per 1 million tokens (1 image ≈ 1,290 tokens)
- **Estimated**: $0.02 per card image
- **40 Cards Total**: ~$0.80

### Free Tier

Google offers generous free tier:
- Check current limits at [Google AI Studio](https://aistudio.google.com/)

### Rate Limiting

The app includes built-in delays between generations to avoid rate limits.

## Troubleshooting

### "API key not set" Error
- Make sure you've pasted your API key in the settings
- Check that the key is valid at Google AI Studio

### Cards Not Generating
- Verify internet connection
- Check browser console for errors (F12)
- Try generating a single test card first

### Images Look Different
- Enable "Use reference image for consistency"
- Regenerate the first card (T-Rex) to reset the reference
- Lower temperature in `api/gemini.js` for more consistency

### Print Layout Issues
- Use Chrome or Firefox for best print results
- Select "Fit to Page" in print settings
- Cards are designed for standard letter paper

## Game Rules Ideas

Want to play with the cards? Here are some battle mechanics:

### Simple Battle
- Compare Battle Power values
- Highest number wins

### Advanced Battle
- Rock-Paper-Scissors categories:
  - Carnivores beat Herbivores
  - Herbivores beat Pterosaurs
  - Pterosaurs beat Carnivores
  - Marine beats all when in water
- Use stats for tiebreakers

### Stat Challenges
- Players call out a stat (Speed, Intelligence, etc.)
- Higher stat wins the round

## Customization Tips

### Change Color Scheme

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2c5f2d;
    --accent-color: #ff6b35;
    /* ... customize colors */
}
```

### Adjust Card Size

```css
:root {
    --card-width: 2.5in;
    --card-height: 3.5in;
}
```

### Modify Card Layout

Edit the card template structure in `index.html` (search for `id="card-template"`)

## Credits

- **Created for**: Vivan
- **AI Image Generation**: Google Gemini 2.5 Flash Image (Nano Banana)
- **Dinosaur Facts**: Various paleontology sources
- **Design**: Inspired by 1990s trading card games

## License

This is a personal project created for Vivan. Feel free to modify and customize for personal use!

## Support

Having issues? Check:
1. Browser console (F12) for error messages
2. Verify API key is correct
3. Ensure all files are in correct directories
4. Try with a different browser

---

**Have fun creating your dino deck!** 🦖🦕

*Remember: Each card is unique thanks to AI generation, making your deck truly one-of-a-kind!*
