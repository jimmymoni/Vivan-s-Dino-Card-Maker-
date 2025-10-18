---
description: Generate a test dinosaur card with AI artwork
---

# Generate Dinosaur Card

Generate a single dinosaur trading card for testing.

## Instructions

1. Check if the user has:
   - Uploaded a player photo
   - Set up their Gemini API key
   - Specified which dinosaur (or default to T-Rex)

2. If missing requirements, prompt the user to provide them

3. Generate the specified dinosaur card by:
   - Loading the dinosaur data from `data/dinosaurs.json`
   - Creating an optimized Nano Banana prompt using `data/prompts.js`
   - Calling the Gemini API via `api/gemini.js`
   - Rendering the card in the gallery

4. Display the generated card and confirm it looks correct

Arguments: $ARGUMENTS (dinosaur name, defaults to "Tyrannosaurus Rex" if not provided)
