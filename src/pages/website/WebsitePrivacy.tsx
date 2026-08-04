import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const WebsitePrivacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-6 text-xs text-zinc-300 leading-relaxed">
      <div className="border-b border-zinc-800 pb-4">
        <h1 className="text-3xl font-extrabold font-heading text-white uppercase">PRIVACY POLICY</h1>
        <p className="text-zinc-500 mt-1">Effective Date: October 2024 • Anderson Drive Club Legal Governance</p>
      </div>

      <p>
        At Anderson Drive Club ("ADC"), we treat your personal information with the highest degree of confidentiality and encryption. This Privacy Policy details how we collect, store, and safeguard data across our web applications, mobile platforms, and vehicle telemetry hardware.
      </p>

      <h3 className="text-sm font-bold text-white uppercase">1. Information Collection</h3>
      <p>
        We collect identity verification data (government photo ID, driving history), financial transaction details, and telemetry metrics (GPS location logs, speed data during active reservations).
      </p>

      <h3 className="text-sm font-bold text-white uppercase">2. Vehicle Telemetry Usage</h3>
      <p>
        Telemetry data is collected solely for vehicle diagnostic maintenance, safety monitoring, and insurance compliance. We do not sell or monetize member movement data to third parties.
      </p>
    </div>
  );
};
