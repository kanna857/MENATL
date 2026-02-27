
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Chat from '@/pages/Chat';
import Appointments from '@/pages/Appointments';
import FocusMode from '@/pages/FocusMode';
import Health from '@/pages/Health';
import HealthHub from '@/pages/HealthHub';
import AICore from '@/pages/AICore';
import Settings from '@/pages/Settings';
import NotFound from '@/pages/NotFound';
import AppLayout from '@/components/AppLayout';
import FamilyDashboard from '@/pages/FamilyDashboard';
import HealthDashboard from '@/pages/HealthDashboard';
import Updates from '@/pages/Updates';
import SOS from '@/pages/SOS';

const App: React.FC = () => {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/chat" replace />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/focus" element={<FocusMode />} />
          <Route path="/health" element={<Health />} />
          <Route path="/health-hub" element={<HealthHub />} />
          <Route path="/ai-core" element={<AICore />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/family-dashboard" element={<FamilyDashboard />} />
          <Route path="/health-dashboard" element={<HealthDashboard />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppLayout>
    </Router>
  );
};

export default App;
