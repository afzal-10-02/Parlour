import React from 'react';
import photo1 from "../asset/gallery/1.jpeg";
import photo2 from "../asset/gallery/2.jpeg";
import photo3 from "../asset/gallery/3.jpeg";
import photo4 from "../asset/gallery/4.jpeg";
import photo5 from "../asset/gallery/5.jpeg";


const Gallery = () => {
    const images = [
        photo1,
        photo2,
        photo3,
        photo4,
        photo5
    ];

    return (
        <div style={{ padding: '3rem' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Our Gallery</h2>
            <div className="row g-4 justify-content-center">
                {images.map((img, index) => (
                    <div key={index} className="col-12 col-sm-6 col-lg-4">
                        <img
                            src={img}
                            alt="Gallery"
                            className="img-fluid rounded shadow-sm"
                            style={{ height: '300px', width: '100%', objectFit: 'cover' }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;