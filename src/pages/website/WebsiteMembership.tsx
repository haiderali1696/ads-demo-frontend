import React, { useState } from 'react';
import { MOCK_MEMBERSHIP_TIERS } from '../../constants/mockData';
import { CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

export const WebsiteMembership: React.FC = () => {
  const { showToast } = useToast();
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [selectedTier, setSelectedTier] = useState('Executive');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Application Received', 'Our Membership Committee will review your dossier within 24 hours.');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest">MEMBERSHIP ACCESS</span>
        <h1 className="text-4xl font-extrabold font-heading text-white uppercase">APPLY FOR ACCESS</h1>
        <p className="text-xs text-zinc-400">
          Anderson Drive Club operates on a strictly capped membership model to preserve optimal vehicle availability.
        </p>
      </div>

      {/* Tier Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_MEMBERSHIP_TIERS.map((tier) => (
          <div key={tier.tier} className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="font-bold font-heading text-lg text-white">{tier.name}</h3>
              <span className="text-[10px] font-bold uppercase text-red-400 bg-red-950 px-2.5 py-0.5 rounded-full border border-red-900">
                {tier.tier}
              </span>
            </div>

            <div>
              <p className="text-2xl font-extrabold font-heading text-white">${tier.annualFee.toLocaleString()}</p>
              <p className="text-[10px] text-zinc-500 uppercase font-semibold">Annual Dues</p>
            </div>

            <div className="p-3 rounded-xl bg-black/60 border border-zinc-800 text-xs">
              <p className="text-red-400 font-bold font-mono">{tier.monthlyPoints.toLocaleString()} Points / Month</p>
            </div>

            <div className="space-y-2 text-xs">
              {tier.perks.map((p, idx) => (
                <div key={idx} className="flex items-start gap-2 text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Application Form */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl space-y-6">
        <h3 className="text-xl font-bold font-heading text-white uppercase text-center">Membership Dossier Application</h3>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-900 text-center space-y-2">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-bold text-white">Dossier Submitted Successfully</h4>
            <p className="text-xs text-zinc-300">A Senior Membership Director will reach out shortly for background verification.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Full Legal Name</label>
              <input
                type="text"
                required
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="e.g. Johnathan Smith, Esq."
                className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-red-600"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Corporate Email Address</label>
              <input
                type="email"
                required
                value={applicantEmail}
                onChange={(e) => setApplicantEmail(e.target.value)}
                placeholder="e.g. jsmith@executive.com"
                className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-red-600"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-semibold mb-1 uppercase tracking-wider">Desired Membership Tier</label>
              <select
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
              >
                <option value="Executive">Executive Tier ($35,000/yr)</option>
                <option value="Platinum">Platinum Tier ($65,000/yr)</option>
                <option value="Black">Black Card Tier ($120,000/yr)</option>
                <option value="Founder">Founder's Circle ($250,000/yr)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <span>Submit Confidential Application</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
