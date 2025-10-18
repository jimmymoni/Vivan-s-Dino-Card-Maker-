# Vivan's Dino Card Generator v2.0 - Testing Checklist

## Setup Instructions

1. Open `index-v2.html` in a modern web browser (Chrome, Firefox, Edge)
2. Open browser DevTools (F12) to check for console errors
3. Have your Google Gemini API key ready from https://aistudio.google.com/app/apikey

## Test Checklist

### Initial Load ✓
- [ ] Application loads without console errors
- [ ] All components render (sidebar, tabs, header)
- [ ] "Welcome to Dino Card Generator v2.0!" toast appears
- [ ] Stats show: Total Dinosaurs: 40, Generated: 0, Completion: 0%
- [ ] Front Designer tab is active by default
- [ ] Export Deck button is disabled (no cards generated yet)

### API Settings ✓
- [ ] Can enter API key in password field
- [ ] API key is saved to localStorage on change
- [ ] "Test Connection" button is clickable
- [ ] Test shows success/error message appropriately
- [ ] API key persists after page refresh

### Style Reference Panel ✓
- [ ] Upload zone displays properly
- [ ] Drag & drop upload zone is interactive
- [ ] Can click to select image file
- [ ] After upload:
  - [ ] Image preview appears
  - [ ] 6 extracted colors display
  - [ ] Style weight slider shows (default 100%)
  - [ ] Lock button appears
- [ ] Can adjust style weight slider (0-100%)
- [ ] Lock button works (locks/unlocks reference)
- [ ] Can remove reference image

### Tab Navigation ✓
- [ ] Two tabs visible: "Front Designer" and "Dino Generator"
- [ ] Can switch between tabs
- [ ] Active tab has visual indicator
- [ ] Tab content changes appropriately

### Front Designer Tab ✓

#### Photo Upload
- [ ] Can upload Vivan's photo
- [ ] Photo preview shows
- [ ] Photo is stored properly

#### Input Fields
- [ ] Player Name input works
- [ ] Deck Title input works
- [ ] Both have default placeholders

#### Template Variations
- [ ] "Generate 5 Variations" button is clickable
- [ ] Requires API key (shows error if missing)
- [ ] Loading state shows during generation
- [ ] 5 variation cards appear after generation
- [ ] Each variation has a "Select" button
- [ ] Can click to select a variation
- [ ] Selected variation has visual indicator

#### Lock Design
- [ ] "Lock This Design" button appears after selection
- [ ] Button is disabled if no variation selected
- [ ] Clicking lock:
  - [ ] Shows success toast
  - [ ] Switches to Dino Generator tab
  - [ ] Locks the front design (can't regenerate)

#### Unlock Design
- [ ] After locking, "Unlock & Redesign" button appears
- [ ] Clicking unlock allows regeneration

### Dino Generator Tab ✓

#### Before Front Design Locked
- [ ] Shows warning message: "Please lock your front design first"
- [ ] Controls are disabled

#### After Front Design Locked
- [ ] Warning message disappears
- [ ] All controls become enabled

#### Dinosaur List
- [ ] Shows all 40 dinosaurs by default
- [ ] Each dinosaur card shows:
  - [ ] Name
  - [ ] Category badge with color
  - [ ] Stats (size, weight, speed)
  - [ ] Battle value
  - [ ] Checkbox for selection
  - [ ] Generate button (single card)

#### Filtering
- [ ] Category filter dropdown works
- [ ] Options: All, Carnivore, Herbivore, Pterosaur, Marine
- [ ] List updates when filter changes
- [ ] Count updates properly

#### Sorting
- [ ] Sort by dropdown works
- [ ] Options: Name, Power (Battle Value), Category
- [ ] Sort order toggle button works (asc/desc)
- [ ] List re-orders appropriately

#### Search
- [ ] Search input filters by name
- [ ] Updates list in real-time
- [ ] Case-insensitive search

#### Selection
- [ ] "Select All" checkbox works
- [ ] Individual checkboxes work
- [ ] Selected count displays correctly
- [ ] "Clear Selection" button works

#### Single Card Generation
- [ ] "Generate" button on individual card works
- [ ] Shows loading state
- [ ] Generates dinosaur back card
- [ ] Card appears in Generated Cards section
- [ ] Shows success toast

#### Batch Generation
- [ ] "Generate Selected" button is disabled when nothing selected
- [ ] Button enables when cards are selected
- [ ] Clicking starts batch generation:
  - [ ] Progress bar appears
  - [ ] Progress percentage updates
  - [ ] Current dinosaur name shows
  - [ ] Can process multiple cards
  - [ ] Shows completion toast

#### Generated Cards Gallery
- [ ] Generated cards appear in gallery
- [ ] Each card shows:
  - [ ] Dinosaur name
  - [ ] Category
  - [ ] Generated image
  - [ ] Preview button
  - [ ] Download button
  - [ ] Regenerate button
- [ ] Preview button opens preview modal
- [ ] Download button downloads card image
- [ ] Regenerate button works

### Modals ✓

#### Settings Modal
- [ ] Opens when clicking Settings button
- [ ] Shows generation settings checkboxes
- [ ] Shows quality dropdown
- [ ] Shows About section with links
- [ ] Close button works
- [ ] Clicking outside modal closes it
- [ ] Save & Close button works

#### Export Modal
- [ ] Opens when clicking Export Deck button
- [ ] Shows 3 export format options:
  - [ ] PDF (Print Ready)
  - [ ] ZIP Archive
  - [ ] Style Profile
- [ ] Export settings checkboxes work
- [ ] Cancel button closes modal
- [ ] Export Now button triggers export
- [ ] Appropriate export functionality works

#### Card Preview Modal
- [ ] Opens when clicking Preview on generated card
- [ ] Shows card title
- [ ] Shows card preview
- [ ] Flip Card button works (if implemented)
- [ ] Download button works
- [ ] Close button works

### UI/UX ✓
- [ ] No layout breaks or overlaps
- [ ] All text is readable
- [ ] Colors match theme
- [ ] Buttons have hover effects
- [ ] Loading states are clear
- [ ] Success/error messages are clear
- [ ] Scrolling works properly in long lists

### Responsive Design ✓
- [ ] Works at 1920px width
- [ ] Works at 1366px width
- [ ] Works at 768px width (tablet)
- [ ] Sidebar stacks on small screens
- [ ] Modals are centered properly

### Data Persistence ✓
- [ ] API key persists after refresh
- [ ] Generated cards persist (if localStorage used)
- [ ] Front design state persists
- [ ] Style reference persists

### Error Handling ✓
- [ ] Missing API key shows appropriate message
- [ ] Failed generation shows error toast
- [ ] Invalid image upload shows error
- [ ] Network errors handled gracefully

## Known Issues

Document any bugs found during testing here:

1.
2.
3.

## Browser Compatibility

Test in multiple browsers:

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Safari (if available)

## Performance

- [ ] Initial load time is acceptable
- [ ] No memory leaks during extended use
- [ ] Image generation completes in reasonable time
- [ ] Batch generation doesn't freeze UI

## Notes

Add any additional observations or suggestions here:

---

**Test Date:** _______________
**Tester:** _______________
**Browser:** _______________
**Version:** v2.0
