# Backend guide

The backend uses Express 5 and Multer in a TypeScript file.

## Server setup

The server entry point is `server/src/index.ts`. It defines the port, upload directory, and API routes.

```ts
const PORT = process.env.PORT || 3000;
const app = express();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
```

The server uses environment variable `PORT` if it is defined. Otherwise, it uses port 3000.

## CORS

The server allows frontend requests from Vite:

```ts
app.use(cors({ origin: 'http://localhost:5173' }));
```

CORS controls which browser origins may read a server's responses. Vite's proxy also means browser requests can use relative paths and avoid CORS in normal development.

## Accepted extensions

The server defines:

```ts
const ACCEPTED_TYPES = /\.(jpeg|png|gif)$/i;
```

This regular expression accepts filenames ending in `.jpeg`, `.png`, or `.gif`, ignoring letter case.

The list route filters both file names and the optional search text:

```ts
const files = fs.readdirSync(UPLOADS_DIR)
  .filter((file) => ACCEPTED_TYPES.test(file))
  .filter((file) => file.includes(req.query.search as string || ''));
```

The second filter accepts all files when `search` is empty.

## Static uploads

Express static middleware exposes files from disk:

```ts
app.use('/uploads', express.static(UPLOADS_DIR));
```

It maps a URL such as:

```text
/uploads/example.png
```

to a disk path such as:

```text
server/uploads/example.png
```

## Upload storage

Multer's disk storage is configured with two functions:

```ts
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix =
      Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
```

`destination` chooses the storage folder. `filename` creates a new name using:

- The current timestamp
- A random number
- The original file extension

For example, `photo.png` may become `1794285402124-949952786.png`.

The upload route uses `upload.single('file')`:

```ts
app.post('/api/images', upload.single('file'), (req, res) => {});
```

`single` accepts one file. The string `file` must match the form field name in the frontend.

## List route

The list route reads the upload directory, filters it, and creates response objects:

```ts
const images = files.map((file) => ({
  filename: file,
  url: `/uploads/${file}`
}));

res.json(images);
```

The server returns JSON that matches the frontend `ImageDetails` interface.

## Delete route

The delete route receives the filename as a URL parameter:

```ts
app.delete('/api/images/:filename', (req, res) => {});
```

The `:filename` section becomes `req.params.filename`.

The route protects against a path outside the upload folder by combining `UPLOADS_DIR` with `path.basename(...)`:

```ts
const deletePath = path.join(
  UPLOADS_DIR,
  path.basename(req.params.filename as string)
);
```

It deletes the file only if `fs.existsSync(deletePath)` confirms that it exists.

## Error handling

Express middleware at the end logs unexpected server errors and returns status `500`:

```ts
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Server Error');
});
```

This is a placeholder. A production application should return structured errors and avoid exposing internal information.
