import { SearchRounded } from '@mui/icons-material';
import { useEffect, useState } from 'react';

function ImageSearch({
  searchCallback
}: {
  searchCallback: (search: string) => void;
}) {
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    searchCallback(searchInput);
  }, [searchInput, searchCallback]);

  return (
    <label className="search-field">
      <SearchRounded className="search-icon" aria-hidden="true" />
      <input
        id="search-filename"
        type="search"
        placeholder="Search images..."
        value={searchInput}
        onChange={(event) => setSearchInput(event.target.value)}
        aria-label="Search by filename with partial matches"
      />
    </label>
  );
}

export default ImageSearch;
