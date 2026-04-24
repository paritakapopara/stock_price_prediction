import React, { useState } from 'react';
import './Prediction.css';

/**
 * Prediction page — form with all 12 input fields matching the trained model,
 * loading state, and result display with UP/DOWN indicator and confidence score.
 */

// The 12 raw features expected by the trained model
const FEATURE_FIELDS = [
  { name: 'Open', label: 'Open Price', placeholder: 'e.g. 4180' },
  { name: 'High', label: 'High Price', placeholder: 'e.g. 4245' },
  { name: 'Low', label: 'Low Price', placeholder: 'e.g. 4160' },
  { name: 'Close', label: 'Close Price', placeholder: 'e.g. 4230' },
  { name: 'Volume', label: 'Volume', placeholder: 'e.g. 3.2B' },
  { name: 'RSI', label: 'RSI', placeholder: 'e.g. 62' },
  { name: 'MACD', label: 'MACD', placeholder: 'e.g. -1.4' },
  { name: 'Bollinger_Upper', label: 'Bollinger Upper', placeholder: 'e.g. 4310' },
  { name: 'Bollinger_Lower', label: 'Bollinger Lower', placeholder: 'e.g. 4050' },
  { name: 'Sentiment_Score', label: 'Sentiment Score', placeholder: 'e.g. -0.72' },
  { name: 'GDP_Growth', label: 'GDP Growth', placeholder: 'e.g. -2.8 ' },
  { name: 'Inflation_Rate', label: 'Inflation Rate', placeholder: 'e.g. 3.2%' },
];

const initialFormData = Object.fromEntries(FEATURE_FIELDS.map(f => [f.name, '']));

const Prediction = () => {
  const [formData, setFormData] = useState({ ...initialFormData });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle input field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  // Helper: check if a single value is a valid parseable number
  // Accepts: plain numbers, negatives, "3.8B", "5.1M", "500K", "-2.8%"
  const isValidValue = (v) => {
    const s = v.trim();
    const upper = s.toUpperCase();
    if (upper.endsWith('B')) return !isNaN(parseFloat(s.slice(0, -1)));
    if (upper.endsWith('M')) return !isNaN(parseFloat(s.slice(0, -1)));
    if (upper.endsWith('K')) return !isNaN(parseFloat(s.slice(0, -1)));
    if (s.endsWith('%')) return !isNaN(parseFloat(s.slice(0, -1)));
    return !isNaN(Number(s));
  };

  // Validate all fields are filled and parseable
  const validate = () => {
    const values = Object.entries(formData);
    const empty = values.filter(([, v]) => v.trim() === '');
    if (empty.length > 0) {
      setError(`Please fill in all fields. Missing: ${empty.map(([k]) => k).join(', ')}`);
      return false;
    }
    const invalid = values.filter(([, v]) => !isValidValue(v));
    if (invalid.length > 0) {
      setError(`These fields have invalid values: ${invalid.map(([k]) => k).join(', ')}`);
      return false;
    }
    return true;
  };

  // Submit prediction request to Flask backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError('');
    setResult(null);

    // Send raw string values — the backend parse_value() handles
    // "3.8B", "-2.3", "-2.8%", "40000", etc.
    const payload = {};
    FEATURE_FIELDS.forEach(f => {
      payload[f.name] = formData[f.name].trim(); // send as-is, backend parses
    });

    try {
      const res = await fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setResult(data);
      } else {
        setError(data.error || 'An unexpected error occurred.');
      }
    } catch (err) {
      setError('Failed to connect to the backend server. Make sure the Flask server is running.');
    } finally {
      setLoading(false);
    }
  };

  // Reset the form
  const handleReset = () => {
    setFormData({ ...initialFormData });
    setResult(null);
    setError('');
  };

  // Load sample data for demo (realistic raw values from sample table)
  const handleLoadSample = () => {
    setFormData({
      Open: '0.15', High: '0.17', Low: '0.17', Close: '0.17',
      Volume: '0.24', RSI: '0.59', MACD: '0.70',
      Bollinger_Upper: '0.19', Bollinger_Lower: '0.18',
      Sentiment_Score: '0.88', GDP_Growth: '0.66', Inflation_Rate: '0.72',
    });
    setError('');
  };

  // Determine if prediction is UP
  const isUp = result?.prediction?.includes('UP') || result?.prediction?.includes('YES');

  return (
    <div className="prediction-page">
      <div className="prediction-container">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">Stock Market Prediction</h1>
          <p className="page-subtitle">
            Enter market data below to predict whether the stock market will move up or down.
          </p>
        </div>

        <div className="prediction-layout">
          {/* Input Form */}
          <div className="form-card">
            <div className="form-header">
              <span className="form-icon">📋</span>
              <h2>Market Data Input</h2>
              <button type="button" className="btn-sample" onClick={handleLoadSample} title="Load sample values">
                📥 Sample
              </button>
            </div>

            <form onSubmit={handleSubmit} id="prediction-form">
              <div className="form-grid">
                {FEATURE_FIELDS.map((field) => (
                  <div className="form-group" key={field.name}>
                    <label htmlFor={`input-${field.name}`}>{field.label}</label>
                    <input
                      type="text"
                      id={`input-${field.name}`}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleChange}
                      disabled={loading}
                    />
                  </div>
                ))}
              </div>

              {/* Error message */}
              {error && (
                <div className="error-alert" id="prediction-error">
                  <span className="error-alert-icon">⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Action buttons */}
              <div className="form-actions">
                <button type="submit" className="btn-predict" disabled={loading} id="btn-predict">
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <span>🔮</span>
                      Predict Movement
                    </>
                  )}
                </button>
                <button type="button" className="btn-reset" onClick={handleReset} disabled={loading} id="btn-reset">
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* Results Panel */}
          <div className="result-panel">
            {!result && !loading && (
              <div className="result-placeholder">
                <span className="placeholder-icon">📊</span>
                <h3>Prediction Result</h3>
                <p>Fill in the market data and click "Predict" to see the analysis result here.</p>
              </div>
            )}

            {loading && (
              <div className="result-loading">
                <div className="pulse-loader">
                  <div className="pulse-dot"></div>
                  <div className="pulse-dot"></div>
                  <div className="pulse-dot"></div>
                </div>
                <p>Analyzing market data...</p>
              </div>
            )}

            {result && !loading && (
              <div className={`result-display ${isUp ? 'result-up' : 'result-down'}`}>
                <div className="result-icon-large">
                  {isUp ? '📈' : '📉'}
                </div>
                <h3 className="result-text">{result.prediction}</h3>

                {result.confidence && (
                  <div className="confidence-meter">
                    <span className="confidence-label">Confidence</span>
                    <div className="confidence-bar-wrapper">
                      <div
                        className="confidence-bar-fill"
                        style={{ width: result.confidence }}
                      ></div>
                    </div>
                    <span className="confidence-percent">{result.confidence}</span>
                  </div>
                )}

                {result.description && (
                  <div className="result-insights">
                    <h4>💡 Key Insights</h4>
                    <p>{result.description}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prediction;
