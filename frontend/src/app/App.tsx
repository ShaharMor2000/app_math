import { CacheProvider } from '@emotion/react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminPage } from '../features/admin/AdminPage';
import { CoachPage } from '../features/coach/CoachPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { LeaderboardPage } from '../features/leaderboard/LeaderboardPage';
import { PracticePage } from '../features/practice/PracticePage';
import { ProfilePage } from '../features/profile/ProfilePage';
import { LoginPage } from '../features/auth/LoginPage';
import { AppLayout } from '../components/AppLayout';
import { AuthProvider, useAuth } from './AuthContext';
import { createAppTheme, createEmotionCache } from '../theme/theme';

const queryClient = new QueryClient();

function ProtectedRoute({ role, children }: { role?: 'student' | 'admin'; children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/'} replace />;
  return <>{children}</>;
}

function AppRoutes({ mode, setMode }: { mode: 'light' | 'dark'; setMode: (mode: 'light' | 'dark') => void }) {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute role="student">
            <AppLayout mode={mode} setMode={setMode} />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="coach" element={<CoachPage />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AppLayout mode={mode} setMode={setMode} />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function ThemedApp() {
  const { i18n } = useTranslation();
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
  const cache = useMemo(() => createEmotionCache(direction), [direction]);
  const theme = useMemo(() => createAppTheme(direction, mode), [direction, mode]);

  document.documentElement.dir = direction;
  document.documentElement.lang = i18n.language;

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <AppRoutes mode={mode} setMode={setMode} />
        </BrowserRouter>
      </ThemeProvider>
    </CacheProvider>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemedApp />
      </AuthProvider>
    </QueryClientProvider>
  );
}
