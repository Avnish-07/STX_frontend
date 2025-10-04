import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';
import IntegrationStatus from './pages/IntegrationStatus';
import AIAgents from './pages/AIAgents';
import Analytics from './pages/Analytics';
import Configuration from './pages/Configuration';
import ActivityLog from './pages/ActivityLog';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="integration" element={<IntegrationStatus />} />
          <Route path="agents" element={<AIAgents />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="configuration" element={<Configuration />} />
          <Route path="activity-log" element={<ActivityLog />} />
        </Route>
      </Routes>
    </Router>
  )
}
