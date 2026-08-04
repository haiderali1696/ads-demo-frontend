import React from 'react';

export const WebsiteTerms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-6 text-xs text-zinc-300 leading-relaxed">
      <div className="border-b border-zinc-800 pb-4">
        <h1 className="text-3xl font-extrabold font-heading text-white uppercase">TERMS OF SERVICE & BYLAWS</h1>
        <p className="text-zinc-500 mt-1">Anderson Drive Club Member Governance Agreement</p>
      </div>

      <p>
        By accessing the Anderson Drive Club application, reserving vehicles, or subscribing to membership tiers, you agree to comply with all club bylaws, speed regulations, and track usage protocols.
      </p>

      <h3 className="text-sm font-bold text-white uppercase">1. Vehicle Care & Operations</h3>
      <p>
        Members are responsible for maintaining reasonable care during vehicle operations. Vehicles must be returned to designated Road Crew drop-off hubs at agreed times.
      </p>

      <h3 className="text-sm font-bold text-white uppercase">2. Point Expiration & Rules</h3>
      <p>
        Points allocated under monthly membership tiers carry over for up to 60 days. Unused points beyond 60 days expire automatically.
      </p>
    </div>
  );
};
