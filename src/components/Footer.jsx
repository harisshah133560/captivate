  import React from 'react';
  import { Link } from 'react-router-dom';

  export default function Footer({ onOpenDemo }) {
    return (
      <footer className="bg-[#000000] text-white pt-20 pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          {/* Main Columns Grid */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-10 pb-16">
            
            {/* Left: Large Welcome Arch Emblem */}
            <div className="col-span-2 md:col-span-5">
              <Link to="/" className="inline-block" aria-label="Welcome Home">
                <div className="w-14 h-16 rounded-t-full border-4 border-white flex items-center justify-center p-2">
                  <div className="w-6 h-8 rounded-t-full border-4 border-white" />
                </div>
              </Link>
            </div>

            {/* Product Column */}
            <div className="col-span-1 md:col-span-2 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-white/50">
                Product
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                <li>
                  <Link to="/#features" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <button onClick={onOpenDemo} className="hover:text-white transition-colors text-left">
                    Book a demo
                  </button>
                </li>
              </ul>
            </div>

            {/* Explore Column */}
            <div className="col-span-1 md:col-span-2 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-white/50">
                Explore
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                <li>
                  <Link to="/#events" className="hover:text-white transition-colors">
                    Events
                  </Link>
                </li>
                <li>
                  <Link to="/#blog" className="hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="col-span-2 md:col-span-3 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-white/50">
                Company
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About us
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="hover:text-white transition-colors">
                    Contact us
                  </Link>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar: Copyright & Legal & Social */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between  gap-4 text-xs text-white/50 ">
            <div className="flex flex-wrap items-center gap-8">
              <span>&copy; 2024 Welcome. All right reserved.</span>
              <a href="#privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>

            {/* Social Icons: YouTube, Twitter, LinkedIn */}
            <div className="flex items-center gap-5 text-white/70">
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="YouTube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </footer>
    );
  }
