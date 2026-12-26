
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>UrbanDrive</h2>
        <p>Your vehicle deserves the best care.</p>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <p className="copyright">
        © 2026 UrbanDrive. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
