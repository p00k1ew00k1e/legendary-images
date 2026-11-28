import { DeleteOutlineRounded, ImageOutlined } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { deleteSingleImage } from '../../API/apiActions';
import type { ImageDetails } from '../../types/ImageDetails';

function ImageDisplay({
  images,
  imageCallback,
  search
}: {
  images: ImageDetails[];
  imageCallback: (imgsUpdated: number) => void;
  search: string;
}) {
  const [reload, setReload] = useState(0);
  const [deleteError, setDeleteError] = useState('');

  async function handleDelete(filename: string) {
    setDeleteError('');

    try {
      await deleteSingleImage(filename);
      setReload((previous) => previous + 1);
    } catch {
      setDeleteError(`Could not remove ${filename}. Please try again.`);
    }
  }

  useEffect(() => {
    imageCallback(reload);
  }, [reload, imageCallback]);

  if (images.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-state-icon" aria-hidden="true">
          <ImageOutlined />
        </span>
        <h3>{search ? 'No matching images' : 'Your library is ready'}</h3>
        <p>
          {search
            ? 'Try another filename or clear your search.'
            : 'Add an image to start building your collection.'}
        </p>
      </div>
    );
  }

  return (
    <>
      {deleteError && <p className="delete-error" role="alert">{deleteError}</p>}
      <ul className="image-grid">
        {images.map((image) => (
          <li className="image-card" key={image.filename}>
            <div className="image-frame">
              <img src={image.url} alt={image.filename} loading="lazy" />
            </div>
            <div className="image-card-footer">
              <span className="image-filename" title={image.filename}>
                {image.filename}
              </span>
              <button
                className="delete-button"
                type="button"
                aria-label={`Delete ${image.filename}`}
                onClick={() => handleDelete(image.filename)}
              >
                <DeleteOutlineRounded aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default ImageDisplay;
