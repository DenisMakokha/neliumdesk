import api from './api';

export interface DashboardFilters {
  dateRange?: {
    from: Date;
    to: Date;
  };
  teamId?: string;
  priority?: string;
  category?: string;
  agentId?: string;
  userId?: string;
}

export interface ExecutiveDashboardData {
  kpis: {
    totalTickets: number;
    openTickets: number;
    resolvedTickets: number;
    newTickets: number;
    avgResponseTime: number;
    avgResolutionTime: number;
    slaCompliance: number;
  };
  timeSeries: Array<{
    date: string;
    created: number;
    resolved: number;
  }>;
  statusMix: Array<{
    status: string;
    count: number;
  }>;
  priorityMix: Array<{
    priority: string;
    count: number;
  }>;
  categoryBreakdown: Array<{
    category: string;
    count: number;
  }>;
  agingBuckets: Array<{
    bucket: string;
    count: number;
  }>;
  topRequesters: Array<{
    requesterId: string;
    requesterName: string;
    count: number;
  }>;
  slaBreaches: Array<{
    id: string;
    title: string;
    requester: string;
    assignee: string;
    createdAt: Date;
    priority: string;
  }>;
}

export interface OpsDashboardData {
  kpis: {
    queueSize: number;
    unassignedCount: number;
    openTickets: number;
    resolvedTickets: number;
    dueToday: number;
    overdueCount: number;
    frtP50: number;
    frtP90: number;
    mttrP50: number;
    mttrP90: number;
    reopenRate: number;
    wipPerAgent: number;
  };
  heatmapData: Array<{
    dow: number;
    hour: number;
    count: number;
  }>;
  agentHandlingRate: Array<{
    date: string;
    agent1: number;
    agent2: number;
    agent3: number;
  }>;
  workloadDistribution: Array<{
    agentId: string;
    agentName: string;
    open: number;
    pending: number;
    total: number;
  }>;
  slaCountdown: Array<{
    status: string;
    count: number;
    color: string;
  }>;
  categoryBreaches: Array<{
    category: string;
    count: number;
  }>;
  oldestTickets: Array<{
    id: string;
    code: string;
    title: string;
    age: string;
    slaStatus: string;
    priority: string;
  }>;
  pendingCustomer: Array<{
    id: string;
    code: string;
    title: string;
    days: number;
    priority: string;
  }>;
}

export interface AgentDashboardData {
  kpis: {
    myOpen: number;
    myResolved: number;
    newForMe24h: number;
    dueToday: number;
    overdueForMe: number;
    myFRT7d: number;
    myFRTP90: number;
    myResolutions7d: number;
    myCSAT30d: number;
  };
  responsesResolutions: Array<{
    date: string;
    responses: number;
    resolutions: number;
  }>;
  statusMix: Array<{
    status: string;
    count: number;
  }>;
  timeOfDayResponse: Array<{
    hour: number;
    count: number;
  }>;
  myQueue: Array<{
    id: string;
    code: string;
    title: string;
    priority: string;
    urgencyScore: number;
    slaStatus: string;
    dueAt: string;
    age: string;
  }>;
  reopenedTickets: Array<{
    id: string;
    code: string;
    title: string;
    reopenedAt: string;
    reason: string;
  }>;
}

export interface ClientDashboardData {
  kpis: {
    myOpen: number;
    myResolved: number;
    avgFirstResponse: number;
    avgResolution: number;
  };
  timeSeries: Array<{
    date: string;
    created: number;
    resolved: number;
  }>;
  statusMix: Array<{
    status: string;
    count: number;
  }>;
  slaStatus: Array<{
    status: string;
    count: number;
    color: string;
  }>;
  allTickets: Array<{
    id: string;
    code: string;
    title: string;
    status: string;
    priority: string;
    lastUpdate: string;
    assignee: string;
  }>;
  needsResponse: Array<{
    id: string;
    code: string;
    title: string;
    updatedAt: string;
  }>;
  recentlyResolved: Array<{
    id: string;
    code: string;
    title: string;
    resolvedAt: string;
    resolutionNotes: string;
  }>;
}

export const dashboardApi = {
  async getExecutiveDashboard(filters?: DashboardFilters): Promise<ExecutiveDashboardData> {
    const params = new URLSearchParams();
    if (filters?.dateRange) {
      params.append('from', filters.dateRange.from.toISOString());
      params.append('to', filters.dateRange.to.toISOString());
    }
    if (filters?.teamId) params.append('teamId', filters.teamId);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.category) params.append('category', filters.category);

    const response = await api.get(`/dashboard/executive?${params.toString()}`);
    return response.data;
  },

  async getOpsDashboard(filters?: DashboardFilters): Promise<OpsDashboardData> {
    const params = new URLSearchParams();
    if (filters?.dateRange) {
      params.append('from', filters.dateRange.from.toISOString());
      params.append('to', filters.dateRange.to.toISOString());
    }
    if (filters?.teamId) params.append('teamId', filters.teamId);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.category) params.append('category', filters.category);

    const response = await api.get(`/dashboard/ops?${params.toString()}`);
    return response.data;
  },

  async getAgentDashboard(agentId: string, filters?: DashboardFilters): Promise<AgentDashboardData> {
    const params = new URLSearchParams();
    params.append('agentId', agentId);
    if (filters?.dateRange) {
      params.append('from', filters.dateRange.from.toISOString());
      params.append('to', filters.dateRange.to.toISOString());
    }
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.category) params.append('category', filters.category);

    const response = await api.get(`/dashboard/agent?${params.toString()}`);
    return response.data;
  },

  async getClientDashboard(userId: string, filters?: DashboardFilters): Promise<ClientDashboardData> {
    const params = new URLSearchParams();
    params.append('userId', userId);
    if (filters?.dateRange) {
      params.append('from', filters.dateRange.from.toISOString());
      params.append('to', filters.dateRange.to.toISOString());
    }
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.category) params.append('category', filters.category);

    const response = await api.get(`/dashboard/client?${params.toString()}`);
    return response.data;
  }
};
