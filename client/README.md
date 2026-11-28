# React client

This folder contains the React and TypeScript frontend.

## Run

From this folder:

```powershell
npm install
npm start
```

The client runs at `http://localhost:5173`.

## Build and lint

```powershell
npm run build
npm run lint
```

The Vite configuration forwards `/api` and `/uploads` requests to the Express server at `http://localhost:3000`.

For a complete explanation of components, state, API calls, and the development workflow, see:

- [Project overview](../README.md)
- [Architecture](../docs/architecture.md)
- [Frontend guide](../docs/frontend.md)
- [API guide](../docs/api.md)
