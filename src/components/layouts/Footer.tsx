import React from 'react';
import { Link } from 'react-router-dom';
import { ADCLogo } from '../ui/ADCLogo';
import { Shield, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 text-xs">
        {/* Brand Info */}
        <div className="space-y-4">
          <ADCLogo size="md" variant="dark" />
          <p className="text-zinc-500 leading-relaxed pt-2">
            The premier luxury supercar club for ultra-high-net-worth individuals, executives, and automotive connoisseurs.
          </p>
          <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px]">
            <Shield className="w-4 h-4 text-red-500" />
            <span>Encrypted Member Portal</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-4">The Experience</h4>
          <ul className="space-y-2.5">
            <li><Link to="/fleet" className="hover:text-white transition-colors">Supercar Fleet</Link></li>
            <li><Link to="/membership" className="hover:text-white transition-colors">Membership Tiers</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">White-Glove Services</Link></li>
            <li><Link to="/technology" className="hover:text-white transition-colors">AI Telemetry Tech</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Anderson Drive Club</Link></li>
          </ul>
        </div>

        {/* Legal & Governance */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-4">Governance</h4>
          <ul className="space-y-2.5">
            <li><Link to="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Software Portal</Link></li>
          </ul>
        </div>

        {/* Concierge Contact */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-4">Concierge HQ</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" />
              <span>300 Biscayne Blvd Way, Miami, FL 33131</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-red-500 shrink-0" />
              <span>+1 (800) 555-DRIVE</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-red-500 shrink-0" />
              <span>concierge@andersondriveclub.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-zinc-900/80 flex flex-col md:flex-row items-center justify-between text-[11px] text-zinc-600 gap-4">
        <p>© {new Date().getFullYear()} Anderson Drive Club. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link to="/privacy" className="hover:text-zinc-400">Privacy</Link>
          <Link to="/terms" className="hover:text-zinc-400">Terms</Link>
          <Link to="/contact" className="hover:text-zinc-400">Contact</Link>
        </div>
      </div>
    </footer>
  );
};
