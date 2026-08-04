import React from 'react';
import { Loader2 } from 'lucide-react';

export const SkeletonMetric: React.FC = () => (
  <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 animate-pulse space-y-3">
    <div className="flex items-center justify-between">
      <div className="h-3 w-24 bg-zinc-800 rounded-md" />
      <div className="w-8 h-8 bg-zinc-800 rounded-xl" />
    </div>
    <div className="h-7 w-32 bg-zinc-800 rounded-lg" />
    <div className="h-3 w-40 bg-zinc-800/60 rounded-md" />
  </div>
);

export const SkeletonCard: React.FC = () => (
  <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden animate-pulse">
    <div className="h-48 bg-zinc-800/80 w-full" />
    <div className="p-5 space-y-3">
      <div className="h-5 w-3/4 bg-zinc-800 rounded-md" />
      <div className="h-3 w-1/2 bg-zinc-800/60 rounded-md" />
      <div className="pt-3 flex justify-between items-center border-t border-zinc-800/60">
        <div className="h-4 w-20 bg-zinc-800 rounded-md" />
        <div className="h-8 w-24 bg-zinc-800 rounded-xl" />
      </div>
    </div>
  </div>
);

export const SkeletonTable: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden animate-pulse p-4 space-y-4">
    <div className="h-8 bg-zinc-800/80 rounded-xl w-full mb-2" />
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center justify-between gap-4 py-2 border-b border-zinc-800/40">
        <div className="h-4 w-1/4 bg-zinc-800 rounded-md" />
        <div className="h-4 w-1/5 bg-zinc-800/60 rounded-md" />
        <div className="h-4 w-1/6 bg-zinc-800/60 rounded-md" />
        <div className="h-7 w-20 bg-zinc-800 rounded-lg" />
      </div>
    ))}
  </div>
);

export const LoadingOverlay: React.FC<{ message?: string }> = ({ message = 'Synchronizing Executive Telemetry...' }) => (
  <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center p-4">
    <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col items-center gap-4 text-center max-w-sm animate-scaleUp">
      <div className="p-3 bg-red-600/10 border border-red-500/20 rounded-2xl text-red-500 animate-spin">
        <Loader2 className="w-8 h-8" />
      </div>
      <div>
        <h4 className="font-semibold text-white text-sm">Anderson Drive Club</h4>
        <p className="text-xs text-zinc-400 mt-1">{message}</p>
      </div>
    </div>
  </div>
);
