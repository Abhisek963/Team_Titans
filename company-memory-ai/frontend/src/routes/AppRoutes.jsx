import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

import Login from '../pages/Login';
import Register from '../pages/Register';
import AIWorkspace from '../pages/AIWorkspace';
import Chat from '../pages/Chat';
import Upload from '../pages/Upload';
import KnowledgeGraph from '../pages/KnowledgeGraph';
import Search from '../pages/Search';
import Integrations from '../pages/Integrations';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import Admin from '../pages/Admin';
import ProjectsPage from '../pages/Projects/ProjectsPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Unauthenticated Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Main Layout Protected Routes Placeholder */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<AIWorkspace />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/graph" element={<KnowledgeGraph />} />
        <Route path="/search" element={<Search />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/admin" element={<Admin />} />
      </Route>

      {/* Fallback redirect */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
