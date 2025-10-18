---
description: Test and validate Nano Banana prompt generation
---

# Test Prompts System

Validate the prompt generation system for consistency.

## Instructions

1. Load `data/dinosaurs.json` and select 3-5 sample dinosaurs from different categories

2. For each dinosaur, use `data/prompts.js` to generate:
   - Full detailed prompt
   - Simple prompt variant

3. Display the generated prompts and verify:
   - Style anchor token "VIVANS-DINO-DECK-V1" is present
   - Immutable style descriptors are consistent
   - Category-specific pose instructions are appropriate
   - Color palettes match dinosaur data
   - Constraints are clearly stated

4. Identify any inconsistencies or missing elements

5. Suggest improvements to prompt templates if needed

Arguments: $ARGUMENTS (optional: specific dinosaur names to test, comma-separated)
