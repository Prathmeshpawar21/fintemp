/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import LoadingSpinner from './components/ui/LoadingSpinner';
import ErrorFallback from './components/ui/ErrorFallback';
import { AppProvider } from './contexts/AppContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const LoginPage = lazy(() => import('./pages/Auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/Auth/RegisterPage'));
const LandingPage = lazy(() => import('./pages/Landing/LandingPage'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const Transactions = lazy(() => import('./pages/Transactions/Transactions'));
const BudgetPlanner = lazy(() => import('./pages/Budget/BudgetPlanner'));
const GoalTracker = lazy(() => import('./pages/Goals/GoalTracker'));
const Analytics = lazy(() => import('./pages/Analytics/Analytics'));
const Profile = lazy(() => import('./pages/Profile/Profile'));
const Settings = lazy(() => import('./pages/Settings/Settings'));
const AiAdvisor = lazy(() => import('./pages/AiAdvisor/CategorizedChatInterface'));
const ConnectZerodha = lazy(() => import('./pages/Zerodha/ConnectZerodha'));
const ZerodhaDashboard = lazy(() => import('./pages/Zerodha/ZerodhaDashboard'));
const ZerodhaHoldings = lazy(() => import('./pages/Zerodha/ZerodhaHoldings'));
const ZerodhaAnalytics = lazy(() => import('./pages/Zerodha/ZerodhaAnalytics'));
const ZerodhaChat = lazy(() => import('./pages/Zerodha/ZerodhaChat'));
const OAuthCallback = lazy(() => import('./pages/Auth/OAuthCallback'));
const PricingPage = lazy(() => import('./pages/Subscription/PricingPage'));
const SuccessPage = lazy(() => import('./pages/Subscription/SuccessPage'));
const CancelPage = lazy(() => import('./pages/Subscription/CancelPage'));
const StatementUpload = lazy(() => import('./pages/Statements/StatementUpload'));
const StatementHistory = lazy(() => import('./pages/Statements/StatementHistory'));
import SubscriptionGuard from './components/common/SubscriptionGuard';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error | null;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('App Error:', error, errorInfo);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}

const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <LoadingSpinner size="lg" />
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useAuth();
  if (state.isLoading) return <PageLoader />;
  return state.isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useAuth();
  if (state.isLoading) return <PageLoader />;
  return !state.isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" />;
};

// Pricing Layout – Sidebar + Navbar + Content (used when authenticated)
const PricingLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSection] = useState('pricing');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (section: string) => {
    const routes: Record<string, string> = {
      dashboard: '/dashboard',
      transactions: '/transactions',
      budget: '/budget',
      goals: '/goals',
      chat: '/advisor',
      analytics: '/analytics',
      profile: '/profile',
      settings: '/settings',
      statements: '/statements/upload',
    };
    navigate(routes[section] || '/dashboard');
  };

  const isAiAdvisorPage = location.pathname.includes('/advisor');

  return (
    <div className="h-screen flex bg-gray-50 overflow-hidden">
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onCollapseChange={setSidebarCollapsed}
        forceCollapsed={isAiAdvisorPage}
      />
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'
        } ml-0`}
      >
        <Navbar
          onMenuClick={() => {}}
          onProfileClick={() => handleNavigate('profile')}
          onSettingsClick={() => handleNavigate('settings')}
          showSearch={true}
        />
        <main className="flex-1 overflow-y-auto relative">
          <div className="max-w-8xl p-6 mx-auto min-h-full">
            {children}
          </div>
        </main>
      </div>
      <Toaster position="top-right" />
    </div>
  );
};

// Pricing Route – shows layout with sidebar/navbar if authenticated
const PricingRoute: React.FC = () => {
  const { state } = useAuth();
  if (state.isLoading) return <PageLoader />;

  if (state.isAuthenticated) {
    return (
      <PricingLayout>
        <Suspense fallback={<PageLoader />}>
          <PricingPage />
        </Suspense>
      </PricingLayout>
    );
  }

  // Public view – standalone (no sidebar/navbar)
  return (
    <Suspense fallback={<PageLoader />}>
      <PricingPage />
    </Suspense>
  );
};

const MainAppLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/dashboard')) setActiveSection('dashboard');
    else if (path.includes('/transactions')) setActiveSection('transactions');
    else if (path.includes('/budget')) setActiveSection('budget');
    else if (path.includes('/goals')) setActiveSection('goals');
    else if (path.includes('/advisor')) setActiveSection('chat');
    else if (path.includes('/analytics')) setActiveSection('analytics');
    else if (path.includes('/profile')) setActiveSection('profile');
    else if (path.includes('/settings')) setActiveSection('settings');
    else if (path.includes('/statements')) setActiveSection('statements');
    else if (path.includes('/zerodha')) setActiveSection('zerodha'); // ✅ NEW
  }, [location.pathname]);





  const handleNavigate = (section: string) => {
    const routes: Record<string, string> = {
      dashboard: '/dashboard',
      transactions: '/transactions',
      budget: '/budget',
      goals: '/goals',
      chat: '/advisor',
      analytics: '/analytics',
      profile: '/profile',
      settings: '/settings',
      statements: '/statements/upload',
      zerodha: '/zerodha/connect', // ✅ NEW
    };
    navigate(routes[section] || '/dashboard');
  };

  const isAiAdvisorPage = location.pathname.includes('/advisor');

  return (
    <div className="h-screen flex bg-gray-50 overflow-hidden">
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onCollapseChange={setSidebarCollapsed}
        forceCollapsed={isAiAdvisorPage}
      />

      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'
        } ml-0`}
      >
        <Navbar
          onMenuClick={() => {}}
          onProfileClick={() => handleNavigate('profile')}
          onSettingsClick={() => handleNavigate('settings')}
          showSearch={true}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-8xl p-6 mx-auto min-h-full">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public page (no guard needed) */}
                <Route path="/dashboard" element={<Dashboard onNavigate={handleNavigate} />} />

                {/* Protected by plan level */}
                <Route path="/advisor" element={
                  <SubscriptionGuard requiredPlan="basic">
                    <AiAdvisor />
                  </SubscriptionGuard>
                } />

                <Route path="/transactions" element={
                  <SubscriptionGuard requiredPlan="standard">
                    <Transactions />
                  </SubscriptionGuard>
                } />

                <Route path="/budget" element={
                  <SubscriptionGuard requiredPlan="pro">
                    <BudgetPlanner />
                  </SubscriptionGuard>
                } />

                <Route path="/goals" element={
                  <SubscriptionGuard requiredPlan="pro">
                    <GoalTracker />
                  </SubscriptionGuard>
                } />

                <Route path="/analytics" element={
                  <SubscriptionGuard requiredPlan="free">
                    <Analytics />
                  </SubscriptionGuard>
                } />

                <Route path="/statements/upload" element={
                  <SubscriptionGuard requiredPlan="standard">
                    <StatementUpload />
                  </SubscriptionGuard>
                } />

                <Route path="/statements/history" element={
                  <SubscriptionGuard requiredPlan="standard">
                    <StatementHistory />
                  </SubscriptionGuard>
                } />

                {/* ✅ Zerodha routes moved INSIDE MainAppLayout */}
                <Route path="/zerodha/connect" element={
                  <SubscriptionGuard requiredPlan="standard">
                    <ConnectZerodha />
                  </SubscriptionGuard>
                } />
                <Route path="/zerodha/dashboard" element={
                  <SubscriptionGuard requiredPlan="standard">
                    <ZerodhaDashboard />
                  </SubscriptionGuard>
                } />
                <Route path="/zerodha/holdings" element={
                  <SubscriptionGuard requiredPlan="standard">
                    <ZerodhaHoldings />
                  </SubscriptionGuard>
                } />
                <Route path="/zerodha/analytics" element={
                  <SubscriptionGuard requiredPlan="standard">
                    <ZerodhaAnalytics />
                  </SubscriptionGuard>
                } />
                <Route path="/zerodha/chat" element={
                  <SubscriptionGuard requiredPlan="standard">
                    <ZerodhaChat />
                  </SubscriptionGuard>
                } />

                {/* Always accessible */}
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />

                {/* Redirect old zerodha index to connect */}
                <Route path="/zerodha" element={<Navigate to="/zerodha/connect" replace />} />
              </Routes>
            </Suspense>
          </div>
        </main>
      </div>

      <Toaster position="top-right" />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppErrorBoundary>
            <Routes>
              <Route
                path="/"
                element={
                  <PublicRoute>
                    <Suspense fallback={<PageLoader />}>
                      <LandingPage />
                    </Suspense>
                  </PublicRoute>
                }
              />

              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Suspense fallback={<PageLoader />}>
                      <LoginPage />
                    </Suspense>
                  </PublicRoute>
                }
              />

              <Route path="/pricing" element={<PricingRoute />} />

              <Route
                path="/subscription/success"
                element={
                  <ProtectedRoute>
                    <Suspense fallback={<PageLoader />}>
                      <SuccessPage />
                    </Suspense>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/subscription/cancel"
                element={
                  <ProtectedRoute>
                    <Suspense fallback={<PageLoader />}>
                      <CancelPage />
                    </Suspense>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/register"
                element={
                  <PublicRoute>
                    <Suspense fallback={<PageLoader />}>
                      <RegisterPage />
                    </Suspense>
                  </PublicRoute>
                }
              />

              <Route
                path="/auth/callback"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <OAuthCallback />
                  </Suspense>
                }
              />

              {/* All authenticated app routes go through MainAppLayout */}
              <Route
                path="/*"
                element={
                  <ProtectedRoute>
                    <MainAppLayout />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </AppErrorBoundary>
        </BrowserRouter>
      </AuthProvider>
    </AppProvider>
  );
};

export default App;