import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { DashboardFilters } from './filters/DashboardFilters';
import { KPIStrip } from './shared/KPICard';
import { LoadingState } from '../ui/LoadingSpinner';
import { Button } from '../ui/Button';

interface ClientKPIs {
  myOpen: number;
  needsMyResponse: number;
  updatedToday: number;
  resolved30d: number;
  avgFirstResponse: number;
}

interface MyTicketItem {
  id: string;
  code: string;
  title: string;
  status: string;
  priority: string;
  lastUpdate: string;
  assignee: string;
}

interface RecentlyResolved {
  id: string;
  code: string;
  title: string;
  resolvedAt: string;
  resolutionNotes: string;
}

const STATUS_COLORS = {
  'Open': '#3b82f6',
  'Pending': '#f59e0b',
  'Resolved': '#10b981',
  'Closed': '#64748b'
};

export function ClientPortalDashboard() {
  const [filters, setFilters] = useState<any>({
    dateRange: {
      from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      to: new Date(),
      label: '30d'
    }
  });

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['client-portal-dashboard', filters],
    queryFn: async () => {
      // Mock data - replace with actual API call
      const mockData = {
        kpis: {
          myOpen: 5,
          needsMyResponse: 2,
          updatedToday: 1,
          resolved30d: 8,
          avgFirstResponse: 2.1
        } as ClientKPIs,
        timeSeries: [
          { date: '2024-01-01', created: 2, resolved: 1 },
          { date: '2024-01-02', created: 1, resolved: 2 },
          { date: '2024-01-03', created: 0, resolved: 1 },
          { date: '2024-01-04', created: 3, resolved: 0 },
          { date: '2024-01-05', created: 1, resolved: 2 }
        ],
        statusMix: [
          { status: 'Open', count: 3, color: STATUS_COLORS.Open },
          { status: 'Pending', count: 2, color: STATUS_COLORS.Pending },
          { status: 'Resolved', count: 8, color: STATUS_COLORS.Resolved }
        ],
        slaDonut: [
          { status: 'OK', count: 4, color: '#10b981' },
          { status: 'Warning', count: 1, color: '#f59e0b' }
        ],
        myTickets: [
          { 
            id: '1', 
            code: 'TKT-001', 
            title: 'Unable to access dashboard after login', 
            status: 'Open', 
            priority: 'High',
            lastUpdate: '2024-01-05T14:30:00Z',
            assignee: 'Alice Smith'
          },
          { 
            id: '2', 
            code: 'TKT-002', 
            title: 'Feature request: Export data to CSV', 
            status: 'Pending', 
            priority: 'Medium',
            lastUpdate: '2024-01-04T10:15:00Z',
            assignee: 'Bob Johnson'
          },
          { 
            id: '3', 
            code: 'TKT-003', 
            title: 'Password reset not working', 
            status: 'Resolved', 
            priority: 'High',
            lastUpdate: '2024-01-03T16:45:00Z',
            assignee: 'Carol Davis'
          }
        ] as MyTicketItem[],
        needsResponse: [
          { 
            id: '2', 
            code: 'TKT-002', 
            title: 'Feature request: Export data to CSV', 
            updatedAt: '2024-01-04T10:15:00Z'
          }
        ],
        recentlyResolved: [
          { 
            id: '3', 
            code: 'TKT-003', 
            title: 'Password reset not working', 
            resolvedAt: '2024-01-03T16:45:00Z',
            resolutionNotes: 'Password reset functionality has been fixed. Please try again.'
          },
          { 
            id: '4', 
            code: 'TKT-004', 
            title: 'Billing inquiry about subscription', 
            resolvedAt: '2024-01-02T11:20:00Z',
            resolutionNotes: 'Billing issue resolved. Refund has been processed.'
          }
        ] as RecentlyResolved[]
      };
      return mockData;
    }
  });

  const kpis = dashboardData ? [
    {
      id: 'my-open',
      title: 'My Open Tickets',
      value: dashboardData.kpis.myOpen,
      icon: '📋'
    },
    {
      id: 'needs-response',
      title: 'Needs My Response',
      value: dashboardData.kpis.needsMyResponse,
      delta: { value: 1, isPositive: false },
      icon: '💬'
    },
    {
      id: 'updated-today',
      title: 'Updated Today',
      value: dashboardData.kpis.updatedToday,
      icon: '🔄'
    },
    {
      id: 'resolved-30d',
      title: 'Resolved (30d)',
      value: dashboardData.kpis.resolved30d,
      delta: { value: 2, isPositive: true },
      icon: '✅'
    },
    {
      id: 'avg-frt',
      title: 'Avg First Response',
      value: `${dashboardData.kpis.avgFirstResponse}h`,
      icon: '⚡'
    }
  ] : [];

  if (isLoading) {
    return <LoadingState message="Loading your tickets..." />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">My Support Portal</h1>
            <p className="text-sm text-slate-600 mt-1">Track your requests and get help</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            + New Ticket
          </Button>
        </div>
      </div>

      <DashboardFilters
        showTeamFilter={false}
        showAssigneeFilter={false}
        showSlaFilter={false}
        onFiltersChange={setFilters}
      />

      <div className="p-6">
        {/* KPI Strip */}
        <KPIStrip kpis={kpis} />

        {/* Support Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-blue-900 mb-2">📞 Support Hours</h3>
            <p className="text-sm text-blue-800 mb-2">
              <strong>Business Hours:</strong> Mon-Fri 9AM-6PM EST
            </p>
            <p className="text-sm text-blue-800">
              <strong>Emergency:</strong> 24/7 for High/Urgent tickets
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-green-900 mb-2">🎯 SLA Commitments</h3>
            <p className="text-sm text-green-800 mb-1">
              <strong>High Priority:</strong> 4h first response, 24h resolution
            </p>
            <p className="text-sm text-green-800">
              <strong>Medium/Low:</strong> 8h first response, 72h resolution
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-amber-900 mb-2">📢 Announcements</h3>
            <p className="text-sm text-amber-800">
              Scheduled maintenance: Jan 15, 2024 2-4 AM EST. Services may be briefly unavailable.
            </p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* My Created vs Resolved */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">My Tickets Over Time</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={dashboardData?.timeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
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

          {/* My Status Mix */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Status Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={dashboardData?.statusMix}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="count"
                  label={({ status, percent }) => `${status} ${(percent * 100).toFixed(0)}%`}
                >
                  {dashboardData?.statusMix.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* SLA Status */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-medium text-slate-900 mb-4">SLA Status</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={dashboardData?.slaDonut}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="count"
                  label={({ status, percent }) => `${status} ${(percent * 100).toFixed(0)}%`}
                >
                  {dashboardData?.slaDonut.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tables with Tabs */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="border-b border-slate-200">
            <nav className="flex space-x-8 px-6">
              <button className="border-b-2 border-blue-500 py-4 px-1 text-sm font-medium text-blue-600">
                All My Tickets
              </button>
              <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-slate-500 hover:text-slate-700">
                Needs My Response
              </button>
              <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-slate-500 hover:text-slate-700">
                Recently Resolved
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* All My Tickets Table */}
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Code</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Priority</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Last Update</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Assignee</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {dashboardData?.myTickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-slate-50">
                      <td className="px-4 py-4 text-sm font-medium text-blue-600">
                        <button className="hover:underline">{ticket.code}</button>
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-900 max-w-xs truncate">{ticket.title}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          ticket.status === 'Open' ? 'bg-blue-100 text-blue-800' :
                          ticket.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          ticket.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                          'bg-slate-100 text-slate-800'
                        }`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          ticket.priority === 'High' ? 'bg-red-100 text-red-800' :
                          ticket.priority === 'Medium' ? 'bg-blue-100 text-blue-800' :
                          'bg-slate-100 text-slate-800'
                        }`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-600">
                        {new Date(ticket.lastUpdate).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-900">{ticket.assignee}</td>
                      <td className="px-4 py-4 text-sm">
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            Comment
                          </Button>
                          <Button variant="ghost" size="sm">
                            Attach
                          </Button>
                        </div>
                      </td>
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
