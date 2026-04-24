import React, { useState } from 'react';
import './About.css';

/**
 * About page — educational content about the stock market,
 * prediction importance, ML usage, and model analysis charts.
 */
const About = () => {
  const [activeChart, setActiveChart] = useState('roc_curves');

  const charts = [
    // { id: 'model_comparison', label: 'Model Comparison', file: '/charts/model_comparison.png', desc: 'Accuracy comparison across all trained models — Logistic Regression, Decision Tree, Random Forest, SVM, and XGBoost.' },
    { id: 'roc_curves', label: 'ROC Curves', file: '/charts/roc_curves.png', desc: 'ROC (Receiver Operating Characteristic) curves show each model\'s ability to distinguish between UP and DOWN movements. Higher AUC = better model.' },
    { id: 'feature_importance', label: 'Feature Importance', file: '/charts/feature_importance.png', desc: 'Shows which market features most influence the XGBoost model\'s predictions. Higher score = greater impact on market movement.' },
    // { id: 'confusion_matrix', label: 'Confusion Matrix', file: '/charts/confusion_matrix.png', desc: 'Confusion matrix for the best-performing model showing true positives, true negatives, false positives, and false negatives.' },
  ];

  const currentChart = charts.find(c => c.id === activeChart);

  return (
    <div className="about-page">
      <div className="about-container">
        {/* Page Header */}
        <div className="about-header">
          <h1 className="about-title">About This Project</h1>
          <p className="about-intro">
            Understanding how machine learning is revolutionizing stock market analysis
            and empowering smarter investment decisions.
          </p>
        </div>

        {/* Content Cards */}
        <div className="about-content">
          {/* What is Stock Market */}
          <section className="about-card">
            {/* <div className="card-icon-wrapper blue">
              <span>🏛️</span>
            </div> */}
            <h2>What is the Stock Market?</h2>
            <p>
              The stock market is a platform where investors buy and sell shares of publicly
              listed companies. It serves as a barometer of a country's economic health and
              provides opportunities for wealth creation. Stock exchanges like the NYSE, NASDAQ,
              and BSE facilitate these transactions, enabling companies to raise capital and
              investors to earn returns.
            </p>
            <p>
              Stock prices fluctuate based on supply and demand, which are influenced by
              factors such as company performance, economic indicators, geopolitical events,
              and investor sentiment. Understanding these dynamics is crucial for making
              informed investment decisions.
            </p>
          </section>

          {/* Why Prediction Matters */}
          <section className="about-card">
            {/* <div className="card-icon-wrapper green">
              <span>🎯</span>
            </div> */}
            <h2>Why is Prediction Important?</h2>
            <p>
              Predicting stock market movements helps investors make informed decisions,
              minimize risks, and maximize returns. Accurate predictions can be the
              difference between profitable and unprofitable investments.
            </p>
            <ul className="about-list">
              <li>
                <span className="list-icon">✅</span>
                <span><strong>Risk Management:</strong> Helps investors identify potential downturns and protect their portfolios.</span>
              </li>
              <li>
                <span className="list-icon">✅</span>
                <span><strong>Better Decisions:</strong> Data-driven insights reduce emotional and impulsive trading.</span>
              </li>
              <li>
                <span className="list-icon">✅</span>
                <span><strong>Opportunity Identification:</strong> Spot market trends early to capitalize on growth opportunities.</span>
              </li>
              <li>
                <span className="list-icon">✅</span>
                <span><strong>Portfolio Optimization:</strong> Allocate assets more effectively based on predicted market conditions.</span>
              </li>
            </ul>
          </section>

          {/* ML in Stock Prediction */}
          <section className="about-card">
            {/* <div className="card-icon-wrapper purple">
              <span></span>
            </div> */}
            <h2>Machine Learning in Stock Prediction</h2>
            <p>
              Machine learning (ML) techniques analyze vast amounts of historical data to identify
              patterns and trends that are often invisible to the human eye. By learning from past
              market behavior, ML models can predict future price movements with measurable accuracy.
            </p>
            <p>
              This project uses algorithms such as <strong>Logistic Regression</strong>,{' '}
              <strong>Decision Tree</strong>, <strong>Random Forest</strong>,{' '}
              <strong>SVM</strong>, and <strong>XGBoost</strong> to classify whether the market
              will move <strong>UP</strong> or <strong>DOWN</strong> based on 12 input features
              including price data, technical indicators, and macroeconomic factors.
            </p>
            <div className="tech-tags">
              <span className="tech-tag"><a href="https://www.geeksforgeeks.org/python/python-programming-language-tutorial/">Python</a></span>
              <span className="tech-tag"><a href="https://www.geeksforgeeks.org/machine-learning/scikit-learn-tutorial/">Scikit-Learn</a></span>
              <span className="tech-tag"><a href="https://www.geeksforgeeks.org/machine-learning/xgboost/">XGBoost</a></span>
              <span className="tech-tag"><a href="https://www.geeksforgeeks.org/python/flask-tutorial/">Flask</a></span>
              <span className="tech-tag"><a href="https://www.geeksforgeeks.org/reactjs/react/">React</a></span>
              <span className="tech-tag"><a href="https://www.geeksforgeeks.org/node-js/rest-api-introduction/">REST API</a></span>
            </div>
          </section>

          {/* Model Analysis Charts */}
          <section className="about-card chart-section" id="charts">
            <div className="card-icon-wrapper red">
              <span>📊</span>
            </div>
            <h2>Model Analysis & Results</h2>
            <p>
              Below are the visualizations generated from identifying the most influential market features.
            </p>

            {/* Chart Tab Buttons */}
            <div className="chart-tabs">
              {charts.map(chart => (
                <button
                  key={chart.id}
                  className={`chart-tab ${activeChart === chart.id ? 'active' : ''}`}
                  onClick={() => setActiveChart(chart.id)}
                >
                  {chart.label}
                </button>
              ))}
            </div>

            {/* Chart Display */}
            <div className="chart-display">
              {currentChart && (
                <>
                  <img
                    src={currentChart.file}
                    alt={currentChart.label}
                    className="chart-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="chart-placeholder" style={{ display: 'none' }}>
                    <span className="placeholder-icon">📊</span>
                    <p>Chart not available yet. Run the notebook to generate charts.</p>
                  </div>
                  <p className="chart-description">{currentChart.desc}</p>
                </>
              )}
            </div>
          </section>

          {/* How It Works */}
          <section className="about-card">
            <div className="card-icon-wrapper orange">
              <span>⚙️</span>
            </div>
            <h2>How It Works</h2>
            <div className="steps-grid">
              <div className="step">
                <div className="step-number">1</div>
                <h3>Input Data</h3>
                <p>Enter 12 market features including prices, volume, and indicators.</p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h3>Data Processing</h3>
                <p>The backend scales your input using a trained StandardScaler.</p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h3>ML Prediction</h3>
                <p>The best trained model (XGBoost) predicts market movement.</p>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <h3>View Results</h3>
                <p>See the prediction (UP/DOWN), confidence score, and key insights.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Disclaimer */}

      </div>
    </div>
  );
};

export default About;
