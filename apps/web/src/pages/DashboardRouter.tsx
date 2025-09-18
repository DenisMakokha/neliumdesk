import { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ExecutiveDashboard } from '../components/dashboard/ExecutiveDashboard';
import { OpsDashboard } from '../components/dashboard/OpsDashboard';
import { AgentDashboard } from '../components/dashboard/AgentDashboard';
import { ClientPortalDashboard } from '../components/dashboard/ClientPortalDashboard';

// Mock user context - replace with actual auth context
const useAuth = () => ({
  user: {
    id: '1',
    name: 'John Doe',
    role: 'agent', // 'executive', 'ops', 'agent', 'client'
    permissions: ['read:tickets', 'write:tickets']
  }
});

interface DashboardTab {
  id: string;
  label: string;
  path: string;
  roles: string[];
  icon: string;
}

const DASHBOARD_TABS: DashboardTab[] = [
  {
    id: 'executive',
    label: 'Executive',
    path: '/dashboards/executive',
    roles: ['executive', 'admin'],
    icon: '📊'
  },
  {
    id: 'ops',
    label: 'Operations',
    path: '/dashboards/ops',
    roles: ['ops', 'team_lead', 'admin'],
    icon: '⚙️'
  },
  {
    id: 'agent',
    label: 'My Dashboard',
    path: '/dashboards/agent',
    roles: ['agent', 'ops', 'team_lead', 'admin'],
    icon: '👤'
  },
  {
    id: 'client',
    label: 'Support Portal',
    path: '/dashboards/client',
    roles: ['client', 'requester'],
    icon: '🎫'
  }
];

export function DashboardRouter() {
  const { user } = useAuth();
  const location = useLocation();
  
  // Filter tabs based on user role
  const availableTabs = DASHBOARD_TABS.filter(tab => 
    tab.roles.includes(user.role) || tab.roles.includes('admin')
  );

  // Get default dashboard based on role
  const getDefaultDashboard = () => {
    switch (user.role) {
      case 'executive':
      case 'admin':
        return '/dashboards/executive';
      case 'ops':
      case 'team_lead':
        return '/dashboards/ops';
      case 'agent':
        return '/dashboards/agent';
      case 'client':
      case 'requester':
        return '/dashboards/client';
      default:
        return '/dashboards/agent';
    }
  };

  const currentTab = availableTabs.find(tab => location.pathname.startsWith(tab.path));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Dashboard Navigation */}
      {availableTabs.length > 1 && (
        <div className="bg-white border-b border-slate-200">
          <div className="px-6">
            <nav className="flex space-x-8">
              {availableTabs.map((tab) => {
                const isActive = location.pathname.startsWith(tab.path);
                return (
                  <a
                    key={tab.id}
                    href={tab.path}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                      isActive
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Dashboard Content */}
      <Routes>
        <Route path="/" element={<Navigate to={getDefaultDashboard()} replace />} />
        <Route path="/executive" element={<ExecutiveDashboard />} />
        <Route path="/ops" element={<OpsDashboard />} />
        <Route path="/agent" element={<AgentDashboard />} />
        <Route path="/client" element={<ClientPortalDashboard />} />
        <Route path="*" element={<Navigate to={getDefaultDashboard()} replace />} />
      </Routes>
    </div>
  );
}
