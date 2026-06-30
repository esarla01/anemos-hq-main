import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">
        {/* Logo + Wordmark */}
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/anemos-logo.png" alt="ANEMOS logo" className="h-7 w-auto" />
          <span className="text-xl font-heading font-bold text-white tracking-wide">
            ANEMOS
          </span>
        </Link>
      </div>
    </header>
  );
}
