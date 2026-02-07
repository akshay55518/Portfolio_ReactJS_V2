import React, { useState, useEffect } from "react";
import { Menu, X } from 'lucide-react';
import "../css/NavBar.css";

function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""} ${isMenuOpen ? "menu-open" : ""}`}>
      <div className="container">

        {/* Logo */}
        <div className="logo">
          <a href="#"><img src="./icon.png" alt="Akshay's Logo" className="h1-logo" /></a>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Navigation Menu */}
        <nav className={`navbar ${isMenuOpen ? "active" : ""}`}>
          <ul className="navbar-list">
            <li><a href="#about" className="navbar-link" onClick={closeMenu}>About</a></li>
            <li><a href="#skills" className="navbar-link" onClick={closeMenu}>Technical Arsenal</a></li>
            <li><a href="#experience" className="navbar-link" onClick={closeMenu}>Professional Journey</a></li>
            <li><a href="#projects" className="navbar-link" onClick={closeMenu}>Key Contributions</a></li>
            <li><a href="#education" className="navbar-link" onClick={closeMenu}>Education</a></li>
            <li><a href="#contact" className="navbar-link" onClick={closeMenu}>Get In Touch</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
