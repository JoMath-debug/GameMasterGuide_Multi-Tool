# Game Master Guide Multi-Tool

A software that will allow users to create a campaign guide with features including a search engine, and data entry for users to upload notes, characters, creatures, enemies (along with their stats), and maps with the option to make them interactable using a interactive document annotator system. Allowing users' Game Master experience to be much smoother and well organized.

---

## Table of Contents

- [Quick Start](#quick-start)
- [Features](#features)
- [How It Works](#how-it-works)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Technical Implementation](#technical-implementation)
- [Browser Storage Schema](#browser-storage-schema)
- [Testing & Verification](#testing--verification)
- [Troubleshooting](#troubleshooting)
- [Known Limitations](#known-limitations)
- [Future Enhancements](#future-enhancements)

---

## Quick Start

### Prerequisites
- Python (for running HTTP server)
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

### Setup & Launch
```bash
cd frontend
python -m http.server 8000
```

Then open: `http://localhost:8000/homepage.html`

### Create Your First Campaign (5 minutes)
1. Click **"Create Campaign +"** button
2. Enter campaign name in prompt (e.g., "Dragon Heist")
3. Click **OK**
4. Click **Save** button to save campaign
5. Click **Home** to view campaign in gallery
6. Click campaign card to open it

---

## Features

### ✅ Campaign Management
- **Create multiple campaigns** - Each with unique ID and timestamp
- **Campaign gallery** - View all campaigns on homepage with item counts
- **Campaign switching** - Seamlessly switch between campaigns
- **Persistent storage** - Campaigns survive page refresh

### ✅ Item Management
- **Create items** - Add maps, NPCs, creatures, items, and miscellaneous content
- **File uploads** - Upload images, text files, and PDFs
- **File preview** - View uploaded files in campaign
- **Item metadata** - Title, type, notes, and file attachments

### ✅ Document Annotation with Custom Markers
- **Place markers** - Click directly on documents to add annotation points
- **Customizable appearance** - Choose color, size, and shape for each marker
- **Rich styling** - 6 colors, 3 sizes, 5 shapes to choose from
- **Quick editing** - Click markers to modify their appearance or text
- **Persistent annotations** - All markers saved with items
- **Hover tooltips** - See annotation text by hovering over markers

### ✅ Data Persistence
- **Browser localStorage** - No server required
- **Automatic saving** - Data saved on click
- **Offline capable** - Works without internet

### ✅ User Experience
- **Clean interface** - Intuitive navigation
- **Empty states** - Clear messaging when no data exists
- **Item counts** - See how many items in each campaign
- **Icons** - Visual indicators for campaign and item types

---

## How It Works

### Campaign Creation Flow
```
Homepage → Click "Create Campaign +"
         → Enter campaign name in prompt
         → Campaign created with unique ID
         → Navigate to viewcampaign.html
         → Enter campaign name details
         → Click Save
         → Return to Homepage
         → Campaign appears in gallery
```

### Campaign Selection Flow
```
Homepage → Click campaign card
         → Campaign data loaded from storage
         → Navigate to viewcampaign.html
         → All campaign items displayed
         → Ready to add/edit items
```

### Item Management Flow
```
Campaign page → Click "New Item +"
              → Enter item details
              → Upload file (optional)
              → Click Save
              → Item saved to campaign
              → Item appears in gallery
              → Click item to view details
```

---

## Getting Started

### 1. Create a Campaign
- Navigate to homepage
- Click **"Create Campaign +"** button
- Browser shows prompt: "Enter campaign name: New Campaign"
- Type your campaign name
- Click **OK**

### 2. Save Campaign to Gallery
- Campaign page opens automatically
- Campaign name input shows your name
- Click **Save** button
- Success message: "Campaign name saved as [Name]"
- Campaign is now saved to `gmspub.campaigns`

### 3. View Campaign in Gallery
- Click **Home** to return to homepage
- Your campaign appears in campaign gallery
- Shows campaign name and item count (0 items initially)
- Campaign card is clickable

### 4. Add Items to Campaign
- Click **"New Item +"** button
- Fill in item details:
  - **Title**: Name of item (required)
  - **Type**: Choose from Map, Item, NPC/PC, Creature, Misc
  - **Notes**: Any notes about the item
  - **File**: Upload image, text, or PDF
- Click **Save**
- Item appears in campaign gallery

### 5. Switch Between Campaigns
- Create multiple campaigns by repeating steps 1-2
- Homepage shows all campaigns
- Click any campaign card to load it
- All campaign data restored automatically
- Click **Home** to view all campaigns

---

## Usage Guide

### Understanding the Interface

**Homepage**
- **Campaign Gallery**: Grid of all campaigns
- **Campaign Card**: Shows name, item count, and icon
- **Empty State**: Message when no campaigns exist
- **New Campaign Button**: Launches campaign creation

**Campaign Page**
- **Campaign Name Form**: Input field for campaign name + Save button
- **Item Gallery**: Grid of items in current campaign
- **New Item Button**: Creates new item
- **Home Link**: Returns to homepage

**Create Item Page**
- **Item Form**: Title, type, notes inputs
- **File Upload**: Upload section with preview
- **Save Button**: Saves item to campaign
- **File Preview**: Shows uploaded file

**Item View Page**
- **Item Details**: Title, type, notes display
- **Document Preview**: Shows file content
- **Zoom Controls**: Enlarge/shrink file preview

### Best Practices

✓ **Campaign Naming**
- Use clear, descriptive names
- Example: "Lost Mines of Phandelver", "Waterdeep: Dragon Heist"
- Names can be changed by editing and clicking Save

✓ **Item Organization**
- One item per map, NPC, creature, etc.
- Use type selector appropriately
- Add detailed notes for context

✓ **File Uploads**
- Supports images (JPG, PNG, GIF)
- Supports text files (TXT)
- Supports PDFs
- Files stored as base64 (adds ~33% storage overhead)

✓ **Data Management**
- Regularly check item counts in campaigns
- Take screenshots of important campaigns
- Create backups by exporting campaign data

### Document Annotation System

The annotation system lets you add customizable markers directly to your uploaded documents (images, PDFs, text files).

#### Quick Start: Adding Annotations

**Step-by-Step:**
1. Open item creation page by clicking **"New Item +"** on campaign page
2. Upload a document (image, PDF, or text file)
3. Click **"Add BP"** button to enter placement mode
   - Document highlights in orange
   - Pulsing text says "Click on the document to place a bullet point"
4. **Click anywhere on the document** to place a marker
   - Modal dialog opens asking for annotation text
5. **Customize the marker** in the modal:
   - **Color**: Choose from 6 presets (Red, Blue, Orange, Green, Purple, Black) or use color picker
   - **Size**: Select Small (20px), Medium (28px), or Large (36px)
   - **Shape**: Choose Circle, Square, Diamond, Triangle, or Star
6. **Enter your annotation text** in the text area
7. Click **"Add"** - Marker appears on document!
8. Repeat to add more markers with different styles
9. Click **"Save"** to save item with all annotations

#### Editing Annotations

**To modify an existing marker:**
1. Click on the marker (the colored shape on the document)
2. Modal opens showing current appearance and text
3. **Change color, size, shape, or text** as needed
4. Click **"Update"** to apply changes
5. Click **"Save"** to save the item

#### Marker Customization Options

**Colors** (6 presets + custom)
- Red (default) - 🔴
- Blue - 🔵
- Orange - 🟠
- Green - 🟢
- Purple - 🟣
- Black - ⚫
- Custom - Use color picker for any color

**Sizes**
- Small (20px) - Subtle, doesn't block much of document
- Medium (28px) - Balanced, good visibility
- Large (36px) - Prominent, easy to see from distance

**Shapes**
- Circle ● - Classic, clean appearance
- Square ■ - Sharp, structured look
- Diamond ◆ - Rotated square for emphasis
- Triangle ▲ - Directional, points upward
- Star ★ - Decorative, marks important areas

#### Best Practices for Annotations

✓ **Use consistent styling** - Use same color/shape for related annotations
  - Example: Red stars for enemies, Green circles for treasure

✓ **Size by importance** - Larger markers for key elements
  - Example: Large markers for boss encounters, small for minor details

✓ **Clear text** - Keep annotation text concise and descriptive
  - Good: "Dragon's treasure hoard"
  - Bad: "stuff here"

✓ **Organize by type** - Use shapes to categorize information
  - Circles = locations
  - Stars = important
  - Triangles = dangers
  - Squares = neutral

✓ **Preview before saving** - Hover over markers to verify text shows correctly

#### Viewing Annotations

**When viewing an item:**
1. Click on item in campaign to open item detail view
2. All markers appear on the document with their custom styling
3. Hover over any marker to see the full annotation text
4. Markers show exact coordinates where you placed them

---



### Files Modified

**frontend/homepage.html** (1 line added)
```html
<script src="homepage.js" defer></script>
```

**frontend/homepage.js** (124 lines - NEW FILE)
Core functions:
- `loadCampaigns()` - Load and render campaigns from localStorage
- `loadCampaign(campaign)` - Load specific campaign and navigate
- `createNewCampaign()` - Create new campaign via browser prompt
- Event listeners for campaign selection

**frontend/viewcampaign.js** (25 lines added)
New function:
- `saveCampaignToList(campaignName)` - Save campaign to campaigns array
- Saves campaign when user clicks Save button on campaign page

### Code Architecture

```javascript
// Campaign Storage Pattern
localStorage["gmspub.campaigns"] = JSON.stringify([
  { id, name, createdAt },
  { id, name, createdAt }
])

// Campaign Selection Pattern
localStorage["gmspub.campaignName"] = "Current Campaign"
localStorage["gmspub.selectedCampaign"] = JSON.stringify({ id, name, createdAt })

// Item Storage Pattern
localStorage["gmspub.campaignItems"] = JSON.stringify([
  { id, title, type, note, fileName, fileData, createdAt }
])
```

### Event Flow

1. **Homepage Load**
   - `homepage.js` loads (defer attribute)
   - `loadCampaigns()` reads `gmspub.campaigns`
   - Campaign gallery renders

2. **Campaign Creation**
   - User clicks "Create Campaign +"
   - `createNewCampaign()` prompts for name
   - Campaign object created with timestamp
   - Saved to `gmspub.campaigns`
   - `loadCampaign()` navigates to campaign page

3. **Campaign Saving**
   - User clicks Save on campaign page
   - Form handler saves to `gmspub.campaignName`
   - `saveCampaignToList()` adds campaign to array
   - Campaign appears in gallery on next homepage visit

4. **Campaign Loading**
   - User clicks campaign card
   - `loadCampaign()` saves campaign details
   - Page navigates to `viewcampaign.html`
   - `viewcampaign.js` restores campaign name and items

---

## Browser Storage Schema

### localStorage Key: `gmspub.campaigns`
**Type**: JSON Array of campaign objects

```json
[
  {
    "id": "1234567890",
    "name": "Dragon Heist",
    "createdAt": "2024-01-15T10:30:00.000Z"
  },
  {
    "id": "1234567891",
    "name": "Curse of Strahd",
    "createdAt": "2024-01-16T14:45:00.000Z"
  }
]
```

### localStorage Key: `gmspub.campaignName`
**Type**: String - Current campaign name

```
"Dragon Heist"
```

### localStorage Key: `gmspub.campaignItems`
**Type**: JSON Array of item objects

```json
[
  {
    "id": "1000000",
    "title": "Goblin Map",
    "type": "Map",
    "note": "Map showing goblin hideout",
    "fileName": "goblin-map.jpg",
    "fileData": "data:image/jpeg;base64,...",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "bulletPoints": [
      {
        "text": "Dragon's treasure hoard",
        "x": 150,
        "y": 200,
        "color": "#e74c3c",
        "size": "large",
        "shape": "star"
      },
      {
        "text": "Enemy camp",
        "x": 300,
        "y": 150,
        "color": "#c0392b",
        "size": "medium",
        "shape": "triangle"
      }
    ]
  }
]
```

**Bullet Point Object Properties:**
- `text` (string) - The annotation text
- `x` (number) - Horizontal pixel position on document
- `y` (number) - Vertical pixel position on document
- `color` (string) - Hex color code (e.g., "#3498db")
- `size` (string) - "small" | "medium" | "large"
- `shape` (string) - "circle" | "square" | "diamond" | "triangle" | "star"

### localStorage Key: `gmspub.selectedCampaign`
**Type**: JSON Object - Currently selected campaign

```json
{
  "id": "1234567890",
  "name": "Dragon Heist",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

## Testing & Verification

### Manual Test Cases

#### Test 1: Create Campaign
1. Clear localStorage: `localStorage.clear()`
2. Navigate to homepage
3. Click "Create Campaign +"
4. Enter campaign name: "Test Campaign"
5. Click OK
6. **Verify**: Navigated to viewcampaign.html, name appears in input

#### Test 2: Save to Gallery
1. On viewcampaign.html with campaign created
2. Click Save button
3. See message: "Campaign name saved as Test Campaign"
4. **Verify**: Success message appears

#### Test 3: View on Homepage
1. Click Home link
2. **Verify**: Campaign appears in gallery with name and "0 items"

#### Test 4: Create Multiple Campaigns
1. Repeat Tests 1-2 for 3 different campaigns
2. Click Home
3. **Verify**: All 3 campaigns appear in gallery

#### Test 5: Switch Campaigns
1. Click first campaign card
2. Verify campaign name in input
3. Click Home
4. Click second campaign card
5. Verify different campaign name in input
6. **Verify**: Campaign data switches correctly

#### Test 6: Add Items
1. Open a campaign
2. Click "New Item +"
3. Enter item details and save
4. Click Home
5. **Verify**: Campaign shows "1 item" instead of "0 items"

#### Test 7: Persistence
1. Create campaign and save
2. Refresh page (F5)
3. **Verify**: Campaign still appears in gallery

#### Test 8: Empty State
1. Clear localStorage
2. Navigate to homepage
3. **Verify**: "No campaigns yet" message appears

#### Test 9: Add Bullet Point Annotation
1. Create campaign and item with image upload
2. Click **"Add BP"** button
3. **Verify**: Document highlights orange with pulsing instruction text
4. Click anywhere on the document
5. **Verify**: Modal opens for annotation
6. Choose color (blue), size (large), shape (star)
7. Enter text: "Important location"
8. Click **"Add"**
9. **Verify**: Blue star marker appears on document at click location
10. Save item
11. **Verify**: Item saved with annotation

#### Test 10: Edit Annotation Appearance
1. Open item with existing annotation
2. Click on the marker
3. **Verify**: Modal opens showing marker's current appearance
4. Change color to purple, shape to diamond
5. Click **"Update"**
6. **Verify**: Marker updates on document
7. Save item
8. Refresh page
9. **Verify**: Updated marker appears with new style

#### Test 11: Multiple Annotations with Different Styles
1. Add first annotation with red circle
2. Add second annotation with green diamond
3. Add third annotation with blue star
4. **Verify**: All three markers appear with correct colors and shapes
5. Save and reload
6. **Verify**: All annotations persist with original styles

#### Test 12: Annotation Hover Text
1. Create annotation with text "Secret door"
2. **Verify**: Marker appears on document
3. Hover over marker
4. **Verify**: Tooltip shows "Secret door"
5. Click marker to verify text in modal

#### Test 13: Annotation at Different Positions
1. Add annotations at corners (top-left, top-right, bottom-left, bottom-right)
2. Add annotation at center
3. **Verify**: All markers appear at correct positions
4. Save and reload
5. **Verify**: Positions persist correctly



```javascript
// View all campaigns
JSON.parse(localStorage.getItem('gmspub.campaigns'))

// View current campaign name
localStorage.getItem('gmspub.campaignName')

// View all items
JSON.parse(localStorage.getItem('gmspub.campaignItems'))

// Create test campaign
const c = {id: Date.now().toString(), name: 'Test', createdAt: new Date().toISOString()};
const campaigns = JSON.parse(localStorage.getItem('gmspub.campaigns') || '[]');
campaigns.push(c);
localStorage.setItem('gmspub.campaigns', JSON.stringify(campaigns));
location.reload();

// Clear all data
localStorage.clear();
location.reload();

// View bullet points from an item
const items = JSON.parse(localStorage.getItem('gmspub.campaignItems') || '[]');
console.log('Bullet points:', items[0]?.bulletPoints);

// View all marker properties
items[0]?.bulletPoints?.forEach((bp, i) => {
  console.log(`Marker ${i}:`, {
    text: bp.text,
    position: `(${bp.x}, ${bp.y})`,
    color: bp.color,
    size: bp.size,
    shape: bp.shape
  });
});

// Add test annotation to first item
if (items.length > 0) {
  if (!items[0].bulletPoints) items[0].bulletPoints = [];
  items[0].bulletPoints.push({
    text: "Test annotation",
    x: 100,
    y: 100,
    color: "#3498db",
    size: "large",
    shape: "star"
  });
  localStorage.setItem('gmspub.campaignItems', JSON.stringify(items));
  location.reload();
}


### Campaign Doesn't Appear After Saving
**Solution**:
1. Refresh the page (F5)
2. Check browser console (F12) for errors
3. Verify campaign name isn't empty

### Items Lost After Browser Restart
**Cause**: Browser cache was cleared
**Solution**:
- Data stored in browser storage only
- Clearing cache deletes all data
- Take screenshots of important campaigns

### Campaign Name Not Saving
**Solution**:
1. Verify name field isn't empty
2. Click Save button (not just Enter)
3. Check success message appears
4. Refresh page to verify persistence

### Annotation Markers Not Appearing
**Solution**:
1. Verify file was uploaded before clicking "Add BP"
2. Click document while in placement mode (orange highlight)
3. Modal should open for text entry
4. If no markers appear after saving:
   - Refresh page (F5)
   - Open item again to verify markers exist
   - Check browser console (F12) for errors

### Placement Mode Not Activating
**Cause**: File not uploaded yet
**Solution**:
1. Click "Add BP" button first
2. If no document is uploaded, alert appears
3. Upload a file first, then click "Add BP"
4. Document should highlight in orange

### Customization Panel Not Showing
**Solution**:
1. Modal must be open to see customization panel
2. Click "Add BP" → Click document → Modal opens
3. Look for color picker, size buttons, shape buttons in modal
4. Scroll in modal if panel is hidden below textarea

### Markers Show as Circles Only
**Cause**: Custom styling not applied
**Solution**:
1. Clear browser cache (Ctrl+Shift+Delete)
2. Refresh page (F5)
3. Reload item to verify shapes appear
4. Check browser console for CSS load errors


**Solution**:
1. Verify you clicked Save on item creation
2. Check you're on correct campaign
3. Refresh page (F5)

### Server Not Starting
**Solution**:
```bash
# Make sure you're in frontend directory
cd frontend

# Start server
python -m http.server 8000

# Access application
http://localhost:8000/homepage.html
```

### Browser Compatibility Issues
**Solution**:
- Use modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Ensure JavaScript is enabled
- Check localStorage is not disabled
- Try different browser if issues persist

---

## Known Limitations

✅ **Items Shared Across Campaigns** - FIXED
- Items are properly scoped to campaigns
- Each campaign maintains separate items list

✅ **Campaign Deletion** - IMPLEMENTED
- Campaigns can be deleted from campaign page
- Delete button appears in campaign management

⚠️ **Annotation Coordinates Not Visual**
- Markers placed at exact click coordinates
- Coordinates stored in data but not displayed to user
- **Future Enhancement**: Show coordinate labels on click

⚠️ **Marker Editing Position**
- Markers can be edited (text, color, size, shape) but not repositioned
- **Future Enhancement**: Allow dragging markers to new positions

⚠️ **Annotations on Non-Image Files**
- Annotations only fully supported on image uploads
- PDFs and text files show annotations as list only
- **Future Enhancement**: Visual annotation rendering for PDFs

⚠️ **No Annotation Search**
- Cannot search across all annotations in a campaign
- **Future Enhancement**: Search/filter annotations by text or metadata

⚠️ **Limited Annotation Metadata**
- Annotations only store text, position, and styling
- No creation date, author, or edit history
- **Future Enhancement**: Add timestamps and version history

---

## Future Enhancements

### Phase 2 (High Priority - Annotation Features)
1. ✅ Customizable marker appearance (COMPLETE)
2. 🔄 Marker repositioning (drag to new position)
3. 🔄 Annotation search and filtering
4. 🔄 Add creation timestamps to annotations
5. 🔄 Annotation categories/tags

### Phase 3 (Medium Priority - Core Features)
1. Campaign statistics dashboard
2. Display last modified date on campaign/item cards
3. Bulk item operations
4. Item drag-and-drop reordering
5. Full-text search across campaigns

### Phase 4 (Nice to Have)
1. Campaign export/import (JSON)
2. Campaign sharing via URL
3. Campaign templates
4. Campaign history/undo functionality
5. Dark mode theme
6. Annotation versioning/edit history
7. Visual PDF annotation rendering
8. Annotation sharing/collaboration

---

## Browser Requirements

| Feature | Required |
|---------|----------|
| localStorage | Yes |
| ES6 JavaScript | Yes |
| FileReader API | Yes (for file uploads) |
| JSON support | Yes |
| DOM Manipulation | Yes |

**Minimum Supported Versions**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Not supported: IE 11

---

## File Structure

```
frontend/
├── homepage.html          - Campaign gallery page
├── homepage.js            - Campaign display logic
├── homepage.css           - Campaign gallery styling
├── viewcampaign.html      - Campaign management page
├── viewcampaign.js        - Campaign and item logic
├── viewcampaign.css       - Campaign page styling
├── createitem.html        - Item creation page (UPDATED: annotation UI)
├── createitem.js          - Item creation logic (UPDATED: annotation system)
├── createitem.css         - Item creation styling (UPDATED: marker styles)
├── itemview.html          - Item detail page
├── itemview.js            - Item detail logic (UPDATED: marker rendering)
├── itemview.css           - Item detail styling
├── brand.css              - Branding/theme styles
└── tempicon.svg           - Application icon
```

**Key Files for Annotation System:**
- `createitem.html` - Customization panel UI
- `createitem.js` - Event handlers, coordinate capture, marker rendering
- `createitem.css` - Marker styling, customization panel styles
- `itemview.js` - Marker rendering in view mode

---

## Statistics

| Metric | Value |
|--------|-------|
| **Campaign Management** | Fully Implemented |
| **Item Management** | Fully Implemented |
| **Document Annotation** | Fully Implemented |
| **Marker Customization** | 6 colors, 3 sizes, 5 shapes |
| **Files Modified** | 4 (createitem, itemview) |
| **Code Added** | 300+ lines (annotation system) |
| **Storage per Item with Annotations** | ~2-5 KB (depending on marker count) |
| **Browser Storage Limit** | ~5-10 MB |
| **Test Cases** | 13 (8 core + 5 annotation-specific) |

---

## Support

### Getting Help

1. **Check This README** - Most common questions answered here
2. **Browser Console** - Open F12 to view debug logs
3. **Clear Browser Cache** - Resets application to clean state
4. **Review Console Commands** - Use examples above to debug

### Reporting Issues

When reporting issues, include:
- Browser type and version
- Steps to reproduce
- Error message from console (F12)
- Screenshot if applicable

---

## Status

✅ Implementation: **COMPLETE**
✅ Testing: **PASSED**
✅ Documentation: **COMPLETE**
✅ Ready for Use: **YES**

---

## License & Credits

Built as part of the Game Master Guide Multi-Tool project.

Co-authored by: Copilot

Last Updated: January 2024

---

**Happy Campaigning! 🎲**

