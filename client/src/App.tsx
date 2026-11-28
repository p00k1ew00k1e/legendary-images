import { useEffect, useState } from 'react';
import { fetchImageList } from './API/apiActions';
import type { ImageDetails } from './types/ImageDetails';
import AppHeader from './components/AppHeader/AppHeader';
import ImageLibrary from './components/ImageLibrary/ImageLibrary';
import LibraryHeading from './components/LibraryHeading/LibraryHeading';

function App() {
  const [images, setImages] = useState<ImageDetails[]>([]);
  const [search, setSearch] = useState('');
  const [imgsUpdate, setImgsUpdate] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isActive = true;

    async function loadImages() {
      setLoading(true);
      setLoadError('');

      try {
        const imageList = await fetchImageList(search);
        if (isActive) {
          setImages(imageList);
        }
      } catch {
        if (isActive) {
          setLoadError('We could not load your images. Please try again.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadImages();

    return () => {
      isActive = false;
    };
  }, [search, imgsUpdate]);

  return (
    <div className="app-shell">
      <AppHeader />

      <main className="page-content">
        <LibraryHeading imageCount={images.length} />
        <ImageLibrary
          images={images}
          search={search}
          searchCallback={setSearch}
          imageCallback={setImgsUpdate}
          loading={loading}
          loadError={loadError}
          retryCallback={() => setImgsUpdate((previous) => previous + 1)}
        />
        <footer className="page-footer">
          Images stay in your library until you choose to remove them.
        </footer>
      </main>
    </div>
  );
}

export default App;
