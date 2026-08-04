import React from 'react';
import { Cpu, ShieldCheck, Zap, Activity, Radio, Lock } from 'lucide-react';

export const WebsiteTechnology: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest">TELEMETRY & AI</span>
        <h1 className="text-4xl font-extrabold font-heading text-white uppercase">THE ADC TECH STACK</h1>
        <p className="text-xs text-zinc-400">
          State-of-the-art predictive telemetry and AI models monitoring fleet health, safety, and performance in real time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <Activity className="w-8 h-8 text-red-500" />
          <h3 className="font-bold text-lg text-white font-heading">Real-Time Predictive Telemetry</h3>
          <p className="text-zinc-400 leading-relaxed">
            Every supercar in the Anderson Drive Club garage is wired with encrypted OBD-II telemetry modules measuring fluid temperatures, tire pressure PSI, brake lining wear, and engine RPM envelopes.
          </p>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <Cpu className="w-8 h-8 text-red-500" />
          <h3 className="font-bold text-lg text-white font-heading">AI Multi-Model Abstraction</h3>
          <p className="text-zinc-400 leading-relaxed">
            Our platform features an AI service layer connecting Grok, Gemini, and DeepSeek for automated fleet allocation, member route curation, and maintenance forecasts.
          </p>
        </div>
      </div>
    </div>
  );
};
