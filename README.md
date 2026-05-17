# 🎯 RetroFlow AI

A modern, interactive React application for collaborative Rose–Thorn–Bud retrospective boards.

## Features

- 📤 **Upload JSON Files** - Import retrospective data from JSON files
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS
- ✏️ **Inline Editing** - Click any card to edit text directly
- 🗑️ **Easy Deletion** - Remove cards with a single click
- 🔄 **Drag & Drop** - Reorder and move cards between columns
- 💾 **Export Data** - Download your board as JSON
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

A sample file (`sample-retro.json`) is included in the project root.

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

### 6. Export Data

Click the "Export JSON" button to download your current board state as a JSON file.

## Component Structure

```
src/
├── App.jsx                 # Main application component
├── components/
│   ├── UploadPanel.jsx     # File upload and export controls
│   ├── RetroBoard.jsx      # Board container with drag-and-drop
│   ├── RetroColumn.jsx     # Individual column (Rose/Thorn/Bud)
│   └── RetroCard.jsx       # Individual card with edit/delete
├── index.css               # Tailwind CSS imports
└── main.jsx                # Application entry point
```

## JSON Structure

The application expects JSON files with three arrays:

- **rose** 🌹 - Positive outcomes, successes, what went well
- **thorn** 🌵 - Challenges, issues, what didn't go well
- **bud** 🌱 - Opportunities, ideas, potential improvements

Each item in the arrays should have:
- `id` (number) - Unique identifier
- `text` (string) - Card content

## License

MIT

## Author

Built with ❤️ for collaborative retrospectives
