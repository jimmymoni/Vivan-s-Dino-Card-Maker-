---
description: Add a new custom dinosaur to the database
---

# Add Custom Dinosaur

Add a new dinosaur to the card deck with proper data structure.

## Instructions

1. Ask the user for dinosaur details:
   - Name
   - Category (carnivore/herbivore/pterosaur/marine)
   - Size (meters)
   - Weight (tons)
   - Speed (km/h)
   - Intelligence (1-5 stars)
   - Ferocity (1-5 stars)
   - Fun fact (with emoji)
   - Primary and secondary colors
   - Physical description for AI prompts

2. Calculate an appropriate battle value based on stats

3. Generate the next available ID (current max + 1)

4. Create a properly formatted JSON object matching the schema in `data/dinosaurs.json`

5. Add the new dinosaur to the database file

6. Verify the addition by reading the file back

7. Suggest generating a test card for the new dinosaur

Arguments: $ARGUMENTS (optional: dinosaur name to add)
