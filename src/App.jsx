import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Linear from './pages/Linear';
import Quadratic from './pages/Quadratic';
import CompositionInverse from './pages/CompositionInverse';
import LinearProgramming from './pages/LinearProgramming';
import Developer from './pages/Developer';

// Storage helpers
import { getStoredTheme, setStoredTheme, getStoredProgress } from './utils/storage';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [theme, setTheme] = useState(getStoredTheme);
  const [progress, setProgress] = useState(getStoredProgress);

  // Sync theme with DOM and localStorage
  useEffect(() => {
    setStoredTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const refreshProgress = () => {
    setProgress(getStoredProgress());
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        progress={progress}
      />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                progress={progress}
                onProgressChange={refreshProgress}
              />
            }
          />
          <Route
            path="/linear"
            element={<Linear onProgressChange={refreshProgress} />}
          />
          <Route
            path="/quadratic"
            element={<Quadratic onProgressChange={refreshProgress} />}
          />
          <Route
            path="/composition-inverse"
            element={<CompositionInverse onProgressChange={refreshProgress} />}
          />
          <Route
            path="/linear-programming"
            element={<LinearProgramming onProgressChange={refreshProgress} />}
          />
          <Route
            path="/developer"
            element={<Developer />}
          />
          {/* Fallback to Home */}
          <Route
            path="*"
            element={
              <Home
                progress={progress}
                onProgressChange={refreshProgress}
              />
            }
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}
