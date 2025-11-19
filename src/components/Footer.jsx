import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Jackson Gold. All Rights Reserved.</p>
        {/* Add social media links here later */}
      </div>
    </footer>
  );
};

export default Footer;
