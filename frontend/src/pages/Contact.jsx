import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container py-5 text-center">
      <h2 className="mb-5 fw-bold">Visit Us</h2>
      <div className="row g-4 justify-content-center">
        
        <div className="col-md-4">
          <div className="p-4 border rounded-3 h-100 bg-light">
            <MapPin className="mb-3" size={40} color="#d63384" />
            <h4>Address</h4>
            <p>Opposite Ganjbazar Fancy Vastralaya<br />Main Road Minapur, Muzaffarpur</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded-3 h-100 bg-light">
            <Phone className="mb-3" size={40} color="#d63384" />
            <h4>Call Us</h4>
            <p className="mb-1">+91 95602 82081</p>
            <p>+91 82298 33047</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded-3 h-100 bg-light">
            <Clock className="mb-3" size={40} color="#d63384" />
            <h4>Opening Hours</h4>
            <p className="mb-1">Mon - Sat: 10:00 AM - 8:00 PM</p>
            <p>Sun: Closed</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;