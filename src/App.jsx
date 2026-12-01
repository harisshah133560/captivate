import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Support from './pages/Support';
import StudioDemo from './pages/StudioDemo';

// Helper component to scroll to top or hash anchor on route changes
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const isStudio = location.pathname === '/studio';

  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Check for saved logged-in user on initial mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('welcome_user');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.warn('Failed to parse saved user', e);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('welcome_user');
    localStorage.removeItem('welcome_token');
    setCurrentUser(null);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col font-sans selection:bg-[#4E6DF7] selection:text-white">
      {/* Hide general navigation on full-screen Studio sandbox */}
      {!isStudio && (
        <Navbar
          onOpenDemo={() => setIsDemoOpen(true)}
          onOpenAuth={() => setIsAuthOpen(true)}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      )}

      {/* Multi-Page Routes */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home onOpenDemo={() => setIsDemoOpen(true)} />} />
          <Route path="/pricing" element={<Pricing onOpenDemo={() => setIsDemoOpen(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/support" element={<Support />} />
          <Route path="/studio" element={<StudioDemo />} />
        </Routes>
      </main>

      {/* Global Footer (hidden in studio) */}
      {!isStudio && <Footer onOpenDemo={() => setIsDemoOpen(true)} />}

      {/* Global Modals */}
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(user) => setCurrentUser(user)}
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
