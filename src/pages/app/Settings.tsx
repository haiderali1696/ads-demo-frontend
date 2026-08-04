import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Users,
  Sliders,
  Bell,
  Shield,
  Save,
  Globe,
  Sun,
  Lock,
  Key,
  CheckCircle,
  Smartphone
} from 'lucide-react';
import { MOCK_TEAM_MEMBERS, MOCK_WORKSPACE_SETTINGS } from '../../constants/mockData';
import { useToast } from '../../contexts/ToastContext';
import { ThemeToggle } from '../../components/ui/ThemeToggle';

export const Settings: React.FC = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'general' | 'appearance' | 'notifications' | 'security' | 'team'>('general');
  const [teamMembers, setTeamMembers] = useState(MOCK_TEAM_MEMBERS);
  const [brandName, setBrandName] = useState(MOCK_WORKSPACE_SETTINGS.brandName);
  const [brandColor, setBrandColor] = useState(MOCK_WORKSPACE_SETTINGS.brandColorHex);
  const [publicShowroom, setPublicShowroom] = useState(MOCK_WORKSPACE_SETTINGS.enablePublicShowroom);

  // Preference states
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [telemetryAlerts, setTelemetryAlerts] = useState(true);
  const [language, setLanguage] = useState('English (US)');
  const [timezone, setTimezone] = useState('America/New_York (EST)');
  const [twoFactor, setTwoFactor] = useState(true);

  const toggleMemberStatus = (id: string) => {
    setTeamMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: !m.status } : m))
    );
    showToast('Role Status Updated', 'Team member access permission toggled.');
  };

  const handleSaveWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Settings Saved', 'Workspace configuration parameters updated successfully.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold font-heading text-white">System Settings & Governance</h2>
        <p className="text-xs text-zinc-400">Configure global enterprise parameters, appearance, notifications, security, and staff access.</p>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-2 overflow-x-auto text-xs">
        <button
          onClick={() => setActiveTab('general')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeTab === 'general'
              ? 'bg-red-600 text-white shadow-md'
              : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>General Workspace</span>
        </button>

        <button
          onClick={() => setActiveTab('appearance')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeTab === 'appearance'
              ? 'bg-red-600 text-white shadow-md'
              : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
          }`}
        >
          <Sun className="w-4 h-4" />
          <span>Appearance & Theme</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeTab === 'notifications'
              ? 'bg-red-600 text-white shadow-md'
              : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Notifications</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeTab === 'security'
              ? 'bg-red-600 text-white shadow-md'
              : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Security & Auth</span>
        </button>

        <button
          onClick={() => setActiveTab('team')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
            activeTab === 'team'
              ? 'bg-red-600 text-white shadow-md'
              : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Team & Roles</span>
        </button>
      </div>

      {/* Tab Panels */}
      <form onSubmit={handleSaveWorkspace} className="space-y-6">
        {activeTab === 'general' && (
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-5">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider border-b border-zinc-800 pb-3 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-red-500" />
              <span>General Enterprise Parameters</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Enterprise Brand Name</label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Primary Accent Color Hex</label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={brandColor}
                    onChange={(e) => setBrandColor(e.target.value)}
                    className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-200 font-mono focus:outline-none focus:border-red-600"
                  />
                  <div className="w-9 h-9 rounded-xl shadow border border-zinc-700 shrink-0" style={{ backgroundColor: brandColor }} />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Primary Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
                >
                  <option value="English (US)">English (US)</option>
                  <option value="English (UK)">English (UK)</option>
                  <option value="German">German (Deutsch)</option>
                  <option value="French">French (Français)</option>
                  <option value="Japanese">Japanese (日本語)</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Operating Timezone</label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
                >
                  <option value="America/New_York (EST)">Eastern Time (US & Canada)</option>
                  <option value="America/Los_Angeles (PST)">Pacific Time (US & Canada)</option>
                  <option value="Europe/London (GMT)">Greenwich Mean Time (London)</option>
                  <option value="Europe/Paris (CET)">Central European Time</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-white">Enable Public Showroom</p>
                <p className="text-[10px] text-zinc-500">Allow non-members to view live vehicle catalogue</p>
              </div>
              <button
                type="button"
                onClick={() => setPublicShowroom(!publicShowroom)}
                className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                  publicShowroom ? 'bg-red-600 justify-end' : 'bg-zinc-800 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-5">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider border-b border-zinc-800 pb-3 flex items-center gap-2">
              <Sun className="w-4 h-4 text-red-500" />
              <span>Appearance & Color Themes</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">Active Theme Mode</h4>
                  <p className="text-zinc-400 text-xs mt-0.5">
                    Switch between sleek Executive Dark atmosphere and crisp White theme.
                  </p>
                </div>
                <ThemeToggle showLabel variant="pill" />
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-white text-xs">Visual Contrast & Micro-Animations</h4>
                <p className="text-zinc-400 text-[11px]">
                  High-contrast telemetry gauges, smooth transitions, and glowing indicator accents.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-5 text-xs">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider border-b border-zinc-800 pb-3 flex items-center gap-2">
              <Bell className="w-4 h-4 text-red-500" />
              <span>Notification Preferences</span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <div>
                  <p className="font-bold text-white">Email Dispatch Briefings</p>
                  <p className="text-[11px] text-zinc-400">Receive instant email copies for reservation approvals and staging alerts</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEmailAlerts(!emailAlerts)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                    emailAlerts ? 'bg-red-600 justify-end' : 'bg-zinc-800 justify-start'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <div>
                  <p className="font-bold text-white">SMS Telemetry & Emergency Flags</p>
                  <p className="text-[11px] text-zinc-400">Receive SMS notifications for high-priority telemetry alerts and Road Crew dispatches</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSmsAlerts(!smsAlerts)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                    smsAlerts ? 'bg-red-600 justify-end' : 'bg-zinc-800 justify-start'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <div>
                  <p className="font-bold text-white">Vehicle Health Monitoring</p>
                  <p className="text-[11px] text-zinc-400">Alert Road Crew when tire pressure or brake fluid drops below 85%</p>
                </div>
                <button
                  type="button"
                  onClick={() => setTelemetryAlerts(!telemetryAlerts)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                    telemetryAlerts ? 'bg-red-600 justify-end' : 'bg-zinc-800 justify-start'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-5 text-xs">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider border-b border-zinc-800 pb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-red-500" />
              <span>Security Governance & Credentials</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="flex items-center gap-2 font-bold text-white text-xs">
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <span>Two-Factor Authentication (2FA)</span>
                </div>
                <p className="text-[11px] text-zinc-400">
                  Enforce hardware security key or TOTP authenticator app for staff logins.
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase font-semibold">Status: Enforced</span>
                  <button
                    type="button"
                    onClick={() => setTwoFactor(!twoFactor)}
                    className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-[10px] font-semibold"
                  >
                    Configure
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="flex items-center gap-2 font-bold text-white text-xs">
                  <Lock className="w-4 h-4 text-amber-400" />
                  <span>Session Timeout & Inactivity</span>
                </div>
                <p className="text-[11px] text-zinc-400">
                  Automatically lock inactive sessions after 15 minutes of inactivity.
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                  <span className="text-[10px] font-mono text-zinc-400">15 min window</span>
                  <span className="text-[10px] font-semibold text-emerald-400">ACTIVE</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider flex items-center gap-2">
                <Users className="w-4 h-4 text-red-500" />
                <span>Team Access & Permission Hierarchy</span>
              </h3>
              <span className="text-[10px] text-zinc-500">{teamMembers.length} Active Staff</span>
            </div>

            <div className="divide-y divide-zinc-800/80 text-xs">
              {teamMembers.map((m) => (
                <div key={m.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-xl object-cover ring-1 ring-zinc-800" />
                    <div>
                      <p className="font-bold text-white">{m.name}</p>
                      <p className="text-[10px] text-zinc-500">{m.email} • <span className="text-red-400 font-semibold">{m.role}</span></p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      m.status ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-zinc-800 text-zinc-500'
                    }`}>
                      {m.status ? 'Active' : 'Disabled'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleMemberStatus(m.id)}
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
                    >
                      <Shield className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save System Parameters</span>
          </button>
        </div>
      </form>
    </div>
  );
};
