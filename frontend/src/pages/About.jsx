import React from 'react';

const About = () => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', padding: '3rem', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ flex: '1 1 400px', paddingRight: '2rem' }}>
        <h2 style={{ color: '#d63384' }}>About Priyanka Beauty Parlour</h2>
        <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#555' }}>
          Established in 2020, Priyanka Beauty Parlour was founded with a simple mission: to provide high-quality beauty services in a relaxing environment. 
          We use only top-tier organic products that are safe for your skin and hair.
        </p>
        <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#555' }}>
          Our team of certified professionals is dedicated to making you look and feel your absolute best.
        </p>
      </div>
      <div style={{ flex: '1 1 400px' }}>
        <img 
          src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80" 
          alt="Salon Interior" 
          style={{ width: '100%', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}
        />
      </div>
    </div>
  );
};

export default About;