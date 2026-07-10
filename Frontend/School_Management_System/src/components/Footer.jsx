import React from "react";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Brand */}
        <div className="footer-section">
          <h3>🏫 School Management System</h3>
          <p>Efficiently managing students, teachers, and academic records.</p>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📧 info@school.com</p>
          <p>📞 +255 712 345 678</p>
          <p>📍 Dar es Salaam, Tanzania</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {year} School Management System. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;