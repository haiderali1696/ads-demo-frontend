import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_LABELS: Record<string, string> = {
  app: 'Portal',
  dashboard: 'Dashboard',
  fleet: 'Fleet Management',
  reservations: 'Reservations',
  members: 'Club Members',
  operations: 'Operations & Telemetry',
  analytics: 'Analytics & Revenue',
  administration: 'Administration',
  settings: 'System Settings',
  profile: 'User Profile'
};

export const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  if (pathSegments.length <= 1) return null;

  let currentPath = '';

  return (
    <nav className="flex items-center gap-1.5 text-xs text-zinc-400 py-2 px-1 font-medium overflow-x-auto">
      <Link
        to="/app/dashboard"
        className="flex items-center gap-1 hover:text-white transition-colors text-zinc-400 shrink-0"
      >
        <Home className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Anderson OS</span>
      </Link>

      {pathSegments.map((segment, index) => {
        currentPath += `/${segment}`;
        const isLast = index === pathSegments.length - 1;
        const label = ROUTE_LABELS[segment] || segment.replace(/-/g, ' ');

        return (
          <React.Fragment key={currentPath}>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
            {isLast ? (
              <span className="text-zinc-200 font-semibold capitalize shrink-0 bg-zinc-800/60 px-2 py-0.5 rounded-md border border-zinc-700/50">
                {label}
              </span>
            ) : (
              <Link
                to={currentPath}
                className="hover:text-white transition-colors capitalize shrink-0"
              >
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
