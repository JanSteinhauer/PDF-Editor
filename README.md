# PDF Editor

A modern, high-performance browser-based PDF editor that allows you to rearrange, merge, and modify PDF files entirely client-side.

## Features

- **📄 Document Management**: Open standard PDFs and import pages from other PDF files to merge them.
- **🎨 Visual Page Management**: 
  - **Drag & Drop Reordering**: Intuitively rearrange pages using the thumbnail sidebar.
  - **Selection**: Single-click or Multi-select (Ctrl/Cmd+Click) pages for batch operations.
  - **Rotation**: Rotate selected pages by 90-degree increments.
  - **Deletion**: Remove unwanted pages.
- **💾 Export Options**:
  - **Export PDF**: Save your changes as a new, valid PDF file.
  - **Export as Images**: Convert selected pages to high-quality JPEG images (downloaded as a ZIP).
- **⚡ Performance**: Built with a Web Worker architecture to handle large files without freezing the user interface.
- **🔒 Privacy Focused**: All processing happens locally in your browser. Your files are **never** uploaded to any server.

## Technology Stack

- **Core**: Vanilla JavaScript (ES Modules), CSS3 (Variables, Flexbox/Grid).
- **PDF Processing**: 
  - [`pdf-lib`](https://pdf-lib.js.org/) for document modification (merge, split, rotate).
  - [`pdf.js`](https://mozilla.github.io/pdf.js/) for high-fidelity rendering.
- **Build Tool**: Vite.
- **Architecture**: State-driven UI with a centralized Store and Web Worker offloading.

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm

### Installation

1. Clone the repository (or extract files).
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the development server:
```bash
npm run dev
```
Open your browser to `http://localhost:5173/`.

### Building for Production

To create a production-ready build:
```bash
npm run build
```

## Structure

- **`src/ui`**: UI Components (Viewer, Thumbnails, Toolbar).
- **`src/state`**: State management (Store, History/Undo-Redo).
- **`src/pdf`**: Wrappers for the PDF engines.
- **`src/workers`**: Web Worker for background processing.

## License

Created by **Jan Steinhauer**.
  