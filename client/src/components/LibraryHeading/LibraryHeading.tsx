function LibraryHeading(props: { imageCount: number }) {
  return (
    <section className="page-heading" aria-labelledby="page-title">
      <p className="eyebrow">A LITTLE SPACE FOR INSPIRATION</p>
      <div className="heading-row">
        <div>
          <h1 id="page-title">Your image library</h1>
          <p className="page-description">
            Keep your favorite visuals together, ready whenever you need them.
          </p>
        </div>
        <div className="image-count" aria-live="polite">
          <span className="count-number">{props.imageCount}</span>
          <span>{props.imageCount === 1 ? 'image' : 'images'}</span>
        </div>
      </div>
    </section>
  );
}

export default LibraryHeading;
