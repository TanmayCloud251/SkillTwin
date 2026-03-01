import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardOverview } from './pages/dashboard/Overview';
import { CareerSimulations } from './pages/dashboard/Simulations';
import { RoadmapPage } from './pages/dashboard/Roadmaps';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={
          <DashboardLayout>
            <DashboardOverview />
          </DashboardLayout>
        } />
        
        <Route path="/dashboard/simulations" element={
          <DashboardLayout>
            <CareerSimulations />
          </DashboardLayout>
        } />

        {/* Placeholder Routes for other dashboard pages */}
        <Route path="/dashboard/twin" element={
          <DashboardLayout>
            <div className="p-8 text-center">
              <h2 className="text-2xl font-bold">My Twin</h2>
              <p className="text-[#6B7280]">Your digital career replica is being analyzed.</p>
            </div>
          </DashboardLayout>
        } />

        <Route path="/dashboard/skills" element={
          <DashboardLayout>
            <div className="p-8 text-center">
              <h2 className="text-2xl font-bold">Skill Gap Report</h2>
              <p className="text-[#6B7280]">Detailed analysis of your technical and soft skill gaps.</p>
            </div>
          </DashboardLayout>
        } />

        <Route path="/dashboard/roadmaps" element={
          <DashboardLayout>
            <RoadmapPage />
          </DashboardLayout>
        } />

        <Route path="/dashboard/settings" element={
          <DashboardLayout>
            <div className="p-8 text-center">
              <h2 className="text-2xl font-bold">Settings</h2>
              <p className="text-[#6B7280]">Manage your account and preferences.</p>
            </div>
          </DashboardLayout>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
