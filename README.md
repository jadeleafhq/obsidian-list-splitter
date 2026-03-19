# List Splitter

A small Obsidian utility plugin for splitting and merging lists in Canvas. cards.

## Commands

### Split list into cards — `Ctrl/Cmd+U`

Select a Canvas text card containing a bulleted or numbered list, then press `Ctrl+U` (Windows/Linux) or `Cmd+U` (Mac). Each list item becomes its own card, stacked vertically starting at the original card's position.

Supported list formats:
- Unordered: `- item`, `* item`, `• item`
- Ordered: `1. item`, `1) item`

List markers are stripped — cards contain plain text only.

### Merge cards into list — `Ctrl/Cmd+M`

Select 2 or more Canvas text cards, then press `Ctrl+M` / `Cmd+M`. The cards are combined into a single bulleted list card placed at the top-left card's position. Cards are ordered top-to-bottom, then left-to-right. The merged card height matches the combined height of the source cards.

## Installation

Copy `main.js` and `manifest.json` to your vault:

```
<vault>/.obsidian/plugins/list-splitter/
```

Then enable the plugin in **Settings → Community plugins**.

## Development

```bash
npm install
npm run dev     # watch mode
npm run build   # production build
```

