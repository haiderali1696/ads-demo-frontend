import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ADCLogo } from '../../components/ui/ADCLogo';
import { MOCK_VEHICLES, MOCK_MEMBERSHIP_TIERS } from '../../constants/mockData';
import { ShieldCheck, ArrowRight, Star, Car, Cpu, CheckCircle2, ChevronRight, Award, Zap } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Banner */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-black overflow-hidden px-6 pt-12">
        {/* Background Image with Dark Vignette */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=2000"
            alt="Ferrari Supercar"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-black/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/90 border border-zinc-800 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-red-500 shadow-2xl"
          >
            <Zap className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span>EXCLUSIVELY FOR CONNOISSEURS & EXECUTIVES</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-60 md:text-7xl font-extrabold font-heading text-white uppercase tracking-tight leading-[1.05]"
          >
            DRIVE IT. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-red-600">
              DON'T OWN IT.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Access the world's most desired tier-1 supercars without depreciation, maintenance, or storage friction.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              to="/membership"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-2xl shadow-red-950/80 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Apply For Membership</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/fleet"
              className="w-full sm:w-auto px-8 py-4 bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
            >
              Explore Supercar Fleet
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Supercar Fleet Preview */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest block mb-1">THE GARAGE</span>
            <h2 className="text-3xl font-extrabold font-heading text-white uppercase">TIER-1 SUPERCAR FLEET</h2>
          </div>
          <Link to="/fleet" className="text-xs font-bold text-red-500 hover:text-red-400 uppercase tracking-wider flex items-center gap-1">
            <span>View Complete Catalogue ({MOCK_VEHICLES.length} Assets)</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_VEHICLES.slice(0, 3).map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-red-600/60 transition-all"
            >
              <div className="relative h-60 bg-black overflow-hidden">
                <img
                  src={vehicle.imageUrl}
                  alt={vehicle.model}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-zinc-300 border border-zinc-800">
                  {vehicle.dailyRatePoints} Pts/Day
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold font-heading text-white">{vehicle.make} {vehicle.model}</h3>
                  <p className="text-xs text-zinc-400">{vehicle.colorName} • {vehicle.year}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-800/80 text-xs">
                  <div>
                    <p className="text-zinc-500 text-[9px] font-bold uppercase">HP</p>
                    <p className="font-semibold text-zinc-200">{vehicle.hp} HP</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-[9px] font-bold uppercase">0-60 MPH</p>
                    <p className="font-semibold text-zinc-200">{vehicle.zeroToSixty}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-[9px] font-bold uppercase">SPEED</p>
                    <p className="font-semibold text-zinc-200">{vehicle.topSpeed}</p>
                  </div>
                </div>

                <Link
                  to="/membership"
                  className="w-full block text-center py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors"
                >
                  Reserve Asset
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Membership Tiers Overview */}
      <section className="bg-zinc-950 border-y border-zinc-900 py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest">MEMBERSHIP TIERS</span>
            <h2 className="text-3xl font-extrabold font-heading text-white uppercase">TAILORED ACCESS LEVEL</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Every tier provides guaranteed access to our luxury fleet, zero maintenance overhead, and white-glove delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_MEMBERSHIP_TIERS.map((tier) => (
              <div
                key={tier.tier}
                className="bg-zinc-900/90 border border-zinc-800 hover:border-red-600/60 rounded-2xl p-6 shadow-2xl flex flex-col justify-between space-y-6 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <h3 className="font-bold font-heading text-lg text-white">{tier.name}</h3>
                    <span className="text-[10px] font-bold uppercase text-red-400 bg-red-950/60 px-2.5 py-0.5 rounded-full border border-red-900/50">
                      {tier.tier}
                    </span>
                  </div>

                  <div>
                    <p className="text-2xl font-extrabold font-heading text-white">${tier.annualFee.toLocaleString()}</p>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Annual Membership Fee</p>
                  </div>

                  <div className="p-3 rounded-xl bg-black/60 border border-zinc-800 text-xs">
                    <p className="text-red-400 font-bold font-mono text-sm">{tier.monthlyPoints.toLocaleString()} Points/Month</p>
                    <p className="text-zinc-500 text-[10px]">{tier.allowedDrivingDays} Days driving capacity</p>
                  </div>

                  <div className="space-y-2 text-xs">
                    {tier.perks.map((perk, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/membership"
                  className="w-full text-center py-3 bg-zinc-800 hover:bg-red-600 text-zinc-200 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
                >
                  Apply For Tier
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
