import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Filter, CheckCircle2, XCircle, Clock, AlertCircle, Info, ChevronRight, User } from 'lucide-react';
import { MOCK_RESERVATIONS, MOCK_VEHICLES } from '../../constants/mockData';
import { Reservation, ReservationStatus } from '../../types';
import { useToast } from '../../contexts/ToastContext';

export const Reservations: React.FC = () => {
  const { showToast } = useToast();
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [reservations, setReservations] = useState<Reservation[]>(MOCK_RESERVATIONS);
  const [hoveredRes, setHoveredRes] = useState<Reservation | null>(null);

  const statuses = ['All', 'Confirmed', 'Pending Approval', 'Out on Road', 'Maintenance', 'Completed'];

  const filteredReservations = reservations.filter((r) => {
    return selectedStatus === 'All' || r.status === selectedStatus;
  });

  const handleApprove = (id: string) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Confirmed' as ReservationStatus } : r))
    );
    showToast('Reservation Approved', 'Booking status updated to Confirmed.');
  };

  const handleReject = (id: string) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Cancelled' as ReservationStatus } : r))
    );
    showToast('Reservation Declined', 'Booking request rejected.', 'error');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Reservation Timeline & Center</h2>
          <p className="text-xs text-zinc-400">Manage executive bookings, schedule timelines, and corporate requests.</p>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedStatus === st
                  ? 'bg-red-600 text-white shadow-lg shadow-red-950/50'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Reservation Timeline Grid (Matches Screen 5) */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-red-500" />
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Schedule Timeline (Oct 26 - Nov 08)</h3>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-emerald-600" /> Assigned</span>
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-amber-500" /> Pending</span>
            <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-red-600" /> Maintenance</span>
          </div>
        </div>

        {/* Timeline Visual Matrix */}
        <div className="overflow-x-auto">
          <div className="min-w-[700px] space-y-3 pt-2">
            {/* Timeline Header Days */}
            <div className="grid grid-cols-12 gap-1 text-[10px] font-mono font-bold text-zinc-500 uppercase pb-2 border-b border-zinc-800">
              <div className="col-span-3">Vehicle Asset</div>
              <div className="text-center">26 Oct</div>
              <div className="text-center">27 Oct</div>
              <div className="text-center">28 Oct</div>
              <div className="text-center">29 Oct</div>
              <div className="text-center">30 Oct</div>
              <div className="text-center">01 Nov</div>
              <div className="text-center">02 Nov</div>
              <div className="text-center">03 Nov</div>
              <div className="text-center">04 Nov</div>
            </div>

            {/* Timeline Vehicle Rows */}
            {MOCK_VEHICLES.slice(0, 6).map((v, idx) => (
              <div key={v.id} className="grid grid-cols-12 gap-1 items-center py-2 border-b border-zinc-800/40 text-xs">
                <div className="col-span-3 font-semibold text-zinc-200 truncate pr-2">
                  {v.make} {v.model}
                </div>
                <div className="col-span-9 relative h-9 bg-black/60 rounded-xl border border-zinc-800/80 flex items-center px-1">
                  {/* Sample timeline bar */}
                  {idx % 3 === 0 && (
                    <div
                      onMouseEnter={() => setHoveredRes(MOCK_RESERVATIONS[0])}
                      onMouseLeave={() => setHoveredRes(null)}
                      className="absolute left-[15%] right-[40%] h-6 bg-emerald-600/90 hover:bg-emerald-500 text-white text-[10px] font-bold px-2.5 rounded-lg flex items-center justify-between shadow-md cursor-pointer transition-colors"
                    >
                      <span className="truncate">John Smith (Executive)</span>
                      <span className="font-mono text-[9px]">4 Days</span>
                    </div>
                  )}

                  {idx % 3 === 1 && (
                    <div
                      onMouseEnter={() => setHoveredRes(MOCK_RESERVATIONS[1])}
                      onMouseLeave={() => setHoveredRes(null)}
                      className="absolute left-[30%] right-[20%] h-6 bg-amber-500/90 hover:bg-amber-400 text-black text-[10px] font-bold px-2.5 rounded-lg flex items-center justify-between shadow-md cursor-pointer transition-colors"
                    >
                      <span className="truncate">Sarah Chen (Platinum)</span>
                      <span className="font-mono text-[9px]">Pending</span>
                    </div>
                  )}

                  {idx % 3 === 2 && (
                    <div
                      onMouseEnter={() => setHoveredRes(MOCK_RESERVATIONS[2])}
                      onMouseLeave={() => setHoveredRes(null)}
                      className="absolute left-[50%] right-[10%] h-6 bg-red-600/90 hover:bg-red-500 text-white text-[10px] font-bold px-2.5 rounded-lg flex items-center justify-between shadow-md cursor-pointer transition-colors"
                    >
                      <span className="truncate">Track Telemetry Maintenance</span>
                      <span className="font-mono text-[9px]">In Service</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hover Tooltip Details Banner */}
        {hoveredRes && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-black border border-zinc-700 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
          >
            <div>
              <p className="font-bold text-white text-sm">{hoveredRes.memberName} • {hoveredRes.vehicleName}</p>
              <p className="text-zinc-400 mt-0.5">Dates: {hoveredRes.startDate} to {hoveredRes.endDate} ({hoveredRes.durationDays} Days)</p>
              {hoveredRes.specialRequests && <p className="text-red-400 text-[11px] mt-1">Note: {hoveredRes.specialRequests}</p>}
            </div>
            <span className="px-3 py-1 rounded-full font-bold uppercase tracking-wider bg-zinc-800 text-zinc-200 border border-zinc-700">
              Status: {hoveredRes.status}
            </span>
          </motion.div>
        )}
      </div>

      {/* Grid: Incoming Corporate Requests & Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Reservations Table */}
        <div className="lg:col-span-8 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Today's Bookings Overview</h3>
            <span className="text-[10px] text-zinc-500 font-mono">Oct 29, 2024</span>
          </div>

          <div className="divide-y divide-zinc-800/80">
            {filteredReservations.map((res) => (
              <div key={res.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <img src={res.vehicleImage} alt={res.vehicleName} className="w-12 h-12 rounded-xl object-cover ring-1 ring-zinc-800" />
                  <div>
                    <p className="font-bold text-white">{res.vehicleName}</p>
                    <p className="text-zinc-400 text-[11px]">{res.memberName} [{res.memberTier}]</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-mono font-medium text-zinc-300">{res.pickupTime} - {res.returnTime}</p>
                    <p className="text-[10px] text-zinc-500">{res.location}</p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                      res.status === 'Confirmed'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : res.status === 'Pending Approval'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-red-950 text-red-400 border border-red-800'
                    }`}
                  >
                    {res.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Incoming Corporate Requests & Quick Stats */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider border-b border-zinc-800 pb-3">
              Incoming Corporate Requests
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-black/60 border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">TechCorp Global</span>
                  <span className="text-[10px] text-red-400 font-bold">Nov 05 - 07</span>
                </div>
                <p className="text-[11px] text-zinc-400">3x Supercars Staging for Annual Executive Retreat</p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => handleApprove('res_104')}
                    className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase rounded-lg transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject('res_104')}
                    className="flex-1 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-[10px] uppercase rounded-lg transition-colors"
                  >
                    Decline
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider border-b border-zinc-800 pb-2">
              Booking Statistics
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-zinc-300 py-1 border-b border-zinc-800/40">
                <span>Total Active Drives</span>
                <span className="font-bold font-mono text-white">12</span>
              </div>
              <div className="flex justify-between text-zinc-300 py-1 border-b border-zinc-800/40">
                <span>Pending Approvals</span>
                <span className="font-bold font-mono text-amber-400">5</span>
              </div>
              <div className="flex justify-between text-zinc-300 py-1">
                <span>Available Fleet</span>
                <span className="font-bold font-mono text-emerald-400">8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
