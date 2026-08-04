import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Car, SlidersHorizontal, Wrench, Shield, CheckCircle2, AlertCircle, X, Sparkles, ChevronRight } from 'lucide-react';
import { MOCK_VEHICLES } from '../../constants/mockData';
import { Vehicle, VehicleCategory, VehicleStatus } from '../../types';
import { useToast } from '../../contexts/ToastContext';
import { EmptyState } from '../../components/ui/EmptyState';

export const Fleet: React.FC = () => {
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const categories = ['All', 'Supercars', 'Grand Tourers', 'Luxury SUVs', 'Exotics', 'Hybrids'];

  const filteredVehicles = MOCK_VEHICLES.filter((v) => {
    const matchesCat = selectedCategory === 'All' || v.category === selectedCategory;
    const matchesSearch =
      v.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.color.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Search Control */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Fleet Showroom & Garage</h2>
          <p className="text-xs text-zinc-400">Enterprise tier-1 supercars, grand tourers, and exotic luxury assets.</p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white shadow-lg shadow-red-950/50'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-xs">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Search by Model, Category, or Color (e.g. SF90, Ferrari, GT3 RS)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-zinc-200 placeholder-zinc-500 focus:outline-none"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="text-zinc-500 hover:text-zinc-300">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Vehicle Grid or Empty State */}
      {filteredVehicles.length === 0 ? (
        <EmptyState
          icon={Car}
          title="No Vehicles Match Criteria"
          description={`We couldn't find any hypercars matching "${searchQuery || selectedCategory}". Try clearing search filters or switching categories.`}
          actionLabel="Reset Fleet Filters"
          onAction={() => {
            setSearchQuery('');
            setSelectedCategory('All');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              onClick={() => setSelectedVehicle(vehicle)}
              className="group bg-zinc-900/90 border border-zinc-800 hover:border-red-600/60 rounded-2xl overflow-hidden shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-52 bg-black overflow-hidden">
                <img
                  src={vehicle.imageUrl}
                  alt={vehicle.model}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute top-3 left-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                      vehicle.status === 'Available'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/80'
                        : vehicle.status === 'In-Use'
                        ? 'bg-red-950 text-red-400 border border-red-800/80'
                        : 'bg-amber-950 text-amber-400 border border-amber-800/80'
                    }`}
                  >
                    {vehicle.status}
                  </span>
                </div>
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-zinc-300 border border-zinc-800">
                  {vehicle.dailyRatePoints} Pts/Day
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <h3 className="text-lg font-bold font-heading text-white group-hover:text-red-400 transition-colors">
                    {vehicle.make} {vehicle.model}
                  </h3>
                  <p className="text-xs text-zinc-400">{vehicle.colorName} • {vehicle.year}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 py-2 border-y border-zinc-800/80 text-[11px]">
                  <div>
                    <p className="text-zinc-500 text-[9px] font-bold uppercase">HORSEPOWER</p>
                    <p className="font-semibold text-zinc-200">{vehicle.hp} HP</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-[9px] font-bold uppercase">0-60 MPH</p>
                    <p className="font-semibold text-zinc-200">{vehicle.zeroToSixty}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-[9px] font-bold uppercase">ENGINE</p>
                    <p className="font-semibold text-zinc-200 truncate">{vehicle.engine.split(' ')[0]}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-zinc-500 font-medium">Location: {vehicle.location}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedVehicle(vehicle);
                    }}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors"
                  >
                    Inspect / Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Vehicle Telemetry & Detail Drawer/Modal */}
      <AnimatePresence>
        {selectedVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-lg h-full bg-zinc-950 border-l border-zinc-800 p-6 overflow-y-auto space-y-6 text-zinc-100 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-2">
                    <Car className="w-5 h-5 text-red-500" />
                    <h3 className="font-bold font-heading text-lg text-white">Vehicle Telemetry Dossier</h3>
                  </div>
                  <button onClick={() => setSelectedVehicle(null)} className="p-1 rounded-lg text-zinc-400 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="rounded-2xl overflow-hidden border border-zinc-800 h-56 relative bg-black">
                  <img src={selectedVehicle.imageUrl} alt={selectedVehicle.model} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <h4 className="text-xl font-bold font-heading text-white">{selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}</h4>
                    <p className="text-xs text-zinc-300">VIN: {selectedVehicle.vin}</p>
                  </div>
                </div>

                {/* Telemetry Metrics */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
                    <span>Live Telemetry Health</span>
                    <span className="text-emerald-400 font-mono">Status: {selectedVehicle.health.engineStatus}</span>
                  </h4>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 rounded-lg bg-black/50 border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">Oil Level</p>
                      <p className="font-mono text-sm font-bold text-white">{selectedVehicle.health.oilLevel}%</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-black/50 border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">Brake Wear</p>
                      <p className="font-mono text-sm font-bold text-white">{selectedVehicle.health.brakeWear}%</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-black/50 border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">Tire Health</p>
                      <p className="font-mono text-sm font-bold text-emerald-400">{selectedVehicle.health.tireHealth}%</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-black/50 border border-zinc-800">
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">Fluid Health</p>
                      <p className="font-mono text-sm font-bold text-emerald-400">{selectedVehicle.health.fluidHealth}%</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-black/50 border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase mb-1">Tire Pressure PSI</p>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono text-zinc-300">
                      <span>Front Right: {selectedVehicle.health.tirePressure.frontRight} PSI</span>
                      <span>Front Left: {selectedVehicle.health.tirePressure.frontLeft} PSI</span>
                      <span>Rear Right: {selectedVehicle.health.tirePressure.rearRight} PSI</span>
                      <span>Rear Left: {selectedVehicle.health.tirePressure.rearLeft} PSI</span>
                    </div>
                  </div>
                </div>

                {/* Maintenance Timeline */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Maintenance History</h4>
                  {selectedVehicle.maintenanceHistory.length > 0 ? (
                    <div className="space-y-2">
                      {selectedVehicle.maintenanceHistory.map((m) => (
                        <div key={m.id} className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs space-y-1">
                          <div className="flex items-center justify-between text-zinc-400 font-mono text-[10px]">
                            <span>{m.date}</span>
                            <span>{m.technician}</span>
                          </div>
                          <p className="font-semibold text-white">{m.type}</p>
                          <p className="text-zinc-400 text-[11px]">{m.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-zinc-500 italic">No recent maintenance required.</p>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-2 pt-4 border-t border-zinc-800">
                <button
                  onClick={() => {
                    showToast('Quick Reservation Triggered', `Initiated booking hold for ${selectedVehicle.model}.`);
                    setSelectedVehicle(null);
                  }}
                  className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all"
                >
                  Quick Reserve Vehicle
                </button>
                <button
                  onClick={() => {
                    showToast('Maintenance Scheduled', `Dispatched Road Crew for ${selectedVehicle.model}.`);
                    setSelectedVehicle(null);
                  }}
                  className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-semibold text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  Schedule Road Crew Maintenance
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
