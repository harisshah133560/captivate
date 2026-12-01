import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';

export default function Navbar({ onOpenDemo, onOpenAuth, currentUser, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#000000]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Left: Welcome Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-transparent flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white" strokeWidth="11" strokeLinecap="round">
                <path d="M22 55 Q22 22 50 22 Q78 22 78 55 Q78 80 50 80 Q32 80 32 64 Q32 48 50 48 Q64 48 64 62" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-sans lowercase">
              welcome
            </span>
          </Link>

          {/* Center Navigation Links (Multi-page Routes) */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-white/70">
            <Link
              to="/#features"
              className={`transition-colors ${isActive('/') ? 'text-white' : 'hover:text-white'}`}
            >
              Features
            </Link>
            <Link
              to="/pricing"
              className={`transition-colors ${isActive('/pricing') ? 'text-[#4E6DF7] font-semibold' : 'hover:text-white'}`}
            >
              Pricing
            </Link>
            <Link
              to="/#events"
              className="hover:text-white transition-colors"
            >
              Events
            </Link>
            <Link
              to="/about"
              className={`transition-colors ${isActive('/about') ? 'text-[#4E6DF7] font-semibold' : 'hover:text-white'}`}
            >
              About
            </Link>
            <Link
              to="/#blog"
              className="hover:text-white transition-colors"
            >
              Blog
            </Link>
          </nav>

          {/* Right Actions: Support, Login/User Profile, Demo */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/support"
              className={`text-[13px] font-medium transition-colors ${
                isActive('/support') ? 'text-[#4E6DF7] font-semibold' : 'text-white/70 hover:text-white'
              }`}
            >
              Support
            </Link>

            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-white">
                  <User size={13} className="text-[#4E6DF7]" />
                  <span className="font-semibold">{currentUser.name.split(' ')[0]}</span>
                </div>
                <button
                  onClick={onLogout}
                  title="Log out"
                  className="p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="text-[13px] font-medium text-white/70 hover:text-white transition-colors"
              >
                Login
              </button>
            )}

            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center px-6 py-2 rounded-full text-xs font-semibold text-white bg-[#4E6DF7] hover:bg-[#3D5DE8] transition-all duration-200 shadow-md shadow-[#4E6DF7]/25 hover:shadow-lg"
            >
              Demo
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onOpenDemo}
              className="px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-[#4E6DF7]"
            >
              Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0E] border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-white/80">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1">
              Home
            </Link>
            <Link to="/pricing" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1">
              Pricing
            </Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1">
              About
            </Link>
            <Link to="/support" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1">
              Support
            </Link>
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3 text-sm">
            {currentUser ? (
              <div className="flex items-center justify-between py-1">
                <span className="text-white text-xs">Logged in as {currentUser.name}</span>
                <button onClick={onLogout} className="text-xs text-red-400 font-semibold">
                  Log out
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
                className="text-left text-white/70 py-1"
              >
                Login
              </button>
            )}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full text-center py-2.5 rounded-full text-xs font-semibold text-white bg-[#4E6DF7]"
            >
              Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
