function AppHeader() {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Legendary Images home">
        <span className="brand-mark" aria-hidden="true">L</span>
        <span className="brand-name">Legendary Images</span>
      </a>
      <span className="topbar-label">Your personal image library</span>
    </header>
  );
}

export default AppHeader;
