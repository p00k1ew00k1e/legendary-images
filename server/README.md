# Express server

This folder contains the Express API and local image upload storage.

## Run

From this folder:

```powershell
npm install
npm start
```

The server runs at `http://localhost:3000`.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/images` | List or search images |
| `POST` | `/api/images` | Upload one image |
| `DELETE` | `/api/images/:filename` | Delete one image |
| `GET` | `/uploads/:filename` | Open an uploaded image |

For details, see:

- [Project overview](../README.md)
- [Backend guide](../docs/backend.md)
- [API guide](../docs/api.md)
- [Architecture](../docs/architecture.md)
