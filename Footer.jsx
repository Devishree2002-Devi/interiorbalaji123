import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-col logo-col">
        <div className="footer-logo">
            <Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <img src="/GallaryImages/imageLogo.png" alt="Logo" style={{ width: 116, height: 86, objectFit: 'cover', display: 'block', border: 'none' }} />
            </Link>
        </div>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
        <div className="footer-socials">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
          <a href="https://plus.google.com" target="_blank" rel="noopener noreferrer" aria-label="Google Plus"><i className="fab fa-google-plus-g"></i></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </div>
      <div className="footer-col">
        <h4>Important Links</h4>
        <ul>
          <li><Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
      <div className="footer-col secondary-footer-links">
        <h4>Important Links</h4>
        <ul className="footer-navbar-links">
          <li><Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>How it works</Link></li>
          <li><Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Offerings</Link></li>
          <li><Link to="/furniture">Furniture</Link></li>
          <li><Link to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Portfolio</Link></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Get In Touch</h4>
        <ul className="footer-contact">
          <li><i className="fas fa-map-marker-alt"></i> 4578 Marmora Road, Glasgow 89GR</li>
          <li><i className="fas fa-envelope"></i> info@demolink.org</li>
          <li><i className="fas fa-phone"></i> 1-800-1234-567</li>
          <li><i className="fas fa-mobile-alt"></i> +44 987-654-3210</li>
        </ul>
      </div>
    </footer>
  );
}
