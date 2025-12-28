import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar p-0 navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container ">
        <Link className="navbar-brand fw-bold text-pink m-0 p-0" to="/" style={{ color: '#d63384' }}>
          Priyanka <br /> 
          <span style={{padding:0, margin:0, fontSize: '14px', fontWeight: 'normal' }}>Beauty Parlour</span>
        </Link>
        
        {/* Mobile Toggle Button */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/services">Sevices</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/gallery">Gallery</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link btn btn-outline-dark ms-2 px-3" to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;