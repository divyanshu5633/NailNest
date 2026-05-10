import React from 'react';

const Gallery = () => {
  return (
    <section className="section animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <h2 className="section-title">Our Work</h2>
      <div className="gallery-grid">
        <div className="gallery-img-wrapper">
          <img src="/nail_gallery_1_1778073657174.png" alt="French tip manicure" className="gallery-img" />
        </div>
        <div className="gallery-img-wrapper">
          <img src="/nail_gallery_2_1778073673133.png" alt="Shellac nails" className="gallery-img" />
        </div>
        <div className="gallery-img-wrapper">
          <img src="/nail_gallery_3_1778073691289.png" alt="Acrylic nails ombre" className="gallery-img" />
        </div>
        <div className="gallery-img-wrapper">
          <img src="/nail_gallery_4_1778073712230.png" alt="Chrome nails" className="gallery-img" />
        </div>
      </div>
    </section>
  );
};

export default Gallery;
