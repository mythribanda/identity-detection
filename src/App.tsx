import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider } from './context/AppContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { AppLayout } from './components/layout/AppLayout';

import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ScreeningPage } from './pages/ScreeningPage';
import { CasesPage } from './pages/CasesPage';
import { IdentitySearchPage } from './pages/IdentitySearchPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { AdminUsersPage } from './pages/AdminUsersPage';
import { AdminSettingsPage } from './pages/AdminSettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppProvider>
            <Routes>
            {/* Public Login Route */}
            <Route path="/login" element={<LoginPage />} />

            {/* Authenticated Application Shell */}
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />

              {/* Identity & Screening */}
              <Route
                path="/screening"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN', 'VERIFICATION_OFFICER', 'INVESTIGATOR']}>
                    <ScreeningPage />
                  </ProtectedRoute>
                }
              />

              {/* Cases Docket */}
              <Route
                path="/cases"
                element={
                  <ProtectedRoute
                    allowedRoles={['ADMIN', 'VERIFICATION_OFFICER', 'INVESTIGATOR', 'SENIOR_OFFICER']}
                  >
                    <CasesPage />
                  </ProtectedRoute>
                }
              />

              {/* Identity & Knowledge Graph Search */}
              <Route
                path="/identity-search"
                element={
                  <ProtectedRoute
                    allowedRoles={['ADMIN', 'INVESTIGATOR', 'VERIFICATION_OFFICER', 'SENIOR_OFFICER']}
                  >
                    <IdentitySearchPage />
                  </ProtectedRoute>
                }
              />

              {/* Analytics & Reports */}
              <Route
                path="/analytics"
                element={
                  <ProtectedRoute
                    allowedRoles={['ADMIN', 'INVESTIGATOR', 'SENIOR_OFFICER', 'AUDITOR']}
                  >
                    <AnalyticsPage />
                  </ProtectedRoute>
                }
              />

              {/* Audit Logs */}
              <Route
                path="/audit"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN', 'AUDITOR', 'SENIOR_OFFICER']}>
                    <AuditLogsPage />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <AdminUsersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <AdminSettingsPage />
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
  );
}

