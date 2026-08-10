import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';

// Public pages
import Login from '../pages/Login';
import Register from '../pages/Register';

// Protected pages stubs
import Chat from '../pages/Chat';
import Search from '../pages/Search';

// Page Loader Skeleton placeholder
function PageLoader() {
  return (
    <div className="p-6 space-y-6">
      <LoadingSkeleton className="h-7 w-48" />
      <LoadingSkeleton className="h-36 w-full" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <LoadingSkeleton className="h-48" />
        <LoadingSkeleton className="h-48" />
      </div>
    </div>
  );
}

// Lazy Load protected workspace views
const AIWorkspacePage = lazy(() => import('../pages/AIWorkspace'));
const IntelligenceCanvasPage = lazy(() => import('../pages/IntelligenceCanvas'));
const KnowledgeGraphPage = lazy(() => import('../pages/KnowledgeGraph'));
const GlobalSearchPage = lazy(() => import('../pages/GlobalSearch'));
const ProjectsPage = lazy(() => import('../pages/Projects/ProjectsPage'));
const PeoplePage = lazy(() => import('../pages/People/PeoplePage'));

// New lazy loaded pages
const IntegrationsPage = lazy(() => import('../pages/Integrations'));
const UploadPage = lazy(() => import('../pages/Upload'));
const UploadHistoryPage = lazy(() => import('../pages/UploadHistory'));
const ActivityPage = lazy(() => import('../pages/Activity'));
const NotificationsPage = lazy(() => import('../pages/Notifications'));
const ProfilePage = lazy(() => import('../pages/Profile'));
const SettingsPage = lazy(() => import('../pages/Settings'));
const AdminPage = lazy(() => import('../pages/Admin'));
const ProjectDetailsPage = lazy(() => import('../pages/Projects/ProjectDetails'));


export function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Reusable App Layout Shell */}
      <Route element={<AppLayout />}>
        {/* Redirect home to Global Search */}
        <Route path="/" element={<Navigate to="/search" replace />} />
        
        <Route
          path="/search"
          element={
            <Suspense fallback={<PageLoader />}>
              <GlobalSearchPage />
            </Suspense>
          }
        />
        
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<PageLoader />}>
              <AIWorkspacePage />
            </Suspense>
          }
        />
        
        <Route
          path="/canvas"
          element={
            <Suspense fallback={<PageLoader />}>
              <IntelligenceCanvasPage />
            </Suspense>
          }
        />
        
        <Route
          path="/graph"
          element={
            <Suspense fallback={<PageLoader />}>
              <KnowledgeGraphPage />
            </Suspense>
          }
        />

        <Route
          path="/projects"
          element={
            <Suspense fallback={<PageLoader />}>
              <ProjectsPage />
            </Suspense>
          }
        />

        <Route
          path="/people"
          element={
            <Suspense fallback={<PageLoader />}>
              <PeoplePage />
            </Suspense>
          }
        />


        {/* Dynamic fallback stubs */}
        <Route path="/chat" element={<Chat />} />

        {/* Suspense wrapped implemented views */}
        <Route
          path="/integrations"
          element={
            <Suspense fallback={<PageLoader />}>
              <IntegrationsPage />
            </Suspense>
          }
        />
        <Route
          path="/upload"
          element={
            <Suspense fallback={<PageLoader />}>
              <UploadPage />
            </Suspense>
          }
        />
        <Route
          path="/upload/history"
          element={
            <Suspense fallback={<PageLoader />}>
              <UploadHistoryPage />
            </Suspense>
          }
        />
        <Route
          path="/activity"
          element={
            <Suspense fallback={<PageLoader />}>
              <ActivityPage />
            </Suspense>
          }
        />
        <Route
          path="/notifications"
          element={
            <Suspense fallback={<PageLoader />}>
              <NotificationsPage />
            </Suspense>
          }
        />
        <Route
          path="/profile"
          element={
            <Suspense fallback={<PageLoader />}>
              <ProfilePage />
            </Suspense>
          }
        />
        <Route
          path="/settings"
          element={
            <Suspense fallback={<PageLoader />}>
              <SettingsPage />
            </Suspense>
          }
        />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<PageLoader />}>
              <AdminPage />
            </Suspense>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <Suspense fallback={<PageLoader />}>
              <ProjectDetailsPage />
            </Suspense>
          }
        />

        {/* Fallback routes redirects */}
        <Route path="*" element={<Navigate to="/search" replace />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
