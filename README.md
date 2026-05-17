# 🎯 RetroFlow AI

A modern, interactive React application for collaborative Rose–Thorn–Bud retrospective boards with integrated action item tracking.

## Features

- 📤 **Upload JSON Files** - Import retrospective data from JSON files
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS
- ✏️ **Inline Editing** - Click any card to edit text directly
- 🗑️ **Easy Deletion** - Remove cards with a single click
- 🔄 **Drag & Drop** - Reorder and move cards between columns
- ✅ **Action Items** - Convert Thorn/Bud cards into trackable action items
- 📊 **Smart Export** - Export board data and action items as formatted reports
- 💾 **Export Data** - Download your board as JSON or text reports
- 📱 **Responsive** - Works on desktop, tablet, and mobile

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- @dnd-kit (Drag and Drop)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Usage

### 1. Upload a JSON File

Click the "Upload JSON" button and select a JSON file with the following structure:

```json
{
  "rose": [
    {
      "id": 1,
      "text": "Deployment automation improved"
    }
  ],
  "thorn": [
    {
      "id": 2,
      "text": "MQ retry failures during peak traffic"
    }
  ],
  "bud": [
    {
      "id": 3,
      "text": "Investigate AI log monitoring"
    }
  ]
}
```

A sample file (`sample-retro.json`) is included in the project root. Action items can be created by converting Thorn/Bud cards using the "Convert to Action" button.

### 2. Add Cards

Click the "+ Add Rose", "+ Add Thorn", or "+ Add Bud" buttons at the bottom of each column to create new cards.

### 3. Edit Cards

Click on any card text to edit it inline. Press Enter to save or Escape to cancel.

### 4. Delete Cards

Hover over a card to reveal the delete button (trash icon) in the top-right corner.

### 5. Drag and Drop

Click and drag cards to:

- Reorder within the same column
- Move between different columns (Rose ↔ Thorn ↔ Bud)

### 6. Convert to Action Items

Click the "Convert to Action" button on Thorn or Bud cards to create trackable action items. Each card can only be converted once to prevent duplicates.

### 7. Manage Action Items

- **Edit**: Click on action item text to edit inline
- **Complete**: Check the checkbox to mark as complete (adds strikethrough)
- **Delete**: Hover and click the trash icon to remove
- **Note**: Completed items are excluded from exported reports

### 8. Export Data

Use the export dropdown to download formatted text reports (.txt):

- **Export All** - Complete retrospective report with board data and action items
- **Export Board Only** - Just the Rose/Thorn/Bud cards
- **Export Actions Only** - Just the pending action items

All exports are formatted as human-readable text reports with clear sections and formatting.

## Component Structure

```
src/
├── App.jsx                 # Main application component
├── components/
│   ├── UploadPanel.jsx     # File upload and export controls
│   ├── RetroBoard.jsx      # Board container with drag-and-drop
│   ├── RetroColumn.jsx     # Individual column (Rose/Thorn/Bud)
│   ├── RetroCard.jsx       # Individual card with edit/delete
│   └── ActionItems.jsx     # Action items tracker with completion
├── index.css               # Tailwind CSS imports
└── main.jsx                # Application entry point
```

## JSON Structure

The application expects JSON files with the following structure:

### Board Data

- **rose** 🌹 - Positive outcomes, successes, what went well
- **thorn** 🌵 - Challenges, issues, what didn't go well
- **bud** 🌱 - Opportunities, ideas, potential improvements

Each item in the arrays should have:

- `id` (number) - Unique identifier
- `text` (string) - Card content

## Export Report Format

Text exports generate formatted reports with the following sections:

```
═══════════════════════════════════════════════════════════════
                    RETROSPECTIVE REPORT
═══════════════════════════════════════════════════════════════
Date: [Current Date]
───────────────────────────────────────────────────────────────

🌹 ROSE - What Went Well
═══════════════════════════════════════════════════════════════
1. [Rose item text]
...

🌵 THORN - Challenges & Issues
═══════════════════════════════════════════════════════════════
1. [Thorn item text]
...

🌱 BUD - Ideas & Opportunities
═══════════════════════════════════════════════════════════════
1. [Bud item text]
...

✅ ACTION ITEMS
═══════════════════════════════════════════════════════════════
1. [Action item text]
...

Note: Only pending (non-completed) action items are included in reports.
Completed items are excluded to keep reports focused on active tasks.
```

## License

BOBUILDER

## Author

Built with ❤️ for collaborative retrospectives
