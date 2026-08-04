import React from 'react';
import { Truck, ShieldCheck, Flag, Plane, Star, Headphones } from 'lucide-react';

export const WebsiteServices: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest">WHITE-GLOVE CONCIERGE</span>
        <h1 className="text-4xl font-extrabold font-heading text-white uppercase">EXCLUSIVE CLUB SERVICES</h1>
        <p className="text-xs text-zinc-400">
          Tailored logistics and bespoke automotive experiences executed by our dedicated Road Crew.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-3">
          <Truck className="w-8 h-8 text-red-500" />
          <h3 className="font-bold text-base text-white font-heading">Enclosed Transporter Delivery</h3>
          <p className="text-zinc-400 leading-relaxed">
            Your requested vehicle is delivered directly to your residence, estate, or private airfield via custom hydraulic enclosed trailers.
          </p>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-3">
          <Flag className="w-8 h-8 text-red-500" />
          <h3 className="font-bold text-base text-white font-heading">Private Track Days & Instruction</h3>
          <p className="text-zinc-400 leading-relaxed">
            Complimentary access to private club track days at Homestead-Miami, Laguna Seca, and Pocono Raceway with professional instruction.
          </p>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-3">
          <Plane className="w-8 h-8 text-red-500" />
          <h3 className="font-bold text-base text-white font-heading">Private Airfield Staging</h3>
          <p className="text-zinc-400 leading-relaxed">
            Touch down at Opa-Locka Executive, Van Nuys, or Teterboro to find your selected supercar climate-controlled on the tarmac.
          </p>
        </div>
      </div>
    </div>
  );
};
