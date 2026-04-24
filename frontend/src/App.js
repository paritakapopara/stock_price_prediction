import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Prediction from './pages/Prediction';
import About from './pages/About';
import './App.css';

/**
 * App — root component with React Router and persistent Navbar.
 */
function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <p>StockPredictor &bull; ML Model v1.0 &bull; &copy; 2026</p>
      </footer>
    </div>
  );
}

export default App;