import React from 'react';
import { ShieldCheck, MapPin, Award, Users, Trophy } from 'lucide-react';
import { ADCLogo } from '../../components/ui/ADCLogo';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-20">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <ADCLogo size="lg" variant="dark" className="mx-auto" />
        <h1 className="text-4xl font-extrabold font-heading text-white uppercase tracking-tight pt-4">
          REDEFINING LUXURY AUTOMOTIVE OWNERSHIP
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed font-light">
          Founded in Miami in 2020, Anderson Drive Club was established with a singular vision: to eliminate the heavy friction, depreciation, and maintenance burdens of traditional supercar ownership.
        </p>
      </div>

      {/* Grid Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-3">
          <div className="p-3 rounded-xl bg-red-950/40 text-red-500 w-fit border border-red-900/40">
            <Trophy className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-white font-heading">The Supercar Fleet</h3>
          <p className="text-zinc-400 leading-relaxed">
            Our garage features strictly tier-1 performance vehicles — including Ferrari SF90 Stradale, Lamborghini Aventador SVJ, McLaren 720S, and Bugatti Pur Sport.
          </p>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-3">
          <div className="p-3 rounded-xl bg-emerald-950/40 text-emerald-500 w-fit border border-emerald-900/40">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-white font-heading">White-Glove Concierge</h3>
          <p className="text-zinc-400 leading-relaxed">
            From enclosed transporter delivery to your private jet terminal to pre-set track day instructor accompaniment, our road crew handles every detail.
          </p>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 space-y-3">
          <div className="p-3 rounded-xl bg-blue-950/40 text-blue-500 w-fit border border-blue-900/40">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-white font-heading">Exclusive Community</h3>
          <p className="text-zinc-400 leading-relaxed">
            Our limited membership roster ensures low vehicle-to-member ratios, guaranteed weekend availability, and private club rallies across North America.
          </p>
        </div>
      </div>

      {/* Club Headquarters */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-8 space-y-6">
        <h2 className="text-2xl font-bold font-heading text-white uppercase tracking-wider">Club Hub Locations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="p-4 rounded-xl bg-black/60 border border-zinc-800 space-y-2">
            <div className="flex items-center gap-2 text-red-500 font-bold">
              <MapPin className="w-4 h-4" />
              <span>Miami Headquarters</span>
            </div>
            <p className="text-zinc-300">300 Biscayne Blvd Way, Miami, FL 33131</p>
            <p className="text-zinc-500 text-[10px]">Primary Staging Lounge & Track Telemetry Center</p>
          </div>

          <div className="p-4 rounded-xl bg-black/60 border border-zinc-800 space-y-2">
            <div className="flex items-center gap-2 text-red-500 font-bold">
              <MapPin className="w-4 h-4" />
              <span>Beverly Hills Lounge</span>
            </div>
            <p className="text-zinc-300">9600 Wilshire Blvd, Beverly Hills, CA 90212</p>
            <p className="text-zinc-500 text-[10px]">West Coast Fleet Hub & Member Lounge</p>
          </div>

          <div className="p-4 rounded-xl bg-black/60 border border-zinc-800 space-y-2">
            <div className="flex items-center gap-2 text-red-500 font-bold">
              <MapPin className="w-4 h-4" />
              <span>New York City Hub</span>
            </div>
            <p className="text-zinc-300">Hudson Yards Garage, New York, NY 10001</p>
            <p className="text-zinc-500 text-[10px]">East Coast Executive Staging Hub</p>
          </div>
        </div>
      </div>
    </div>
  );
};
