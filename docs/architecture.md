# Application architecture

This page explains how the pieces of Legendary Images communicate.

## System overview

The application has two processes:

1. A React application that runs in the browser.
2. An Express server that handles data and files.

The browser does not write files directly. It sends HTTP requests to the server, and the server writes files into `server/uploads`.

```text
Browser
  ├── React state and components
  ├── API helper functions
  └── HTTP requests
          |
          v
Express server
  ├── GET /api/images
  ├── POST /api/images
  ├── DELETE /api/images/:filename
  └── GET /uploads/:filename
          |
          v
server/uploads
```

## Development request routing

The browser runs at `http://localhost:5173`. The server runs at `http://localhost:3000`.

The Vite configuration in `client/vite.config.ts` sends these browser paths to Express:

- `/api/*` goes to `http://localhost:3000`
- `/uploads/*` goes to `http://localhost:3000`

This lets frontend code use paths such as `/api/images` instead of repeating the server host.

## Frontend state

`App` owns the two pieces of state that affect the main view:

```tsx
const [images, setImages] = useState<ImageDetails[]>([]);
const [search, setSearch] = useState('');
const [imgsUpdate, setImgsUpdate] = useState(0);
```

| State | Meaning |
|---|---|
| `images` | The image records currently shown on the page |
| `search` | The filename text entered by the user |
| `imgsUpdate` | A change counter that causes the image list to reload |

An effect loads the list whenever `search` or `imgsUpdate` changes:

```tsx
useEffect(() => {
  async function loadImages() {
    const imageList = await fetchImageList(search);
    setImages(imageList);
  }

  loadImages();
}, [search, imgsUpdate]);
```

The counter may look unusual, but it is a simple refresh signal. Upload and delete components call `setImgsUpdate`, so React runs the effect again and fetches the latest list.

## Component responsibilities

### App

`App` coordinates children and shared state. It does not render low-level controls directly.

### ImageSearch

`ImageSearch` owns the text field value. It informs `App` whenever that value changes.

### ImageUpload

`ImageUpload` shows a hidden file input. When the user chooses a file:

1. It calls `upLoadImage`.
2. It increments its reload counter.
3. The counter is passed to `App`.
4. `App` reloads the image list.

### ImageDisplay

`ImageDisplay` receives the image array from `App`. It maps over it to create image cards and delete buttons.

When a delete succeeds, it increments a reload counter that also reaches `App`.

## Callback pattern

The parent passes a callback to each child:

```tsx
<ImageSearch searchCallback={setSearch} />
<ImageUpload imageCallback={setImgsUpdate} />
<ImageDisplay imageCallback={setImgsUpdate} images={images} />
```

This is one-way data flow:

```text
Child event
  -> child calls callback
  -> parent updates state
  -> React renders parent and children again
```

Callbacks make the parent the source of truth.

## Image data shape

The frontend uses this shape:

```ts
export interface ImageDetails {
  filename: string;
  url: string;
}
```

Express creates this shape in the `GET /api/images` route and sends it as JSON.

## API layer

Components do not write raw `fetch` calls. They call functions in `client/src/API/apiActions.ts`:

- `fetchImageList`
- `upLoadImage`
- `deleteSingleImage`

This separates HTTP details from component behavior and keeps components easier to read.
