---
description: Optimize Nano Banana prompts for better consistency
---

# Optimize Prompts

Analyze and improve the Nano Banana prompt templates for maximum consistency.

## Analysis Tasks

1. **Review Current Prompts**
   - Read `data/prompts.js`
   - Identify the consistency mechanisms:
     - Style anchor token
     - Immutable descriptors
     - Reference image usage
     - Category templates

2. **Check Against Best Practices**
   - Verify prompts follow Nano Banana best practices:
     - Descriptive natural language (not keyword lists)
     - Clear preservation instructions
     - Specific style anchors
     - Appropriate temperature settings
   - Compare against research from:
     - Google's official Gemini docs
     - Nano Banana prompting guides

3. **Identify Improvements**
   - Look for areas that could be more specific
   - Find any inconsistent phrasing
   - Check if negative prompts are comprehensive
   - Evaluate category template differentiation

4. **Suggest Enhancements**
   - Propose specific prompt improvements
   - Recommend additional consistency mechanisms
   - Suggest A/B testing strategies

5. **Update Templates** (if user approves)
   - Modify `data/prompts.js` with improvements
   - Maintain backward compatibility
   - Document changes

Arguments: $ARGUMENTS (optional: specific category to optimize)
