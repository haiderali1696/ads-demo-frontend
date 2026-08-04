import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  TrendingUp,
  Car,
  Calendar,
  Users,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Shield,
  Sparkles,
  ChevronRight,
  Zap
} from 'lucide-react';
import { MOCK_VEHICLES, MOCK_RESERVATIONS, MOCK_ROAD_CREW_TASKS } from '../../constants/mockData';
import { useAuth } from '../../hooks/useAuth';
import { AIService } from '../../services/aiService';

const REVENUE_DATA = [
  { month: 'Jan', revenue: 320, utilization: 72 },
  { month: 'Feb', revenue: 350, utilization: 75 },
  { month: 'Mar', revenue: 390, utilization: 80 },
  { month: 'Apr', revenue: 410, utilization: 78 },
  { month: 'May', revenue: 440, utilization: 85 },
  { month: 'Jun', revenue: 480, utilization: 92 },
  { month: 'Jul', revenue: 520, utilization: 94 }
];

const VEHICLE_STATUS_DATA = [
  { name: 'Available', value: 4, color: '#10B981' },
  { name: 'Reserved', value: 3, color: '#DC2626' },
  { name: 'In Maintenance', value: 1, color: '#F59E0B' }
];

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [executiveSummary, setExecutiveSummary] = useState<any>(null);
  const featuredVehicle = MOCK_VEHICLES[0]; // Ferrari SF90 Stradale

  useEffect(() => {
    AIService.getExecutiveSummary().then((res) => setExecutiveSummary(res));
  }, []);

  return (
    <div className="space-y-6">
      {/* Executive Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-gradient-to-r from-zinc-900 via-black to-zinc-900 border border-zinc-800 rounded-2xl shadow-xl">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
            alt={user?.name || 'User'}
            className="w-14 h-14 rounded-full object-cover ring-2 ring-red-600/60 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl md:text-2xl font-bold font-heading text-white">
                Welcome, {user?.name || 'Executive'}.
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-red-950 text-red-400 border border-red-800/80">
                {user?.role || 'Executive'}
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Anderson Drive Club • Miami & Beverly Hills HQ • Telemetry status OPTIMAL.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 flex items-center gap-2 shadow-inner">
            <Clock className="w-4 h-4 text-red-500" />
            <span>Next Staging: Tomorrow, 9:00 AM</span>
          </div>
        </div>
      </div>

      {/* AI Intelligence Briefing Alert */}
      {executiveSummary && (
        <div className="p-4 rounded-2xl bg-red-950/20 border border-red-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-red-600/20 border border-red-500/30 rounded-xl text-red-400 shrink-0">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-red-400 uppercase font-semibold">AI Executive Telemetry</span>
              <p className="text-xs text-zinc-200 mt-0.5 font-medium leading-relaxed">{executiveSummary.summary}</p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-zinc-400 shrink-0 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-800">
            {executiveSummary.timestamp}
          </span>
        </div>
      )}

      {/* Top Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Fleet Utilization</span>
            <div className="p-2 rounded-xl bg-red-950/40 text-red-500 border border-red-900/40">
              <Car className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-heading text-white">94.2%</span>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +5.2%
            </span>
          </div>
          <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-red-600 h-full rounded-full w-[94%]" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Monthly Revenue</span>
            <div className="p-2 rounded-xl bg-emerald-950/40 text-emerald-500 border border-emerald-900/40">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-heading text-white">$520K</span>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" /> +14.8%
            </span>
          </div>
          <p className="text-[10px] text-zinc-400 mt-2">Paced to hit Q4 $1.8M milestone</p>
        </div>

        {/* Metric 3 */}
        <div className="p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Active Reservations</span>
            <div className="p-2 rounded-xl bg-blue-950/40 text-blue-500 border border-blue-900/40">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-heading text-white">142</span>
            <span className="text-xs text-zinc-400 font-medium">18 Today</span>
          </div>
          <p className="text-[10px] text-zinc-400 mt-2">8 hypercars staged for delivery</p>
        </div>

        {/* Metric 4 */}
        <div className="p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Active Members</span>
            <div className="p-2 rounded-xl bg-purple-950/40 text-purple-500 border border-purple-900/40">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-heading text-white">35</span>
            <span className="text-xs text-emerald-400 font-semibold">96.4% Retention</span>
          </div>
          <p className="text-[10px] text-zinc-400 mt-2">12 Founder & 18 Black Card</p>
        </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue & Utilization Chart */}
        <div className="lg:col-span-8 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div>
              <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Revenue & Fleet Utilization Trend</h3>
              <p className="text-[11px] text-zinc-400">Monthly breakdown ($K) & occupancy %</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-red-500">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600" /> Revenue ($K)
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-500" /> Utilization %
              </span>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#71717a" fontSize={11} tickLine={false} />
                <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#DC2626" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fleet Distribution Donut */}
        <div className="lg:col-span-4 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="border-b border-zinc-800 pb-3">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Fleet Status Overview</h3>
            <p className="text-[11px] text-zinc-400">Live operational availability</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={VEHICLE_STATUS_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {VEHICLE_STATUS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 pt-2 border-t border-zinc-800 text-xs">
            {VEHICLE_STATUS_DATA.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-zinc-300">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
                <span className="font-bold font-mono text-white">{item.value} units</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Featured Vehicle Card & Active Schedules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Featured / Active Reservation Showcase */}
        <div className="lg:col-span-7 bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
          <div className="relative h-64 md:h-72 overflow-hidden bg-black">
            <img
              src={featuredVehicle.imageUrl}
              alt={featuredVehicle.model}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
            <div className="absolute top-4 left-4 bg-red-600/90 text-white font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
              FEATURED HYPERCAR
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-2xl font-bold font-heading text-white">
                {featuredVehicle.year} {featuredVehicle.make} {featuredVehicle.model}
              </h3>
              <p className="text-xs text-zinc-300 mt-0.5">{featuredVehicle.engine} • {featuredVehicle.hp} HP</p>
            </div>
          </div>

          <div className="p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-zinc-900 text-xs border-t border-zinc-800/80">
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Status</p>
              <p className="font-semibold text-emerald-400 mt-0.5">Confirmed & Staged</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Pick-Up</p>
              <p className="font-semibold text-zinc-200 mt-0.5">Tomorrow, 9:00 AM</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Location</p>
              <p className="font-semibold text-zinc-200 mt-0.5">{featuredVehicle.location}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Health Index</p>
              <p className="font-semibold text-zinc-200 mt-0.5">100% Optimal</p>
            </div>
          </div>
        </div>

        {/* Active Fleet Schedules */}
        <div className="lg:col-span-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Active Fleet Dispatch</h3>
            <span className="text-[10px] text-zinc-500 font-mono">LIVE TELEMETRY</span>
          </div>

          <div className="divide-y divide-zinc-800/60 my-2">
            {[
              { vehicle: 'Ferrari SF90 Stradale', driver: 'Lord Alistair Crawford', time: '09:00 AM', status: 'Dispatched' },
              { vehicle: 'Porsche 911 GT3 RS', driver: 'Marcus Vance', time: '11:30 AM', status: 'On Track' },
              { vehicle: 'Bugatti Chiron Pur Sport', driver: 'Elena Rostova', time: '02:00 PM', status: 'In Staging' },
              { vehicle: 'McLaren 720S Spider', driver: 'Road Crew Tech', time: '04:15 PM', status: 'Cleaning' },
              { vehicle: 'Lamborghini Revuelto', driver: 'Julian Mercer', time: '06:00 PM', status: 'Reserved' }
            ].map((row, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-zinc-200">{row.vehicle}</p>
                  <p className="text-[10px] text-zinc-400">Driver: {row.driver}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-zinc-300 font-medium">{row.time}</p>
                  <span className="text-[10px] text-red-400 font-semibold">{row.status}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold rounded-xl transition-colors mt-2">
            View All Telemetry Schedules
          </button>
        </div>
      </div>

      {/* Road Crew Operations Section */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-500" />
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">
              Road Crew Active Operations
            </h3>
          </div>
          <span className="text-xs text-red-400 font-semibold bg-red-950/60 px-2.5 py-1 rounded-full border border-red-900/50">
            3 Active Dispatches
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {MOCK_ROAD_CREW_TASKS.map((task) => (
            <div key={task.id} className="p-4 rounded-xl bg-black/60 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-red-400 font-mono">{task.time}</span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-zinc-800 text-zinc-300 font-semibold">{task.status}</span>
              </div>
              <p className="font-semibold text-zinc-100">{task.title}</p>
              <p className="text-[10px] text-zinc-400">{task.location}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
