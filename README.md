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

## Testing

The project uses [Vitest](https://vitest.dev/) for testing. Test files are located alongside their source files with the `.test.js` extension.

### Running Tests

```bash
# Run tests once
npm test
# Run tests in watch mode
npm run test:watch
# Run tests with coverage report
npm run test:coverage
```
### Test Structure

- **Model Tests** - Test state management logic (`src/models/AppModel.test.js`)
- **Router Tests** - Test URL routing and navigation (`src/router.test.js`)
- **View Tests** - Test component rendering and interactions in corresponding folders