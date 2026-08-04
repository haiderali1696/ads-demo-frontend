import React from 'react';
import { LucideIcon, Inbox } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  className = ''
}) => {
  return (
    <div className={`p-8 md:p-12 text-center rounded-2xl bg-zinc-900/40 border border-zinc-800/80 flex flex-col items-center justify-center ${className}`}>
      <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 mb-4 shadow-inner">
        <Icon className="w-8 h-8 text-zinc-400 stroke-1" />
      </div>

      <h3 className="font-semibold text-white text-base mb-1">{title}</h3>
      <p className="text-xs text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-md hover:shadow-red-600/20 active:scale-95"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
