import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';

// Layouts
import { SoftwareLayout } from './components/layouts/SoftwareLayout';
import { MarketingLayout } from './components/layouts/MarketingLayout';

// Software Pages
import { Login } from './pages/app/Login';
import { Dashboard } from './pages/app/Dashboard';
import { Fleet } from './pages/app/Fleet';
import { Reservations } from './pages/app/Reservations';
import { Members } from './pages/app/Members';
import { Operations } from './pages/app/Operations';
import { Analytics } from './pages/app/Analytics';
import { Administration } from './pages/app/Administration';
import { Settings } from './pages/app/Settings';
import { Profile } from './pages/app/Profile';

// Marketing Website Pages
import { Home } from './pages/website/Home';
import { About } from './pages/website/About';
import { WebsiteFleet } from './pages/website/WebsiteFleet';
import { WebsiteMembership } from './pages/website/WebsiteMembership';
import { WebsiteServices } from './pages/website/WebsiteServices';
import { WebsiteTechnology } from './pages/website/WebsiteTechnology';
import { WebsiteContact } from './pages/website/WebsiteContact';
import { WebsiteFAQ } from './pages/website/WebsiteFAQ';
import { WebsitePrivacy } from './pages/website/WebsitePrivacy';
import { WebsiteTerms } from './pages/website/WebsiteTerms';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-zinc-400 text-xs">
        <span>Authenticating session...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <NotificationProvider>
              <BrowserRouter>
                <Routes>
                {/* Login Route */}
                <Route path="/login" element={<Login />} />

                {/* Software Application Routes (Protected) */}
                <Route
                  path="/app"
                  element={
                    <ProtectedRoute>
                      <SoftwareLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Navigate to="/app/dashboard" replace />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="fleet" element={<Fleet />} />
                  <Route path="reservations" element={<Reservations />} />
                  <Route path="members" element={<Members />} />
                  <Route path="operations" element={<Operations />} />
                  <Route path="analytics" element={<Analytics />} />
                  <Route path="administration" element={<Administration />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="profile" element={<Profile />} />
                </Route>

                {/* Public Marketing Website Routes */}
                <Route element={<MarketingLayout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/fleet" element={<WebsiteFleet />} />
                  <Route path="/membership" element={<WebsiteMembership />} />
                  <Route path="/services" element={<WebsiteServices />} />
                  <Route path="/technology" element={<WebsiteTechnology />} />
                  <Route path="/contact" element={<WebsiteContact />} />
                  <Route path="/faq" element={<WebsiteFAQ />} />
                  <Route path="/privacy" element={<WebsitePrivacy />} />
                  <Route path="/terms" element={<WebsiteTerms />} />
                </Route>

                {/* Catch-all Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </NotificationProvider>
        </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
