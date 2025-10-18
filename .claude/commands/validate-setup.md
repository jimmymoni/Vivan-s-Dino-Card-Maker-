---
description: Validate project setup and API configuration
---

# Validate Setup

Check that the dino card generator is properly configured and ready to use.

## Validation Checklist

1. **File Structure**
   - Verify all required files exist:
     - index.html
     - styles.css
     - script.js
     - data/dinosaurs.json
     - data/prompts.js
     - api/gemini.js
   - Check that .claude directory structure is correct

2. **Data Integrity**
   - Load `data/dinosaurs.json`
   - Verify all 40 dinosaurs are present
   - Check that each dinosaur has required fields:
     - id, name, category, size, weight, speed
     - intelligence, ferocity, battleValue
     - funFact, colors, promptDetails

3. **Prompt System**
   - Load `data/prompts.js`
   - Verify STYLE_ANCHOR_TOKEN exists
   - Check MASTER_STYLE is complete
   - Verify all category templates exist

4. **API Integration**
   - Check `api/gemini.js` exports GeminiAPI class
   - Verify key methods exist:
     - setAPIKey()
     - generateDinosaurImage()
     - batchGenerate()

5. **Dependencies**
   - Check if any external libraries are needed
   - Verify browser compatibility requirements

6. Report validation results with any issues found
