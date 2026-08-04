import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const WebsiteFAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does the points allocation system work?',
      a: 'Each membership tier includes a monthly allotment of points. Supercars require varying point amounts depending on the asset category (e.g., Ferrari SF90 is 2,500 pts/day, Porsche GT3 RS is 1,800 pts/day). Unused points roll over for up to 60 days.'
    },
    {
      q: 'What insurance coverage is included?',
      a: 'All club drives are backed by our $5,000,000 comprehensive umbrella policy. Members need only maintain a standard active personal auto insurance policy.'
    },
    {
      q: 'Can I bring vehicles to private track days?',
      a: 'Yes. Track days are permitted for designated performance vehicles (e.g., Porsche GT3 RS, Ferrari SF90) at official club track events with certified instructors.'
    },
    {
      q: 'How are vehicle deliveries managed?',
      a: 'Our Road Crew delivers vehicles via enclosed hydraulic trailers directly to your home, office, or private airport terminal.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest">KNOWLEDGE BASE</span>
        <h1 className="text-3xl font-extrabold font-heading text-white uppercase">FREQUENTLY ASKED QUESTIONS</h1>
      </div>

      <div className="space-y-4 text-xs">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full p-4 text-left font-bold text-white flex items-center justify-between hover:bg-zinc-800/50 transition-colors"
            >
              <span>{faq.q}</span>
              {openIdx === idx ? <ChevronUp className="w-4 h-4 text-red-500" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
            </button>
            {openIdx === idx && (
              <div className="p-4 pt-0 text-zinc-400 leading-relaxed border-t border-zinc-800/60">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
