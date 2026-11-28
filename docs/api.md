# API guide

The Express server provides the JSON and file endpoints used by the React application.

Base URLs:

- API: `http://localhost:3000/api`
- Uploaded files: `http://localhost:3000/uploads`

During normal frontend development, use relative paths such as `/api/images` and `/uploads/example.png`. Vite forwards these paths to port 3000.

## Image record

An image record is a JSON object with two fields:

```json
{
  "filename": "1794285402124-949952786.jpg",
  "url": "/uploads/1794285402124-949952786.jpg"
}
```

The filename is the name stored on disk. The URL is used directly by an `<img>` element.

## List or search images

```http
GET /api/images
```

Returns all accepted image files:

```json
[
  {
    "filename": "1794285402124-949952786.jpg",
    "url": "/uploads/1794285402124-949952786.jpg"
  }
]
```

Search with the `search` query parameter:

```http
GET /api/images?search=949952
```

The server uses JavaScript `String.includes`, so this is a partial, case-sensitive filename match.

In the frontend helper:

```ts
const response = await fetch(
  '/api/images?search=' + encodeURIComponent(imageName)
);
```

`encodeURIComponent` converts spaces and special characters into URL-safe text.

## Upload an image

```http
POST /api/images
Content-Type: multipart/form-data
```

The file must be sent in a form field named `file`.

The browser helper creates that form data:

```ts
const formData = new FormData();
formData.append('file', file);

await fetch('/api/images', {
  method: 'POST',
  body: formData
});
```

Do not set the `Content-Type` header manually. The browser adds the required boundary parameter.

Successful response:

```json
"File uploaded successfully! Filename: 1794285402124-949952786.jpg"
```

If no file is present, the server responds with status `400`.

## Delete an image

```http
DELETE /api/images/:filename
```

Example:

```http
DELETE /api/images/1794285402124-949952786.jpg
```

The frontend encodes the filename before placing it in the URL:

```ts
fetch(`/api/images/${encodeURIComponent(filename)}`, {
  method: 'DELETE'
});
```

Successful response:

```json
"File deleted"
```

Unknown filenames return status `404`.

## Open an uploaded file

```http
GET /uploads/:filename
```

The server exposes `server/uploads` through Express static middleware:

```ts
app.use('/uploads', express.static(UPLOADS_DIR));
```

This means a URL such as `/uploads/photo.jpg` reads `server/uploads/photo.jpg`.

## Status handling

The frontend helper checks `response.ok`:

- `2xx`: the request succeeded
- `4xx`: the request or resource was invalid
- `5xx`: the server failed

On failure, the helper throws an `Error`. Components currently log that error to the browser console.

## Security considerations

Before production use, add:

- MIME type validation with the uploaded file's content
- File-size limits
- Filename and path checks
- Unique or externally generated storage names
- Authentication
- Persistent database metadata
- Cloud or object storage instead of a local folder
