import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { SidebarNav } from './components/layout/SidebarNav';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/common/CommandPalette';
import { NotificationsDrawer } from './components/common/NotificationsDrawer';

// Pages Phase 1
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SettingsPage } from './pages/SettingsPage';
import { RoleSelectPage } from './pages/RoleSelectPage';

// Pages Phase 2
import { StartupWizardPage } from './pages/StartupWizardPage';
import { StartupDetailPage } from './pages/StartupDetailPage';
import { AiEvaluationPage } from './pages/AiEvaluationPage';
import { AiRoadmapPage } from './pages/AiRoadmapPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';

// Pages Phase 3
import { AiSimulationPage } from './pages/AiSimulationPage';
import { AiDueDiligencePage } from './pages/AiDueDiligencePage';
import { SchemesPage } from './pages/SchemesPage';
import { InvestorProfilePage } from './pages/InvestorProfilePage';
import { ApplicationsPage } from './pages/ApplicationsPage';

// Newly completed pages
import { FeaturesPage } from './pages/FeaturesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ProfilePage } from './pages/ProfilePage';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

function AppContent() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-[#F8FAFC]">
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenNotifications={() => setNotificationsOpen(true)}
      />
      
      <div className="flex flex-1">
        {isAuthenticated && <SidebarNav />}
        
        <main className="flex-1 overflow-x-hidden">
          <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/role-select" element={<RoleSelectPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute>
                <OnboardingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
          
          {/* Phase 2 Routes */}
          <Route
            path="/startups/new"
            element={
              <ProtectedRoute>
                <StartupWizardPage />
              </ProtectedRoute>
            }
          />
          <Route path="/startups/:id" element={<StartupDetailPage />} />
          <Route path="/ai/evaluation/:startupId" element={<AiEvaluationPage />} />
          <Route path="/ai/roadmap/:startupId" element={<AiRoadmapPage />} />
           <Route path="/marketplace/opportunities" element={<OpportunitiesPage />} />
          <Route path="/marketplace" element={<OpportunitiesPage />} />

          {/* Phase 3 Routes */}
          <Route
            path="/ai/simulation/:startupId"
            element={
              <ProtectedRoute>
                <AiSimulationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ai/due-diligence/:applicationId"
            element={
              <ProtectedRoute>
                <AiDueDiligencePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/schemes"
            element={
              <ProtectedRoute>
                <SchemesPage />
              </ProtectedRoute>
            }
          />
          <Route path="/investors/:id" element={<InvestorProfilePage />} />
          <Route
            path="/applications"
            element={
              <ProtectedRoute>
                <ApplicationsPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      </div>

      <Footer />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      <NotificationsDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}
