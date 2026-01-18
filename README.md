# AUBO Inventory System

A modern, web-based inventory management system for AUBO Robotics.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   The app will be available at `http://localhost:5173` (or the port shown in the terminal)

## Features

- 📊 Dashboard with inventory statistics
- 🔍 Advanced search (name, part number, location, compatibility)
- 📦 Full inventory catalog with filtering and sorting
- ⚠️ Low stock and out-of-stock alerts
- 📝 Transaction history tracking
- ⌨️ Keyboard shortcuts (ESC to close modals, Ctrl/Cmd+Enter to submit)
- ♿ Fully accessible with ARIA labels

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)

## Project Structure

```
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind CSS styles
├── index.html           # HTML template
├── package.json         # Dependencies
└── vite.config.js       # Vite configuration
```
