import React from 'react';
import { MOCK_VEHICLES } from '../../constants/mockData';
import { Link } from 'react-router-dom';
import { Car, Zap, Shield, ArrowRight } from 'lucide-react';

export const WebsiteFleet: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest">PUBLIC SHOWROOM</span>
        <h1 className="text-4xl font-extrabold font-heading text-white uppercase">THE SUPERCAR CATALOGUE</h1>
        <p className="text-xs text-zinc-400">
          Our meticulously maintained collection of tier-1 exotic performance vehicles available to club members.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_VEHICLES.map((vehicle) => (
          <div key={vehicle.id} className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between">
            <div className="relative h-60 bg-black">
              <img src={vehicle.imageUrl} alt={vehicle.model} className="w-full h-full object-cover" />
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
                  <p className="text-zinc-500 text-[9px] font-bold uppercase">HORSEPOWER</p>
                  <p className="font-semibold text-zinc-200">{vehicle.hp} HP</p>
                </div>
                <div>
                  <p className="text-zinc-500 text-[9px] font-bold uppercase">0-60 MPH</p>
                  <p className="font-semibold text-zinc-200">{vehicle.zeroToSixty}</p>
                </div>
                <div>
                  <p className="text-zinc-500 text-[9px] font-bold uppercase">TOP SPEED</p>
                  <p className="font-semibold text-zinc-200">{vehicle.topSpeed}</p>
                </div>
              </div>

              <Link
                to="/membership"
                className="w-full block text-center py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors"
              >
                Apply To Drive
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
