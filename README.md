# Single Page Application with State Management

A Backbone.js SPA with URL-driven navigation. Features a left-side menu, horizontal tabs, and collapsible content sections. All navigation actions are saved in browser history and the URL fully reflects application state.

## Setup

```bash
npm install
npm start
```

The application opens at `http://localhost:8080`

## Architecture

- **AppModel** - Central state management (`src/models/AppModel.js`)
- **AppRouter** - URL routing and history synchronization (`src/router.js`)
- **Views** - Modular components (MenuView, TabsView, ContentView)
