import React from 'react';

import birdalImg from '../asset/services/bridal.png';
import hairSpaImg from '../asset/services/hairspa.png';
import haircutImg from '../asset/services/haircut.png';
import facialImg from '../asset/services/facial.png';
import manicureImg from '../asset/services/manicure.png';
import eyebrowImg from '../asset/services/eyebrow.png';
import waxingImg from '../asset/services/waxing.png';
import mehndiImg from '../asset/services/mehandi.png';



const Services = () => {
  const packages = [
    { id: 1, title: "Bridal Glow", desc: "Complete makeup, hair styling, and draping.", img: birdalImg },
    { id: 2, title: "Hair Spa", desc: "Deep conditioning, massage, and steam.", img: hairSpaImg },
    { id: 3, title: "Haircut & Styling", desc: "Trendy haircut and styling.",  img: haircutImg },
    { id: 4, title: "Facial ", desc: "Fruit facial, bleach, and tan removal.", img: facialImg },
    { id: 5, title: "Manicure & Pedicure", desc: "Relaxing hand and foot care.",  img: manicureImg },
    { id: 6, title: "Eyebrow Shaping", desc: "Professional eyebrow shaping and tinting.",  img: eyebrowImg },
    { id: 7, title: "Waxing Services", desc: "Full body waxing for smooth skin.", img: waxingImg },
    { id: 8, title: "Mehndi Design", desc: "Intricate mehndi designs for special occasions.", img: mehndiImg }
];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 fw-bold">Our Services</h2>
      <div className="row g-4">
        {packages.map(pkg => (
          <div key={pkg.id} className="col-12 col-md-6 col-lg-3">
            <div className="card h-100 shadow-sm border-0">
              <img src={pkg.img} className="card-img-top" alt={pkg.title} style={{ height: '200px', objectFit: 'cover' }} />
              <div className="card-body">
                <h5 className="card-title" style={{ color: '#d63384' }}>{pkg.title}</h5>
                <p className="card-text text-muted">{pkg.desc}</p>
            
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;