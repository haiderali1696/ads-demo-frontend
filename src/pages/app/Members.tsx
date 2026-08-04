import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Search, Filter, ShieldCheck, Download, Activity, Gauge, Car, FileText, X, ArrowRight } from 'lucide-react';
import { MOCK_MEMBERS } from '../../constants/mockData';
import { Member, MembershipTier } from '../../types';
import { useToast } from '../../contexts/ToastContext';

export const Members: React.FC = () => {
  const { showToast } = useToast();
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMemberDossier, setActiveMemberDossier] = useState<Member | null>(null);

  const tiers = ['All', 'Executive', 'Platinum', 'Black', 'Founder'];

  const filteredMembers = MOCK_MEMBERS.filter((m) => {
    const matchesTier = selectedTier === 'All' || m.tier === selectedTier;
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tier.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTier && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Member Roster & Profiles</h2>
          <p className="text-xs text-zinc-400">Exclusive membership roster, driving dossiers, and live telemetry logs.</p>
        </div>

        {/* Tier Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {tiers.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTier(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedTier === t
                  ? 'bg-red-600 text-white shadow-lg shadow-red-950/50'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-xs">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Search member roster by name, tier, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-zinc-200 placeholder-zinc-500 focus:outline-none"
        />
      </div>

      {/* Roster Cards Grid (Matches Screen 4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="bg-zinc-900/90 border border-zinc-800 hover:border-red-600/60 rounded-2xl p-5 shadow-xl transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start gap-3">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-red-600/50"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base text-white truncate">{member.name}</h3>
                <span className="inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-red-950 text-red-400 border border-red-900/60">
                  {member.tier}
                </span>
              </div>
            </div>

            <div className="space-y-2 py-2 border-y border-zinc-800/80 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 font-bold uppercase flex items-center gap-1">
                  <Car className="w-3.5 h-3.5 text-red-500" /> DRIVING HISTORY:
                </span>
                <span className="font-semibold text-zinc-200">{member.drivingHistory.totalEvents} EVENTS</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 font-bold uppercase">MEMBER SINCE:</span>
                <span className="font-semibold text-zinc-200">{member.memberSince}</span>
              </div>
            </div>

            <button
              onClick={() => setActiveMemberDossier(member)}
              className="w-full py-2.5 bg-zinc-800 hover:bg-red-600 hover:text-white text-zinc-200 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <span>VIEW DOSSIER</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Member Profile Dossier Drawer (Matches Screen 11) */}
      <AnimatePresence>
        {activeMemberDossier && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-xl h-full bg-zinc-950 border-l border-zinc-800 p-6 overflow-y-auto space-y-6 text-zinc-100 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-red-500" />
                    <h3 className="font-bold font-heading text-lg text-white">Member Profile Dossier</h3>
                  </div>
                  <button onClick={() => setActiveMemberDossier(null)} className="p-1 rounded-lg text-zinc-400 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Profile Header */}
                <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center gap-4">
                  <img src={activeMemberDossier.avatar} alt={activeMemberDossier.name} className="w-20 h-20 rounded-2xl object-cover ring-2 ring-red-600" />
                  <div>
                    <h4 className="text-xl font-bold font-heading text-white">{activeMemberDossier.name}</h4>
                    <p className="text-xs text-red-400 font-semibold">{activeMemberDossier.tier} Tier Member</p>
                    <p className="text-[11px] text-zinc-400 mt-1">{activeMemberDossier.email} • {activeMemberDossier.phone}</p>
                  </div>
                </div>

                {/* Live Telemetry Logs */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
                    <span>Live Telemetry Logs</span>
                    <span className="text-emerald-400 text-[10px] font-mono">Last Drive: {activeMemberDossier.drivingHistory.lastDriveDate}</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-black/50 border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">Current Speed</p>
                      <p className="font-mono text-lg font-bold text-white">0 mph</p>
                    </div>
                    <div className="p-3 rounded-lg bg-black/50 border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">Engine Temp</p>
                      <p className="font-mono text-lg font-bold text-emerald-400">Optimal</p>
                    </div>
                  </div>
                </div>

                {/* Historical Mileage Meters */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3 text-xs">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Historical Mileage Meters</h4>
                  <div>
                    <div className="flex justify-between text-[11px] text-zinc-300 mb-1">
                      <span>Annual Mileage</span>
                      <span className="font-mono font-bold text-white">{activeMemberDossier.drivingHistory.annualMileage.toLocaleString()} / {activeMemberDossier.drivingHistory.allowedMileage.toLocaleString()} miles</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-red-600 h-full rounded-full"
                        style={{ width: `${(activeMemberDossier.drivingHistory.annualMileage / activeMemberDossier.drivingHistory.allowedMileage) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="pt-2 flex justify-between text-[11px] text-zinc-400">
                    <span>Total Club Mileage:</span>
                    <span className="font-mono font-bold text-zinc-200">{activeMemberDossier.drivingHistory.totalClubMileage.toLocaleString()} miles</span>
                  </div>
                </div>

                {/* Active Garage Reservation */}
                {activeMemberDossier.currentVehicleName && (
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs space-y-1">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase">Active Garage Reservation</p>
                    <p className="font-bold text-white text-sm">{activeMemberDossier.currentVehicleName}</p>
                    <p className="text-[11px] text-emerald-400 font-medium">Status: Staged at Miami HQ</p>
                  </div>
                )}

                {/* Quick Documents Downloads */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Legal & Insurance Verification</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => showToast('Document Downloaded', 'Custom Driving Record PDF exported.')}
                      className="w-full p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-200 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-red-500" />
                        <span>Custom Driving Record</span>
                      </div>
                      <Download className="w-4 h-4 text-zinc-400" />
                    </button>
                    <button
                      onClick={() => showToast('Document Downloaded', 'Insurance Policy PDF exported.')}
                      className="w-full p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-200 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        <span>Insurance Policy ($5M Umbrella)</span>
                      </div>
                      <Download className="w-4 h-4 text-zinc-400" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800">
                <button
                  onClick={() => {
                    showToast('Member Record Updated', 'Saved changes to dossier.');
                    setActiveMemberDossier(null);
                  }}
                  className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  Close Dossier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
