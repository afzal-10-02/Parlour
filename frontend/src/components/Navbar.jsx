import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
      <style>
        {`
          /* Hide scrollbar for Chrome, Safari and Opera */
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          /* Hide scrollbar for IE, Edge and Firefox */
          .no-scrollbar {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
          }
          
          /* Adjust font size for very small screens */
          .nav-link {
            white-space: nowrap; /* Prevents text from breaking into two lines */
            font-size: 0.95rem;  /* Slightly smaller text for better fit */
          }
        `}
      </style>

      <nav className="navbar navbar-light bg-white shadow-sm sticky-top d-flex justify-content-center">
        <div className="container m-0 p-0 d-flex flex-column align-items-center">
          
          {/* Brand / Logo Section */}
          <Link className="navbar-brand fw-bold text-pink m-0 p-0 text-center" to="/" style={{ color: '#d63384' }}>
            Priyanka Beauty Parlour<br />
          </Link>

          {/* Navigation Links Container */}
          <div 
            className="w-100 mt-2 rounded"
            style={{ 
              backgroundColor: 'rgba(128, 128, 128, 0.1)', // Transparent Grey
              backdropFilter: 'blur(5px)' 
            }}
          >
            {/* flex-nowrap: Forces items to stay in one line
               overflow-x-auto: Allows scrolling if screen is too small
               no-scrollbar: Custom class to hide the scrollbar
            */}
            <ul className="navbar-nav d-flex flex-row flex-nowrap align-items-center justify-content-between overflow-x-auto no-scrollbar py-0 px-0">
              <li className="nav-item">
                <Link className="nav-link px-1 text-dark" to="/">Home </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-1 text-dark" to="/services">Services </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-1 text-dark" to="/gallery">Gallery </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-1 text-dark" to="/about">About </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link btn btn-sm btn-outline-dark px-3 ms-1" to="/contact" style={{borderRadius: '20px'}}>Contact</Link>
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;