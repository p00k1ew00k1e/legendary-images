# Legendary Images

Legendary Images is a small full-stack image manager. It lets a user:

- Upload an image
- View uploaded images
- Search images by filename
- Delete an image

The frontend is a React and TypeScript application. The backend is a Node.js and Express API that stores uploaded files in a local `uploads` folder.

## How the app works

```text
Browser
  |
  | Vite development proxy
  v
React app -------------------- Express API
                                   |
                                   | reads and writes files
                                   v
                              uploads folder
```

The browser sends API requests to relative paths such as `/api/images`. During development, Vite forwards `/api` and `/uploads` requests to Express on port 3000.

## Requirements

- Node.js 20 or newer
- npm
- A terminal

Node.js 20 is sufficient to install and run the project. Node.js 22 or newer is recommended because the server entry point is written as TypeScript and the server script currently starts it directly.

## Install and run

From the repository root:

```powershell
npm install
npm start
```

`npm install` installs the root package and also installs the client and server dependencies. `npm start` launches both applications:

- React and Vite: `http://localhost:5173`
- Express: `http://localhost:3000`

Open `http://localhost:5173` in a browser.

To stop both programs, press `Ctrl+C` in the terminal.

## Run the parts separately

Use two terminals.

Terminal 1, from the repository root:

```powershell
npm run start:server
```

Terminal 2:

```powershell
npm run start:client
```

## Project structure

```text
legendary-images/
├── client/
│   ├── src/
│   │   ├── API/apiActions.ts
│   │   ├── components/
│   │   ├── types/ImageDetails.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── vite.config.ts
├── server/
│   ├── src/index.ts
│   └── uploads/
├── package.json
└── README.md
```

Important files:

| File | Purpose |
|---|---|
| `client/src/main.tsx` | Starts React and renders `App`. |
| `client/src/App.tsx` | Coordinates search, upload, list, and refresh state. |
| `client/src/API/apiActions.ts` | Contains browser calls to the Express API. |
| `client/src/components/ImageUpload/ImageUpload.tsx` | Selects and uploads a file. |
| `client/src/components/ImageSearch/ImageSearch.tsx` | Collects the filename search text. |
| `client/src/components/imageDisplay/ImageDisplay.tsx` | Displays and deletes image cards. |
| `server/src/index.ts` | Defines the Express API and file storage behavior. |
| `client/vite.config.ts` | Routes browser requests to the backend during development. |

## User flow

### Upload

1. The user selects **Upload**.
2. The browser opens a file picker.
3. `ImageUpload` sends the chosen file as `multipart/form-data`.
4. Multer saves the file in `server/uploads`.
5. `App` reloads the image list.

### Search

1. The user types in the search field.
2. `ImageSearch` sends the text to `App`.
3. `App` calls `GET /api/images?search=...`.
4. Express filters filenames and returns matching images.

### Delete

1. The user selects the delete button on an image.
2. `ImageDisplay` sends a DELETE request containing the filename.
3. Express removes the matching file.
4. `App` reloads the image list.

## API summary

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/images` | List images, optionally filtered with `?search=TEXT` |
| `POST` | `/api/images` | Upload one file under the `file` form field |
| `DELETE` | `/api/images/:filename` | Delete one uploaded file |
| `GET` | `/uploads/:filename` | Display an uploaded file |

For request and response details, see [API documentation](docs/api.md).

## Build, lint, and verify

Build the React application:

```powershell
cd client
npm run build
```

Lint the React source:

```powershell
npm run lint
```

Build the server:

```powershell
cd server
npm run build
```

The server has no test suite yet. The root `npm test` command is a placeholder.

## Learning guides

- [Architecture](docs/architecture.md): understand request flow and state
- [Build the project step by step](docs/build-from-scratch.md): recreate the application from an empty project
- [Frontend guide](docs/frontend.md): React, TypeScript, components, and Material UI
- [Backend guide](docs/backend.md): Express, Multer, file paths, and static files
- [API guide](docs/api.md): endpoints, requests, responses, and errors

## Current limitations

This project is intended as a learning example, not a production image service. In particular:

- Upload validation is limited.
- The server does not enforce a file-size limit.
- Duplicate filenames are prevented by timestamp prefixes, but original extensions are still trusted.
- Searches are case-sensitive and happen on every input change.
- There is no loading, success, or error interface.
- Uploads are stored on the local server filesystem.
- There are no automated tests.
- Multer destinations are relative to the server working directory.
- The server has only simple placeholder error handling.

For a beginner-friendly list of improvements to attempt, see [build extensions](docs/build-from-scratch.md#extension-ideas).
