import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Wrench, ArrowRight, CheckCircle2, Clock, MapPin, ShieldAlert, Sparkles } from 'lucide-react';
import { MOCK_KANBAN_COLUMNS, MOCK_ROAD_CREW_TASKS } from '../../constants/mockData';
import { OperationsService } from '../../services/operationsService';
import { useToast } from '../../contexts/ToastContext';

export const Operations: React.FC = () => {
  const { showToast } = useToast();
  const [columns, setColumns] = useState(MOCK_KANBAN_COLUMNS);

  const handleAdvanceStage = async (cardId: string, currentStage: string) => {
    let nextStage = 'In-Detailing';
    if (currentStage === 'Inspection') nextStage = 'In-Detailing';
    else if (currentStage === 'In-Detailing') nextStage = 'Diagnostics';
    else if (currentStage === 'Diagnostics') nextStage = 'Staging';

    await OperationsService.moveKanbanCard(cardId, nextStage);
    setColumns((prev) =>
      prev.map((col) => ({
        ...col,
        cards: col.cards.filter((c) => c.id !== cardId)
      }))
    );
    showToast('Stage Advanced', `Vehicle moved to ${nextStage}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Operations Center & Road Crew</h2>
          <p className="text-xs text-zinc-400">Live vehicle workflow Kanban, detailing, telemetry diagnostics, and staging.</p>
        </div>

        <button
          onClick={() => showToast('Road Crew Dispatched', 'New field technician assigned.')}
          className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors"
        >
          Dispatch Road Crew
        </button>
      </div>

      {/* Operations Kanban Board (Matches Screen 12) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col) => (
          <div key={col.id} className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <h3 className="font-bold text-xs text-white uppercase tracking-wider">{col.title}</h3>
              <span className="text-[10px] text-red-400 font-mono font-bold bg-red-950/60 px-2 py-0.5 rounded-full">
                {col.cards.length}
              </span>
            </div>

            <div className="space-y-3 flex-1">
              {col.cards.map((card) => (
                <div key={card.id} className="bg-black/80 border border-zinc-800 rounded-xl p-3 space-y-2 hover:border-zinc-700 transition-colors">
                  <div className="relative h-28 rounded-lg overflow-hidden border border-zinc-800">
                    <img src={card.imageUrl} alt={card.vehicleModel} className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <h4 className="font-bold text-xs text-white">{card.vehicleModel}</h4>
                    <p className="text-[10px] text-zinc-500">Assignee: {card.assignee}</p>
                  </div>

                  <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-red-600 h-full rounded-full" style={{ width: `${card.progress}%` }} />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[9px] font-mono text-zinc-400">Progress: {card.progress}%</span>
                    <button
                      onClick={() => handleAdvanceStage(card.id, card.stage)}
                      className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-bold rounded-lg transition-colors flex items-center gap-1"
                    >
                      <span>Advance</span>
                      <ArrowRight className="w-3 h-3 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Road Crew Field Operations Tasks */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-red-500" />
            <h3 className="font-bold font-heading text-white text-sm uppercase tracking-wider">Road Crew Field Dispatch Checklist</h3>
          </div>
          <span className="text-xs text-zinc-500">Live Synchronization</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {MOCK_ROAD_CREW_TASKS.map((task) => (
            <div key={task.id} className="p-4 rounded-xl bg-black/60 border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-red-400 font-mono">{task.time}</span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-zinc-800 text-zinc-300 font-semibold">{task.status}</span>
              </div>
              <p className="font-bold text-white">{task.title}</p>
              <p className="text-[11px] text-zinc-400">{task.location}</p>
              <p className="text-[10px] text-zinc-500">Assignee: {task.assignee}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
