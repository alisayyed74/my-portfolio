import React from "react";
import "./fotter.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <h1 className="footer__title">Monish Ali</h1>
        <p className="footer__description">
          Java Full-Stack Web Developer | React.js | Spring Boot | REST API | SQL | Passionate about building modern web applications.
        </p>

        <ul className="footer__list">
          <li><a href="#about" className="footer__link">About</a></li>
          <li><a href="#project" className="footer__link">Projects</a></li>
          <li><a href="#contact" className="footer__link">Contact</a></li>
        </ul>

        <div className="footer__social">
          <a href="https://github.com/alisayyed74" className="footer__social-link" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-github"></i>
          </a>
          <a href="https://linkedin.com/in/monish-ali-975b1a295" className="footer__social-link" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-linkedin-alt"></i>
          </a>
          <a href="https://twitter.com/" className="footer__social-link" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-twitter"></i>
          </a>
          <a href="https://facebook.com/" className="footer__social-link" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-facebook-f"></i>
          </a>
          <a href="https://www.instagram.com/sayyedali193/" className="footer__social-link" target="_blank" rel="noopener noreferrer">
            <i className="uil uil-instagram"></i>
          </a>
        </div>

        <div className="footer__address">
          <i className="uil uil-home footer__address-icon"></i>
          <span>New Ashok Nagar, Delhi, India</span>
        </div>

        <span className="footer__copy">
          © {new Date().getFullYear()} Monish Ali. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
