# Frontend guide

The frontend is built with React, TypeScript, Vite, and Material UI.

## Entry point

`client/src/main.tsx` creates a React root and renders `App`.

```tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

The `!` tells TypeScript that the `root` element exists in `client/index.html`. `StrictMode` enables extra development checks.

## App state

`App` has three state values:

```tsx
const [images, setImages] = useState<ImageDetails[]>([]);
const [search, setSearch] = useState('');
const [imgsUpdate, setImgsUpdate] = useState(0);
```

- `images` stores the server response.
- `search` stores the filter text.
- `imgsUpdate` acts as a refresh counter.

The effect depends on both `search` and `imgsUpdate`:

```tsx
useEffect(() => {
  loadImages();
}, [search, imgsUpdate]);
```

When either dependency changes, React calls the effect again.

## Search

The controlled text field uses the search component's local state:

```tsx
const [searchInput, setSearchInput] = useState('');
```

`value` comes from state, and `onChange` updates state. The effect sends that state to `App`:

```tsx
useEffect(() => {
  props.searchCallback(searchInput);
}, [searchInput, props.searchCallback]);
```

This makes a controlled form field:

- The browser displays the state value.
- A change updates state.
- React renders the field again.

## Upload

The upload component contains a hidden native file input:

```tsx
<input hidden ref={fileUploadRef} type="file" onChange={fileSelectionChanged} />
```

The visible Material UI button calls:

```tsx
fileUploadRef.current?.click();
```

The optional chaining syntax means the code only calls `click()` if the input exists.

When a file is chosen, `fileSelectionChanged` gets the first file:

```tsx
const file = event.target.files?.[0];
```

It then calls `upLoadImage(file)`. A successful upload increments the refresh counter.

## Image display

`ImageDisplay` receives data and a callback:

```tsx
function ImageDisplay(props: {
  images: ImageDetails[];
  imageCallback: (imgsUpdated: number) => void;
}) {}
```

The `map` method creates one `ImageListItem` for every image:

```tsx
{props.images.map((image) => (
  <ImageListItem key={image.filename}>
    ...
  </ImageListItem>
))}
```

The filename is used as a React key. Keys help React identify each list item when the list changes.

The delete button calls:

```tsx
await deleteSingleImage(filename);
setReload((prev) => prev + 1);
```

The function update form is used because the new value depends on the previous value.

## API helpers

API helpers use `fetch` and convert server failures into JavaScript `Error` objects.

For example:

```tsx
const response = await fetch('/api/images');

if (!response.ok) {
  throw new Error('Failed to fetch images');
}
```

This allows components to catch the error in a `try/catch` block.

## Material UI

The project uses Material UI components:

- `Container` for page width
- `Paper` for a bordered surface
- `TextField` for search
- `Button` for upload
- `ImageList` and `ImageListItem` for the gallery
- `IconButton` and `Delete` for deletion
- `Typography` for the image count

Use the component props and `sx` prop for layout and styling:

```tsx
<Container maxWidth="md" sx={{ py: 4 }}>
```

`py: 4` means vertical padding of four Material UI spacing units.
