import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';
import { BarChart3, Download, Calendar, Filter, FileSpreadsheet, FileText, TrendingUp, Sparkles } from 'lucide-react';
import { MOCK_ANALYTICS_SUMMARY, MOCK_MONTHLY_DEMAND, MOCK_SUPERCAR_DEMAND } from '../../constants/mockData';
import { AnalyticsService } from '../../services/analyticsService';
import { useToast } from '../../contexts/ToastContext';

export const Analytics: React.FC = () => {
  const { showToast } = useToast();
  const [timeRange, setTimeRange] = useState('Q3 2024');
  const [exporting, setExporting] = useState(false);

  const handleExportPDF = async () => {
    setExporting(true);
    await AnalyticsService.exportPDF();
    setExporting(false);
    showToast('Analytics PDF Exported', 'Executive summary downloaded.');
  };

  const handleExportCSV = async () => {
    setExporting(true);
    await AnalyticsService.exportCSV();
    setExporting(false);
    showToast('CSV Data Exported', 'Raw metrics spreadsheet ready.');
  };

  return (
    <div className="space-y-6">
      {/* Header & Export Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Analytics & Intelligence Reports</h2>
          <p className="text-xs text-zinc-400">Executive fleet financial performance, utilization metrics, and demand forecasting.</p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-red-600"
          >
            <option value="Q3 2024">Q3 2024 (Jul - Sep)</option>
            <option value="Last 30 Days">Last 30 Days</option>
            <option value="YTD 2024">YTD 2024</option>
          </select>

          <button
            onClick={handleExportCSV}
            disabled={exporting}
            className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
            <span>CSV</span>
          </button>

          <button
            onClick={handleExportPDF}
            disabled={exporting}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-lg">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">TOTAL REVENUE</p>
          <p className="text-3xl font-extrabold font-heading text-white mt-2">${(MOCK_ANALYTICS_SUMMARY.totalRevenue / 1000000).toFixed(1)}M</p>
          <p className="text-[10px] text-emerald-400 font-semibold mt-1">+14.2% vs previous quarter</p>
        </div>

        <div className="p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-lg">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">FLEET UTILIZATION</p>
          <p className="text-3xl font-extrabold font-heading text-white mt-2">{MOCK_ANALYTICS_SUMMARY.fleetUtilization}%</p>
          <p className="text-[10px] text-zinc-500 mt-1">Average across Miami & Beverly Hills</p>
        </div>

        <div className="p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-lg">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">TOTAL RESERVATIONS</p>
          <p className="text-3xl font-extrabold font-heading text-white mt-2">{MOCK_ANALYTICS_SUMMARY.totalReservations.toLocaleString()}</p>
          <p className="text-[10px] text-zinc-500 mt-1">Avg duration: 3.4 days</p>
        </div>

        <div className="p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-lg">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">MEMBER RETENTION</p>
          <p className="text-3xl font-extrabold font-heading text-white mt-2">{MOCK_ANALYTICS_SUMMARY.memberRetentionRate}%</p>
          <p className="text-[10px] text-emerald-400 font-semibold mt-1">Top-tier satisfaction index</p>
        </div>
      </div>

      {/* Main Charts Grid (Matches Screen 15) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Vehicle Demand by Category Chart */}
        <div className="lg:col-span-7 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Vehicle Category Demand Trends</h3>
            <span className="text-[10px] text-zinc-500">Monthly Bookings</span>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_MONTHLY_DEMAND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="month" stroke="#71717a" fontSize={11} />
                <YAxis stroke="#71717a" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="supercars" stroke="#dc2626" strokeWidth={3} name="Supercars" />
                <Line type="monotone" dataKey="grandTourers" stroke="#10b981" strokeWidth={2} name="Grand Tourers" />
                <Line type="monotone" dataKey="suvs" stroke="#3b82f6" strokeWidth={2} name="Luxury SUVs" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Popular Luxury Supercars Progress / Bar List */}
        <div className="lg:col-span-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Most Popular Supercars</h3>
            <span className="text-[10px] text-zinc-500">% Demand</span>
          </div>

          <div className="space-y-4 pt-2">
            {MOCK_SUPERCAR_DEMAND.map((item) => (
              <div key={item.name} className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-200">{item.name}</span>
                  <span className="font-mono text-red-400 font-bold">{item.percentage}%</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-red-700 to-red-500 h-full rounded-full" style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
