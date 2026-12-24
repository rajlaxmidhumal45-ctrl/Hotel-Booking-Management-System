const images = [
  "photo-1513104890138-7c749659a591",
  "photo-1568901346375-23c9450c58cd",
  "photo-1473093295043-cdd812d0e601",
  "photo-1578985545062-69928b1d9587",
  "photo-1547592180-85f173990554",
  "photo-1777994505580-33478f04fa4a",
];

function Gallery() {
  return (
    <section className="page-section">
      <h3 className="subtitle">Our Gallery</h3>

      <h1>Explore Our Food Gallery</h1>

      <div className="gallery-container">
        {images.map((image, index) => (
          <div className="gallery-card" key={index}>
            <img
              src={`https://images.unsplash.com/${image}?w=600`}
              alt={`Restaurant food ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
