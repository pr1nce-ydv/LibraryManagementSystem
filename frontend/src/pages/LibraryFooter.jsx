import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaHome, FaInfoCircle, FaBook, FaUserGraduate } from "react-icons/fa";
import "../Style/LibraryFooter.css";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand / About */}
        <div className="footer-col brand">
          <h2 className="footer-logo">📚 Library Management System</h2>
          <p>
            A modern web-based solution to simplify library operations.
            Manage books, students, and admin tasks with ease.
          </p>
        </div>

        {/* Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a onClick={() => navigate("/")}>
                <FaHome style={{ marginRight: "6px" }} /> Home
              </a>
            </li>
            <li>
              <a onClick={() => navigate("/LibraryAbout")}>
                <FaInfoCircle style={{ marginRight: "6px" }} /> About
              </a>
            </li>
            <li>
              <a onClick={() => navigate("/ViewBook")}>
                <FaBook style={{ marginRight: "6px" }} /> Books
              </a>
            </li>
            <li>
              <a onClick={() => navigate("/ViewStudent")}>
                <FaUserGraduate style={{ marginRight: "6px" }} /> Students
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact</h3>
          <ul>
            <li>📧 <a href="mailto:libraryms@gmail.com">princeydav99050@gmail.com</a></li>
            <li>📞 +91 9905028740</li>
            <li>📍 kharar, Punjab, India</li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-col">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Library Management System | All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
