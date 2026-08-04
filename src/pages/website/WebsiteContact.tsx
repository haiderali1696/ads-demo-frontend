import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

export const WebsiteContact: React.FC = () => {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Inquiry Dispatched', 'Concierge team will respond shortly.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest">CONCIERGE HQ</span>
        <h1 className="text-4xl font-extrabold font-heading text-white uppercase">CONTACT CONCIERGE</h1>
        <p className="text-xs text-zinc-400">Reach our 24/7 executive team for membership inquiries or corporate bookings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-6">
          <h3 className="font-bold text-lg text-white font-heading">Direct Concierge Headquarters</h3>

          <div className="space-y-4 text-zinc-300">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-red-500 shrink-0" />
              <span>300 Biscayne Blvd Way, Miami, FL 33131</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-red-500 shrink-0" />
              <span>+1 (800) 555-DRIVE</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-red-500 shrink-0" />
              <span>concierge@andersondriveclub.com</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleContact} className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Your Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
            />
          </div>

          <div>
            <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
            />
          </div>

          <div>
            <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Message</label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 bg-black border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <span>Send Message</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
