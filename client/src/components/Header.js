import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import { FaFlask, FaMoon, FaSun } from 'react-icons/fa';

function Header({ isDarkMode, setIsDarkMode, cartItems, openCart }) {
  const navigate = useNavigate();

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleAboutClick = () => {
    navigate('/about');
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
            <FaFlask className="logo-icon" />
            <div>
              <h1>PubMed Intelligent Filter</h1>
              <p className="tagline">Smart Research Article Filtration System</p>
            </div>
          </div>
          <div className="header-actions">
            <button
              className="header-home-btn"
              onClick={handleHomeClick}
              title="Home"
              aria-label="Home page"
            >
              Home
            </button>
            <button
              className="header-about-btn"
              onClick={handleAboutClick}
              title="About"
              aria-label="About page"
            >
              About
            </button>
            <button
              className="header-cart-btn"
              onClick={openCart}
              title="View Cart"
              aria-label="View cart"
            >
              <span className="header-cart-icon">🛒</span>
              {cartItems && cartItems.length > 0 && (
                <span className="header-cart-badge">{cartItems.length}</span>
              )}
            </button>
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
            </button>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="header-link"
            >
              PubMed
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
