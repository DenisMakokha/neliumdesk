import { useState } from 'react';
import { ExecutiveDashboard } from '../components/dashboard/ExecutiveDashboard';
import { AgentDashboard } from '../components/dashboard/AgentDashboard';
import { OpsDashboard } from '../components/dashboard/OpsDashboard';
import { ClientDashboard } from '../components/dashboard/ClientDashboard';

type DashboardType = 'executive' | 'ops' | 'agent' | 'client';

export function DashboardPage() {
  const [activeDashboard, setActiveDashboard] = useState<DashboardType>('executive');

  const dashboards = [
    { id: 'executive', name: 'Executive Overview', icon: '📊' },
    { id: 'ops', name: 'Ops Dashboard', icon: '⚙️' },
    { id: 'agent', name: 'Agent Dashboard', icon: '🎯' },
    { id: 'client', name: 'Client Portal', icon: '👤' }
  ];

  const renderDashboard = () => {
    switch (activeDashboard) {
      case 'executive':
        return <ExecutiveDashboard />;
      case 'ops':
        return <OpsDashboard />;
      case 'agent':
        return <AgentDashboard />;
      case 'client':
        return <ClientDashboard />;
      default:
        return <ExecutiveDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Dashboards</h1>
            <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
              {dashboards.map((dashboard) => (
                <button
                  key={dashboard.id}
                  onClick={() => setActiveDashboard(dashboard.id as DashboardType)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeDashboard === dashboard.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <span>{dashboard.icon}</span>
                  {dashboard.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="dashboard-content">
        {renderDashboard()}
      </div>
    </div>
  );
}
