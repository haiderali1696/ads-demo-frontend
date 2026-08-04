import React from 'react';
import { ShieldCheck, Lock, Server, Key, Terminal, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

export const Administration: React.FC = () => {
  const { showToast } = useToast();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">System Administration & Governance</h2>
          <p className="text-xs text-zinc-400">Enterprise authentication control, audit trails, and security governance.</p>
        </div>

        <button
          onClick={() => showToast('Audit Export Triggered', 'Encrypted audit logs generated.')}
          className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors"
        >
          Export System Audit
        </button>
      </div>

      {/* Grid Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="p-2.5 rounded-xl bg-red-950/40 text-red-500 w-fit border border-red-900/40">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-white uppercase tracking-wider">Authentication & Tokens</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            REST Web API JWT token policies, OAuth2 multi-tenant scopes, and role permissions.
          </p>
          <div className="pt-2">
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/50 px-2 py-1 rounded border border-emerald-900">
              JWT Policy: Active (24h Expiry)
            </span>
          </div>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="p-2.5 rounded-xl bg-blue-950/40 text-blue-500 w-fit border border-blue-900/40">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-white uppercase tracking-wider">REST API Endpoints</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Centralized service layer bindings. Zero backend modifications; pure contract client layer.
          </p>
          <div className="pt-2">
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/50 px-2 py-1 rounded border border-emerald-900">
              API Status: 100% Operational
            </span>
          </div>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="p-2.5 rounded-xl bg-purple-950/40 text-purple-500 w-fit border border-purple-900/40">
            <Key className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-white uppercase tracking-wider">AI Provider Abstraction</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Plug-and-play AI connector supporting Gemini, Grok, and DeepSeek model endpoints.
          </p>
          <div className="pt-2">
            <span className="text-[10px] font-mono text-purple-400 bg-purple-950/50 px-2 py-1 rounded border border-purple-900">
              Provider: Gemini Active
            </span>
          </div>
        </div>
      </div>

      {/* Security Audit Trail Table */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-red-500" />
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Live System Audit Log</h3>
          </div>
          <span className="text-xs text-zinc-500 font-mono">Encrypted Audit Feed</span>
        </div>

        <div className="divide-y divide-zinc-800/80 text-xs">
          {[
            { time: '10:42:15 AM', user: 'Administrator (John Smith)', action: 'Updated Workspace Brand Hex to #C4122A', ip: '192.168.1.104' },
            { time: '09:15:02 AM', user: 'Location Manager (Sarah Chen)', action: 'Dispatched Ferrari SF90 Stradale to Miami HQ', ip: '192.168.1.112' },
            { time: '08:30:45 AM', user: 'Road Crew (Marcus Vance)', action: 'Completed 100-Point Inspection on Porsche 911 GT3 RS', ip: '192.168.1.155' },
            { time: '07:00:10 AM', user: 'System Service Layer', action: 'Synchronized Mock Telemetry Services with Local Cache', ip: '127.0.0.1' }
          ].map((log, idx) => (
            <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-zinc-200">{log.action}</p>
                <p className="text-[10px] text-zinc-500">Initiated by: {log.user}</p>
              </div>
              <div className="text-right font-mono text-[10px] text-zinc-400">
                <p>{log.time}</p>
                <p className="text-zinc-600">{log.ip}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
