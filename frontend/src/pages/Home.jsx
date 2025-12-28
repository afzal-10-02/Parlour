import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <header className="d-flex align-items-center justify-content-center text-white text-center" 
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80")', 
          height: '85vh', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center'
        }}>
        <div className="bg-dark bg-opacity-50 p-5 rounded-3 container">
          <h1 className="display-3 fw-bold">Welcome to Priyanka Beauty Parlour</h1>
          <p className="lead mb-4">Where Beauty Meets Elegance</p>
          <Link to="/services" className="btn btn-primary btn-lg px-5" style={{ backgroundColor: '#d63384', border: 'none' }}>
            View Services
          </Link>
        </div>
      </header>

      {/* Greeting Card Section */}
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <h2 className="mb-4" style={{ color: '#d63384' }}>A Special Greeting For You</h2>
            <div className="card shadow-sm border-0 bg-light p-4">
              <div className="card-body">
                <blockquote className="blockquote mb-0">
                  <p className="fst-italic fs-5">
                    "Welcome to our sanctuary of beauty. We believe that everyone deserves to shine. 
                    Step inside, leave your worries at the door, and let us enhance the beauty that is already yours."
                  </p>
                  <footer className="blockquote-footer mt-3">Priyanka Beauty Parlour Team</footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;