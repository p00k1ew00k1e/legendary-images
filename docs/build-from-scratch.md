# Build this project step by step

This guide explains a clean way to build an image manager for the first time.

## 1. Create the project folders

Create three areas:

- A root package to start both applications
- A React client
- An Express server

```powershell
mkdir legendary-images
cd legendary-images
mkdir client server
```

## 2. Create the React client

From the repository root:

```powershell
npm create vite@latest client -- --template react-ts
cd client
npm install
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
```

Create these source files:

```text
client/src/
├── API/apiActions.ts
├── components/
│   ├── ImageUpload/ImageUpload.tsx
│   ├── ImageSearch/ImageSearch.tsx
│   └── imageDisplay/ImageDisplay.tsx
├── types/ImageDetails.ts
├── App.tsx
└── main.tsx
```

## 3. Create the image data type

Create `client/src/types/ImageDetails.ts`:

```ts
export interface ImageDetails {
  filename: string;
  url: string;
}
```

This describes the JSON objects returned by the server.

## 4. Create the API helpers

Create `client/src/API/apiActions.ts`.

Start with the list helper:

```ts
export async function fetchImageList(
  imageName = ''
): Promise<ImageDetails[]> {
  const response = await fetch(
    '/api/images?search=' + encodeURIComponent(imageName)
  );

  if (!response.ok) {
    throw new Error('Failed to fetch images');
  }

  return response.json();
}
```

Add upload and delete helpers next:

```ts
export async function upLoadImage(file: File): Promise<void> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('/api/images', {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error('Failed to upload image');
  }
}

export async function deleteSingleImage(
  filename: string
): Promise<void> {
  const response = await fetch(
    `/api/images/${encodeURIComponent(filename)}`,
    { method: 'DELETE' }
  );

  if (!response.ok) {
    throw new Error('Failed to delete image');
  }
}
```

## 5. Create the search component

The search component should:

1. Keep `searchInput` in local state.
2. Render a controlled `TextField`.
3. Send search text to `App` through `searchCallback`.

The important event is:

```tsx
onChange={(event) => setSearchInput(event.target.value)}
```

## 6. Create the upload component

The upload component should:

1. Keep a hidden native file input.
2. Open it from a visible button.
3. Read `event.target.files?.[0]`.
4. Call `upLoadImage`.
5. Notify `App` after a successful upload.

Use a refresh counter to start the fetch again.

## 7. Create the display component

The display component receives `images` and `imageCallback`.

For each image:

1. Render the `url` in an `<img>`.
2. Use the `filename` as the React key.
3. Add a delete button.
4. Call `deleteSingleImage`.
5. Notify `App` after deletion.

## 8. Coordinate everything in App

`App` should hold:

- `images`
- `search`
- `imgsUpdate`

It should run `fetchImageList(search)` whenever `search` or `imgsUpdate` changes.

Pass `setSearch` and `setImgsUpdate` to child components:

```tsx
<ImageSearch searchCallback={setSearch} />
<ImageUpload imageCallback={setImgsUpdate} />
<ImageDisplay
  imageCallback={setImgsUpdate}
  images={images}
/>
```

## 9. Configure the Vite proxy

Create or update `client/vite.config.ts`:

```ts
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
      '/uploads': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
});
```

## 10. Create the Express server

From the root:

```powershell
cd server
npm init -y
npm install express cors multer
npm install -D typescript tsx @types/express @types/cors @types/multer @types/node
mkdir src uploads
```

Set the package type to module in `server/package.json`, then create `server/src/index.ts`.

Add routes for:

- `GET /api/images`
- `POST /api/images`
- `DELETE /api/images/:filename`
- `GET /uploads/:filename`

Use Multer to store uploaded files and `fs` to list and delete them.

## 11. Start both processes

Install `concurrently` at the root:

```powershell
npm install -D concurrently
```

Add scripts similar to:

```json
{
  "scripts": {
    "start": "concurrently \"npm run start:server\" \"npm run start:client\"",
    "start:client": "cd client && npm start",
    "start:server": "cd server && npm start"
  }
}
```

Run:

```powershell
npm start
```

## Extension ideas

Suggested progression:

1. Add success and error messages.
2. Add a loading indicator.
3. Reject files with unsupported MIME types.
4. Enforce a file-size limit.
5. Convert the search to case-insensitive matching.
6. Prevent duplicate uploads.
7. Add multiple-file upload.
8. Add drag-and-drop upload.
9. Add pagination or infinite scrolling.
10. Add automated component tests.
11. Store metadata in a database.
12. Move uploaded files to object storage.
