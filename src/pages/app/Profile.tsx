import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User, ShieldCheck, Download, Car, Calendar, Activity, Lock, Mail, Phone, MapPin } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold font-heading text-white">Member Dossier & Profile</h2>
        <p className="text-xs text-zinc-400">Personal membership information, garage allocation, and security settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Dossier Card */}
        <div className="lg:col-span-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6 text-xs">
          <div className="flex flex-col items-center text-center space-y-3">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'}
              alt={user?.name}
              className="w-24 h-24 rounded-2xl object-cover ring-2 ring-red-600/80 shadow-2xl"
            />
            <div>
              <h3 className="text-xl font-bold font-heading text-white">{user?.name}</h3>
              <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mt-0.5">{user?.role} Access</p>
            </div>
            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-emerald-950 text-emerald-400 border border-emerald-800">
              Account Status: Verified & Active
            </span>
          </div>

          <div className="space-y-3 pt-4 border-t border-zinc-800">
            <div className="flex items-center gap-3 text-zinc-300">
              <Mail className="w-4 h-4 text-red-500 shrink-0" />
              <span className="truncate">{user?.email}</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-300">
              <Phone className="w-4 h-4 text-red-500 shrink-0" />
              <span>+1 (305) 555-0199</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-300">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" />
              <span>Miami HQ • Biscayne Hub</span>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800 space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Download Verified Documents</h4>
            <button
              onClick={() => showToast('Membership Agreement Exported', 'Downloaded signed contract.')}
              className="w-full p-2.5 rounded-xl bg-black/60 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 flex items-center justify-between transition-colors"
            >
              <span>Signed Membership Agreement</span>
              <Download className="w-3.5 h-3.5 text-zinc-400" />
            </button>
            <button
              onClick={() => showToast('Insurance Certificate Exported', 'Downloaded $5M umbrella policy.')}
              className="w-full p-2.5 rounded-xl bg-black/60 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 flex items-center justify-between transition-colors"
            >
              <span>$5M Umbrella Insurance Certificate</span>
              <Download className="w-3.5 h-3.5 text-zinc-400" />
            </button>
          </div>
        </div>

        {/* Right Active Garage & Driving Stats */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider border-b border-zinc-800 pb-3 flex items-center gap-2">
              <Car className="w-4 h-4 text-red-500" />
              <span>Current Active Garage Reservation</span>
            </h3>

            <div className="p-4 rounded-xl bg-black/60 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase">Assigned Asset</p>
                <p className="font-bold text-white text-base">2023 Ferrari SF90 Stradale</p>
                <p className="text-xs text-zinc-400 mt-0.5">Pickup: Tomorrow at 09:00 AM • Miami HQ</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                Staged for Delivery
              </span>
            </div>
          </div>

          {/* Driving History Stats */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4 text-xs">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider border-b border-zinc-800 pb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-red-500" />
              <span>Driving History & Track Telemetry</span>
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-black/50 border border-zinc-800">
                <p className="text-[10px] text-zinc-500 font-bold uppercase">Total Club Drives</p>
                <p className="font-mono text-xl font-bold text-white">45 Events</p>
              </div>
              <div className="p-3 rounded-xl bg-black/50 border border-zinc-800">
                <p className="text-[10px] text-zinc-500 font-bold uppercase">Annual Miles</p>
                <p className="font-mono text-xl font-bold text-white">8,500 / 12,000</p>
              </div>
              <div className="p-3 rounded-xl bg-black/50 border border-zinc-800">
                <p className="text-[10px] text-zinc-500 font-bold uppercase">Track Days</p>
                <p className="font-mono text-xl font-bold text-red-400">12 Days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
