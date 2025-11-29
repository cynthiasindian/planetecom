import { useState, useEffect } from 'react';
import logo from '../assets/images/logo-navbar.png';  // Your single logo file
import './Navbar.css';

const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`custom-nav ${isSticky ? 'stickyadd' : ''}`}>
      <div className="container">
        <div className="nav-wrapper">
          <div className="logo">
            <img src={logo} alt="Amazon Coaching" />
          </div>

          <button 
            className="navbar-toggler"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>

          <ul className={`navbar-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <li className="active">
              <a onClick={() => scrollToSection('home')}>Home</a>
            </li>
            <li>
              <a onClick={() => scrollToSection('about')}>About</a>
            </li>
            <li>
              <a onClick={() => scrollToSection('succes-sstories')}>Success Stories</a>
            </li>
            <li>
              <a onClick={() => scrollToSection('apply-now')}>Apply Now</a>
            </li>
            <li>
              <a onClick={() => scrollToSection('contact')}>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;