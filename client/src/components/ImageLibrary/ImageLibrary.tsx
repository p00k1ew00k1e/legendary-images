import ImageDisplay from '../imageDisplay/ImageDisplay';
import ImageSearch from '../ImageSearch/ImageSearch';
import ImageUpload from '../ImageUpload/ImageUpload';
import type { ImageDetails } from '../../types/ImageDetails';

interface ImageLibraryProps {
  images: ImageDetails[];
  search: string;
  searchCallback: (search: string) => void;
  imageCallback: (imgsUpdated: number) => void;
  loading: boolean;
  loadError: string;
  retryCallback: () => void;
}

function ImageLibrary(props: ImageLibraryProps) {
  return (
    <section className="library-panel" aria-label="Image collection">
      <div className="library-toolbar">
        <ImageSearch searchCallback={props.searchCallback} />
        <ImageUpload imageCallback={props.imageCallback} />
      </div>

      <div className="collection-heading">
        <div>
          <h2>All images</h2>
          <p>Browse your collection or search by filename.</p>
        </div>
      </div>

      {props.loading ? (
        <div className="gallery-message" role="status">
          <span className="loading-indicator" aria-hidden="true" />
          Loading your images...
        </div>
      ) : props.loadError ? (
        <div className="gallery-message error-message" role="alert">
          <p>{props.loadError}</p>
          <button
            className="text-button"
            type="button"
            onClick={props.retryCallback}
          >
            Try again
          </button>
        </div>
      ) : (
        <ImageDisplay
          imageCallback={props.imageCallback}
          images={props.images}
          search={props.search}
        />
      )}
    </section>
  );
}

export default ImageLibrary;
