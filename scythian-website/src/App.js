import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './components/Home';
import History from './components/History';
import Culture from './components/Culture';
import Artifacts from './components/Artifacts';

function Navigation() {
  const location = useLocation();
  
  const navLinks = [
    { path: '/', name: 'Home', icon: '🏠' },
    { path: '/history', name: 'History', icon: '📜' },
    { path: '/culture', name: 'Culture', icon: '🎭' },
    { path: '/artifacts', name: 'Artifacts', icon: '🏺' },
  ];

  return (
    <nav className="bg-gradient-to-r from-amber-900 to-stone-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🏹</span>
            <h1 className="text-2xl font-bold">Scythians</h1>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-2 hover:text-amber-400 transition-colors duration-300 ${
                  location.pathname === link.path ? 'text-amber-400 border-b-2 border-amber-400' : ''
                }`}
              >
                <span>{link.icon}</span>
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-stone-100">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/artifacts" element={<Artifacts />} />
        </Routes>
        <footer className="bg-gradient-to-r from-amber-900 to-stone-800 text-white py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p>© 2024 Scythian Educational Project | Ancient Nomads of the Eurasian Steppe</p>
            <p className="text-sm mt-2 text-amber-300">Rediscovering the masters of the ancient world</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;