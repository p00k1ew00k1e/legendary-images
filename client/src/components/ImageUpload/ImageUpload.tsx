import { AddPhotoAlternateRounded } from '@mui/icons-material';
import { useEffect, useRef, useState } from 'react';
import { upLoadImage } from '../../API/apiActions';

function ImageUpload({
  imageCallback
}: {
  imageCallback: (imgsUpdated: number) => void;
}) {
  const [reload, setReload] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileUploadRef = useRef<HTMLInputElement>(null);

  async function fileSelectionChanged(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');

    try {
      await upLoadImage(file);
      setReload((previous) => previous + 1);
    } catch {
      setUploadError('Upload failed. Please choose a file and try again.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  useEffect(() => {
    imageCallback(reload);
  }, [reload, imageCallback]);

  return (
    <div className="upload-control">
      <input
        hidden
        ref={fileUploadRef}
        type="file"
        accept=".jpeg,.png,.gif"
        onChange={fileSelectionChanged}
      />
      <button
        className="upload-button"
        type="button"
        onClick={() => fileUploadRef.current?.click()}
        disabled={uploading}
      >
        <AddPhotoAlternateRounded aria-hidden="true" />
        {uploading ? 'Uploading...' : 'Add images'}
      </button>
      {uploadError && (
        <span className="upload-error" role="alert">{uploadError}</span>
      )}
    </div>
  );
}

export default ImageUpload;
