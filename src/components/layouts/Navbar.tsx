import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ADCLogo } from '../ui/ADCLogo';
import { ShieldCheck, LogIn, Menu, X, ArrowRight } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Fleet', path: '/fleet' },
    { label: 'Membership', path: '/membership' },
    { label: 'Services', path: '/services' },
    { label: 'Technology', path: '/technology' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <ADCLogo size="md" variant="dark" />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `transition-colors hover:text-white ${
                  isActive ? 'text-red-500 font-bold border-b-2 border-red-600 pb-1' : 'text-zinc-400'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle showLabel variant="pill" />

          <Link
            to="/login"
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-semibold uppercase tracking-wider text-zinc-200 transition-colors"
          >
            <LogIn className="w-4 h-4 text-red-500" />
            <span>Member Portal</span>
          </Link>

          <Link
            to="/membership"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-red-950/50 transition-all active:scale-[0.98]"
          >
            <span>Apply For Access</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-zinc-400 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-zinc-900 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold uppercase tracking-wider text-zinc-300 hover:text-white py-1"
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-4 border-t border-zinc-900 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Appearance</span>
              <ThemeToggle showLabel variant="pill" />
            </div>

            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-200"
            >
              Member Sign In
            </Link>
            <Link
              to="/membership"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 bg-red-600 text-white rounded-xl text-xs font-bold uppercase"
            >
              Apply For Membership
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
