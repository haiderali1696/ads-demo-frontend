import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Car,
  Users,
  Calendar,
  LayoutDashboard,
  Settings,
  Shield,
  BarChart3,
  Wrench,
  User,
  ArrowRight,
  X
} from 'lucide-react';
import { MOCK_VEHICLES, MOCK_MEMBERS, MOCK_RESERVATIONS } from '../../constants/mockData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  // Handle keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const pageResults = [
    { title: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard, category: 'Pages' },
    { title: 'Fleet Management', path: '/app/fleet', icon: Car, category: 'Pages' },
    { title: 'Reservations', path: '/app/reservations', icon: Calendar, category: 'Pages' },
    { title: 'Club Members', path: '/app/members', icon: Users, category: 'Pages' },
    { title: 'Operations & Telemetry', path: '/app/operations', icon: Wrench, category: 'Pages' },
    { title: 'Analytics & Revenue', path: '/app/analytics', icon: BarChart3, category: 'Pages' },
    { title: 'Administration & Staff', path: '/app/administration', icon: Shield, category: 'Pages' },
    { title: 'System Settings', path: '/app/settings', icon: Settings, category: 'Pages' },
    { title: 'User Profile', path: '/app/profile', icon: User, category: 'Pages' },
  ].filter((p) => p.title.toLowerCase().includes(trimmed) || 'pages'.includes(trimmed));

  const vehicleResults = MOCK_VEHICLES.filter(
    (v) =>
      v.make.toLowerCase().includes(trimmed) ||
      v.model.toLowerCase().includes(trimmed) ||
      v.category.toLowerCase().includes(trimmed) ||
      v.vin.toLowerCase().includes(trimmed)
  ).slice(0, 4).map((v) => ({
    title: `${v.year} ${v.make} ${v.model}`,
    subtitle: `${v.category} • ${v.location} • ${v.status}`,
    path: `/app/fleet?search=${encodeURIComponent(v.model)}`,
    icon: Car,
    category: 'Vehicles'
  }));

  const memberResults = MOCK_MEMBERS.filter(
    (m) =>
      m.name.toLowerCase().includes(trimmed) ||
      m.tier.toLowerCase().includes(trimmed) ||
      m.email.toLowerCase().includes(trimmed)
  ).slice(0, 4).map((m) => ({
    title: m.name,
    subtitle: `${m.tier} Tier • Member since ${m.memberSince} • ${m.status}`,
    path: `/app/members?search=${encodeURIComponent(m.name)}`,
    icon: Users,
    category: 'Members'
  }));

  const reservationResults = MOCK_RESERVATIONS.filter(
    (r) =>
      r.id.toLowerCase().includes(trimmed) ||
      r.memberName.toLowerCase().includes(trimmed) ||
      r.vehicleName.toLowerCase().includes(trimmed)
  ).slice(0, 4).map((r) => ({
    title: `${r.id} - ${r.vehicleName}`,
    subtitle: `Member: ${r.memberName} • Status: ${r.status}`,
    path: `/app/reservations?search=${encodeURIComponent(r.id)}`,
    icon: Calendar,
    category: 'Reservations'
  }));

  const allResults = [
    ...pageResults,
    ...vehicleResults,
    ...memberResults,
    ...reservationResults
  ];

  const handleSelect = (path: string) => {
    onClose();
    setQuery('');
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      {/* Background overlay click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Palette Card */}
      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10 animate-scaleUp">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-zinc-800/80 bg-zinc-900/60">
          <Search className="w-5 h-5 text-zinc-400 shrink-0 mr-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search vehicles, members, reservations, pages..."
            className="w-full bg-transparent text-white placeholder-zinc-500 text-sm focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-zinc-400 hover:text-white transition-colors mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold text-zinc-400 bg-zinc-900 border border-zinc-700 rounded-md">
            <span>ESC</span>
          </kbd>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-zinc-900">
          {allResults.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 text-xs">
              No results matching "<span className="text-zinc-300 font-medium">{query}</span>"
            </div>
          ) : (
            <div className="space-y-1">
              {allResults.map((item, idx) => {
                const IconComp = item.icon;
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={`${item.category}-${item.title}-${idx}`}
                    onClick={() => handleSelect(item.path)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all ${
                      isSelected
                        ? 'bg-red-600/10 border border-red-500/30 text-white'
                        : 'hover:bg-zinc-900/70 text-zinc-300 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-red-600 text-white' : 'bg-zinc-900 text-zinc-400'}`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-100 flex items-center gap-2">
                          <span>{item.title}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 uppercase font-mono tracking-wider">
                            {item.category}
                          </span>
                        </div>
                        {'subtitle' in item && item.subtitle && (
                          <div className="text-[11px] text-zinc-500">{item.subtitle}</div>
                        )}
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 text-zinc-600 transition-transform ${isSelected ? 'text-red-500 translate-x-0.5' : ''}`} />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/80 border-t border-zinc-800/80 text-[11px] text-zinc-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-zinc-800 border border-zinc-700 rounded text-[10px]">↑↓</kbd> navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-zinc-800 border border-zinc-700 rounded text-[10px]">↵</kbd> select
            </span>
          </div>
          <span className="text-zinc-500 font-mono">Anderson Drive Club OS</span>
        </div>
      </div>
    </div>
  );
};
