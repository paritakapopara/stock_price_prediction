import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

/**
 * Home page — landing page with hero section, welcome message,
 * and feature highlight cards.
 */
const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">🤖</span>
            <span>ML-Powered Analysis</span>
          </div>
          <h1 className="hero-title">
            Prediction of<br />
            <span className="gradient-text">Stock Market Movement</span>
          </h1>
          <p className="hero-description">
            Welcome to our intelligent stock market prediction platform. We leverage
            advanced machine learning algorithms to analyze historical market data and
            provide predictive insights on stock price movements.
          </p>
          <div className="hero-buttons">
            <Link to="/prediction" className="btn btn-primary" id="cta-predict">
              <span>Start Predicting</span>
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/about" className="btn btn-secondary" id="cta-about">
              Learn More
            </Link>
          </div>
        </div>

        {/* Floating decorative elements */}
        <div className="hero-visual">
          <div className="float-card card-1">
            <span className="float-icon">📈</span>
            <span className="float-label">Bull Market</span>
          </div>
          <div className="float-card card-2">
            <span className="float-icon">📉</span>
            <span className="float-label">Bear Market</span>
          </div>
          <div className="float-card card-3">
            <span className="float-icon">🎯</span>
            <span className="float-label">High Accuracy</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features-section">
        <h2 className="features-heading">Why Choose Our Platform?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">⚡</span>
            </div>
            <h3>Real-Time Analysis</h3>
            <p>Get instant predictions powered by our trained machine learning models with sub-second response times.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🧠</span>
            </div>
            <h3>Smart ML Models</h3>
            <p>Our models are trained on extensive historical market data using proven algorithms like Logistic Regression and XGBoost.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">📊</span>
            </div>
            <h3>Data-Driven Insights</h3>
            <p>Every prediction comes with a confidence score and key insights to help you understand the analysis.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" id="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">95%+</span>
            <span className="stat-label">Model Accuracy</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">&lt;1s</span>
            <span className="stat-label">Response Time</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">5+</span>
            <span className="stat-label">Input Features</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Available</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
