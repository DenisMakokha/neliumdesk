import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { DashboardFilters } from './filters/DashboardFilters';
import { KPIStrip } from './shared/KPICard';
import { LoadingState } from '../ui/LoadingSpinner';

interface ExecutiveKPIs {
  openTickets: number;
  newTickets: number;
  resolvedTickets: number;
  overdueTickets: number;
  avgFirstResponseTime: number;
  avgResolutionTime: number;
  slaCompliance: number;
  csat: number;
}

interface TimeSeriesData {
  date: string;
  created: number;
  resolved: number;
}

interface CategoryData {
  category: string;
  count: number;
}

interface PriorityData {
  priority: string;
  count: number;
  color: string;
}

interface AgingData {
  bucket: string;
  count: number;
}

interface SLABreach {
  ticketId: string;
  ticketCode: string;
  priority: string;
  type: 'FRT' | 'Resolution';
  delta: string;
  createdAt: string;
}

const COLORS = {
  low: '#64748b',
  medium: '#3b82f6',
  high: '#f59e0b',
  urgent: '#ef4444'
};

export function ExecutiveDashboard() {
  const [filters, setFilters] = useState<any>({
    dateRange: {
      from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      to: new Date(),
      label: '30d'
    },
    teams: [],
    priorities: [],
    categories: []
  });

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['executive-dashboard', filters],
    queryFn: async () => {
      // Mock data - replace with actual API call
      const mockData = {
        kpis: {
          openTickets: 247,
          newTickets: 89,
          resolvedTickets: 156,
          overdueTickets: 23,
          avgFirstResponseTime: 2.4,
          avgResolutionTime: 18.7,
          slaCompliance: 0.94,
          csat: 4.2
        } as ExecutiveKPIs,
        timeSeries: [
          { date: '2024-01-01', created: 12, resolved: 8 },
          { date: '2024-01-02', created: 15, resolved: 12 },
          { date: '2024-01-03', created: 8, resolved: 14 },
          { date: '2024-01-04', created: 18, resolved: 11 },
          { date: '2024-01-05', created: 14, resolved: 16 }
        ] as TimeSeriesData[],
        statusMix: [
          { date: '2024-01-01', open: 45, pending: 12, resolved: 8 },
          { date: '2024-01-02', open: 48, pending: 15, resolved: 12 },
          { date: '2024-01-03', open: 41, pending: 18, resolved: 14 }
        ],
        categoryData: [
          { category: 'Bug Report', count: 45 },
          { category: 'Feature Request', count: 32 },
          { category: 'Support', count: 28 },
          { category: 'Question', count: 15 }
        ] as CategoryData[],
        priorityData: [
          { priority: 'Low', count: 45, color: COLORS.low },
          { priority: 'Medium', count: 78, color: COLORS.medium },
          { priority: 'High', count: 34, color: COLORS.high },
          { priority: 'Urgent', count: 12, color: COLORS.urgent }
        ] as PriorityData[],
        agingData: [
          { bucket: '0-2d', count: 45 },
          { bucket: '3-7d', count: 32 },
          { bucket: '8-14d', count: 18 },
          { bucket: '15-30d', count: 12 },
          { bucket: '30d+', count: 8 }
        ] as AgingData[],
        topRequesters: [
          { name: 'John Smith', email: 'john@company.com', count: 12 },
          { name: 'Sarah Johnson', email: 'sarah@corp.com', count: 8 },
          { name: 'Mike Wilson', email: 'mike@startup.io', count: 7 }
        ],
        slaBreaches: [
          { ticketId: '1', ticketCode: 'TKT-001', priority: 'High', type: 'FRT' as const, delta: '2.5h', createdAt: '2024-01-05T10:30:00Z' },
          { ticketId: '2', ticketCode: 'TKT-002', priority: 'Urgent', type: 'Resolution' as const, delta: '6h', createdAt: '2024-01-04T15:20:00Z' }
        ] as SLABreach[]
      };
      return mockData;
    }
  });

  const kpis = dashboardData ? [
    {
      id: 'open',
      title: 'Open Tickets',
      value: dashboardData.kpis.openTickets,
      delta: { value: 12, isPositive: false, suffix: '%' },
      icon: '📋'
    },
    {
      id: 'new',
      title: 'New (Period)',
      value: dashboardData.kpis.newTickets,
      delta: { value: 8, isPositive: true, suffix: '%' },
      icon: '🆕'
    },
    {
      id: 'resolved',
      title: 'Resolved (Period)',
      value: dashboardData.kpis.resolvedTickets,
      delta: { value: 15, isPositive: true, suffix: '%' },
      icon: '✅'
    },
    {
      id: 'overdue',
      title: 'Overdue',
      value: dashboardData.kpis.overdueTickets,
      delta: { value: 5, isPositive: false, suffix: '%' },
      icon: '⚠️'
    },
    {
      id: 'frt',
      title: 'Avg First Response',
      value: `${dashboardData.kpis.avgFirstResponseTime}h`,
      delta: { value: 0.3, isPositive: false, suffix: 'h' },
      icon: '⚡'
    },
    {
      id: 'mttr',
      title: 'Avg Resolution Time',
      value: `${dashboardData.kpis.avgResolutionTime}h`,
      delta: { value: 2.1, isPositive: false, suffix: 'h' },
      icon: '🔧'
    },
    {
      id: 'sla',
      title: 'SLA Compliance',
      value: `${Math.round(dashboardData.kpis.slaCompliance * 100)}%`,
      delta: { value: 2, isPositive: true, suffix: '%' },
      icon: '🎯'
    },
    {
      id: 'csat',
      title: 'CSAT',
      value: dashboardData.kpis.csat.toFixed(1),
      delta: { value: 0.2, isPositive: true },
      icon: '⭐'
    }
  ] : [];

  if (isLoading) {
    return <LoadingState message="Loading executive dashboard..." />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <h1 className="text-2xl font-semibold text-slate-900">Executive Overview</h1>
        <p className="text-sm text-slate-600 mt-1">Organization-wide metrics and trends</p>
      </div>

      <DashboardFilters
        showTeamFilter={true}
        showAssigneeFilter={false}
        showSlaFilter={true}
        onFiltersChange={setFilters}
      />

      <div className="p-6">
        {/* KPI Strip */}
        <KPIStrip kpis={kpis} />

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Created vs Resolved */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Created vs Resolved</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={dashboardData?.timeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend verticalAlign="top" height={24} />
                <Line 
                  type="monotone" 
                  dataKey="created" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={false} 
                  name="Created"
                />
                <Line 
                  type="monotone" 
                  dataKey="resolved" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={false} 
                  name="Resolved"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Status Mix */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Status Distribution</h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={dashboardData?.statusMix}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend verticalAlign="top" height={24} />
                <Area 
                  type="monotone" 
                  dataKey="open" 
                  stackId="1" 
                  stroke="#3b82f6" 
                  fill="#3b82f6" 
                  fillOpacity={0.6}
                  name="Open"
                />
                <Area 
                  type="monotone" 
                  dataKey="pending" 
                  stackId="1" 
                  stroke="#f59e0b" 
                  fill="#f59e0b" 
                  fillOpacity={0.6}
                  name="Pending"
                />
                <Area 
                  type="monotone" 
                  dataKey="resolved" 
                  stackId="1" 
                  stroke="#10b981" 
                  fill="#10b981" 
                  fillOpacity={0.6}
                  name="Resolved"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* By Category */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">By Category</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={dashboardData?.categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Priority Mix */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Priority Mix</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={dashboardData?.priorityData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="count"
                  label={({ priority, percent }) => `${priority} ${(percent * 100).toFixed(0)}%`}
                >
                  {dashboardData?.priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Aging Buckets */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Aging Buckets</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={dashboardData?.agingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="bucket" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Requesters */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Top Requesters</h3>
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Name</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Email</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Count</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {dashboardData?.topRequesters.map((requester, index) => (
                    <tr key={index}>
                      <td className="px-4 py-2 text-sm text-slate-900">{requester.name}</td>
                      <td className="px-4 py-2 text-sm text-slate-600">{requester.email}</td>
                      <td className="px-4 py-2 text-sm font-medium text-slate-900">{requester.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SLA Breaches */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Recent SLA Breaches</h3>
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Ticket</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Priority</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Type</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Delta</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {dashboardData?.slaBreaches.map((breach) => (
                    <tr key={breach.ticketId}>
                      <td className="px-4 py-2 text-sm font-medium text-blue-600">{breach.ticketCode}</td>
                      <td className="px-4 py-2 text-sm text-slate-900">{breach.priority}</td>
                      <td className="px-4 py-2 text-sm text-slate-600">{breach.type}</td>
                      <td className="px-4 py-2 text-sm font-medium text-red-600">+{breach.delta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
