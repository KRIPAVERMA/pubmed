import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import './About.css';

function About({ isDarkMode, setIsDarkMode, cartItems, openCart }) {
  return (
    <div className="about-app">
      <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} cartItems={cartItems} openCart={openCart} />
      <div className="about-page">
        <div className="about-header">
          <h1>About PubMed Intelligent Filter</h1>
        </div>
        
        <div className="about-content">
          <div className="welcome-card">
            <h2>🔬 Welcome to PubMed Intelligent Filter</h2>
            <p>Search for research articles and filter them by specific research categories.</p>
            <div className="instructions">
              <h3>How to use:</h3>
              <ol>
                <li>Enter a drug or topic name in the search bar</li>
                <li>Select study type (Animal or Human Studies)</li>
                <li>Choose a specific category from the filter panel</li>
                <li>Click "Search Articles" to get filtered results</li>
              </ol>
            </div>
            <div className="features">
              <div className="feature">
                <span className="feature-icon">⚡</span>
                <span>Fast & Accurate</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🎯</span>
                <span>Intelligent Filtering</span>
              </div>
              <div className="feature">
                <span className="feature-icon">📊</span>
                <span>Relevance Scoring</span>
              </div>
              <div className="feature">
                <span className="feature-icon">📥</span>
                <span>Multiple Export Formats</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
