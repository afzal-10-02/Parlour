import React from 'react';
import { Facebook, Instagram, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: '#1a1a1a', 
      color: '#fff', 
      padding: '2rem', 
      marginTop: 'auto', // Pushes footer to bottom if page content is short
      textAlign: 'center' 
    }}>
      
      {/* Brand & Tagline */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ color: '#d63384', margin: '0 0 10px 0' }}>Priyanka Beauty Parlour</h3>
        <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Enhancing your natural beauty since 2020.</p>
      </div>

      {/* Social Icons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '1.5rem' }}>
        <a href="#" style={{ color: 'white', transition: 'color 0.3s' }}><Facebook size={24} /></a>
        <a href="#" style={{ color: 'white', transition: 'color 0.3s' }}><Instagram size={24} /></a>
        <a href="#" style={{ color: 'white', transition: 'color 0.3s' }}><Twitter size={24} /></a>
      </div>

      <hr style={{ borderColor: '#333', margin: '0 20px 20px 20px' }} />

      {/* Copyright */}
      <p style={{ fontSize: '0.8rem', color: '#888', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
        © {new Date().getFullYear()} Priyanka Beauty Parlour.<Heart size={14} fill="#d63384" color="#d63384" />
      </p>

    </footer>
  );
};

export default Footer;