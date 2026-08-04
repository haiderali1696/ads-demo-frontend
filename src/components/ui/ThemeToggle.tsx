import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
  variant?: 'button' | 'pill' | 'icon';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabel = false,
  variant = 'button',
}) => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  if (variant === 'pill') {
    return (
      <button
        onClick={toggleTheme}
        type="button"
        title={isLight ? 'Switch to Dark Theme' : 'Switch to White Theme'}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
          isLight
            ? 'bg-amber-100/80 border-amber-300 text-amber-900 hover:bg-amber-200'
            : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300'
        } ${className}`}
      >
        {isLight ? (
          <>
            <Sun className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span>White Theme</span>
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5 text-zinc-400" />
            <span>Dark Theme</span>
          </>
        )}
      </button>
    );
  }

  if (variant === 'icon') {
    return (
      <button
        onClick={toggleTheme}
        type="button"
        title={isLight ? 'Switch to Dark Mode' : 'Switch to White Theme'}
        className={`p-2 rounded-xl border transition-colors relative ${
          isLight
            ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
        } ${className}`}
      >
        {isLight ? (
          <Sun className="w-4 h-4 text-amber-600 fill-amber-500 animate-spin-slow" />
        ) : (
          <Moon className="w-4 h-4 text-zinc-300" />
        )}
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      type="button"
      title={isLight ? 'Switch to Dark Theme' : 'Switch to White Theme'}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
        isLight
          ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100 shadow-sm'
          : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300'
      } ${className}`}
    >
      {isLight ? (
        <Sun className="w-4 h-4 text-amber-600 fill-amber-500" />
      ) : (
        <Moon className="w-4 h-4 text-amber-400" />
      )}
      {showLabel && (
        <span>{isLight ? 'White Theme' : 'Dark Theme'}</span>
      )}
    </button>
  );
};
