import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DonorDashboard from './pages/DonorDashboard';
import EmergencyRequests from './pages/EmergencyRequests';
import NearbyCamps from './pages/NearbyCamps';
import Rewards from './pages/Rewards';
import BloodJourney from './pages/BloodJourney';
import RareBloodRegistry from './pages/RareBloodRegistry';
import Appointments from './pages/Appointments';
import HospitalDashboard from './pages/HospitalDashboard';
import AdminDashboard from './pages/AdminDashboard';
import LabDashboard from './pages/LabDashboard';
import Pricing from './pages/Pricing';
import BusinessDashboard from './pages/BusinessDashboard';
import RevenueAnalytics from './pages/RevenueAnalytics';
import SubscriptionManagement from './pages/SubscriptionManagement';
import { motion, AnimatePresence } from 'motion/react';

// Simplified routes for other pages to avoid errors
const Placeholder = ({ title }: { title: string }) => (
  <div className="max-w-7xl mx-auto px-4 py-20 text-center">
    <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
    <p className="mt-4 text-gray-500 leading-relaxed max-w-2xl mx-auto">
      This page is under development as part of the LifeLink Smart Blood Donation Ecosystem. 
      Check back soon for features like real-time maps, appointment booking, and rewarding gamification.
    </p>
  </div>
);

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  
  return <>{children}</>;
}

function DashboardRedirect() {
  const { user, isLoading } = useAuth();
  
  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  if (user.role === 'admin') return <Navigate to="/admin" replace />;
  if (user.role === 'hospital') return <Navigate to="/hospital" replace />;
  if (user.role === 'laboratory') return <Navigate to="/lab" replace />;
  return <Navigate to="/donor" replace />;
}

function AnimatedRoutes() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          
          {/* Protected Routes */}
          <Route path="dashboard" element={<DashboardRedirect />} />
          <Route path="donor" element={
            <ProtectedRoute>
              <DonorDashboard />
            </ProtectedRoute>
          } />
          <Route path="hospital" element={
            <ProtectedRoute>
              <HospitalDashboard />
            </ProtectedRoute>
          } />
          <Route path="admin" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="lab" element={
            <ProtectedRoute>
              <LabDashboard />
            </ProtectedRoute>
          } />

          {/* Business & Revenue Model Routes */}
          <Route path="pricing" element={<Pricing />} />
          <Route path="business" element={
            <ProtectedRoute>
              <BusinessDashboard />
            </ProtectedRoute>
          } />
          <Route path="business/revenue" element={
            <ProtectedRoute>
              <RevenueAnalytics />
            </ProtectedRoute>
          } />
          <Route path="business/subscription" element={
            <ProtectedRoute>
              <SubscriptionManagement />
            </ProtectedRoute>
          } />
          
          {/* Feature Placeholders */}
          <Route path="camps" element={
            <ProtectedRoute>
              <NearbyCamps />
            </ProtectedRoute>
          } />
          <Route path="emergency" element={
            <ProtectedRoute>
              <EmergencyRequests />
            </ProtectedRoute>
          } />
          <Route path="rewards" element={
            <ProtectedRoute>
              <Rewards />
            </ProtectedRoute>
          } />
          <Route path="journey" element={
            <ProtectedRoute>
              <BloodJourney />
            </ProtectedRoute>
          } />
          <Route path="rare-registry" element={
            <ProtectedRoute>
              <RareBloodRegistry />
            </ProtectedRoute>
          } />
          <Route path="book" element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          } />
          <Route path="forgot-password" element={<Placeholder title="Reset Password" />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AnimatedRoutes />
    </AuthProvider>
  );
}
