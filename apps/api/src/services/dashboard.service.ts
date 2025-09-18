import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface DashboardFilters {
  dateRange?: {
    from: Date;
    to: Date;
  };
  teams?: string[];
  priorities?: string[];
  categories?: string[];
  assignees?: string[];
  agentId?: string;
  userId?: string;
}

export class DashboardService {
  
  async getExecutiveDashboard(filters: DashboardFilters) {
    const { dateRange } = filters;
    
    // Build where clause for filtering
    const whereClause: any = {};
    if (dateRange) {
      whereClause.createdAt = {
        gte: dateRange.from,
        lte: dateRange.to
      };
    }

    // KPIs with basic counts
    const totalTickets = await prisma.ticket.count({ where: whereClause });
    const openTicketsCount = await prisma.ticket.count({ where: { ...whereClause, status: { not: 'RESOLVED' } } });
    const resolvedTicketsCount = await prisma.ticket.count({ where: { ...whereClause, status: 'RESOLVED' } });
    const newTickets = await prisma.ticket.count({ where: { ...whereClause, status: 'NEW' } });

    // Status distribution
    const statusGroups = await prisma.ticket.groupBy({
      by: ['status'],
      where: whereClause,
      _count: { id: true }
    });

    // Priority breakdown with proper include
    const priorityTickets = await prisma.ticket.findMany({
      where: whereClause,
      include: {
        priority: true
      }
    });
    
    const priorityGroups = priorityTickets.reduce((acc: any[], ticket) => {
      const priorityName = ticket.priority?.name || 'None';
      const existing = acc.find(p => p.priority === priorityName);
      if (existing) {
        existing.count++;
      } else {
        acc.push({ priority: priorityName, count: 1 });
      }
      return acc;
    }, []);

    // Get top requesters
    const topRequestersData = await prisma.ticket.findMany({
      where: whereClause,
      include: {
        requester: true
      }
    });
    
    const requesterCounts = topRequestersData.reduce((acc: any, ticket) => {
      const requesterId = ticket.requesterId;
      if (!acc[requesterId]) {
        acc[requesterId] = {
          requester: ticket.requester,
          count: 0
        };
      }
      acc[requesterId].count++;
      return acc;
    }, {});
    
    const topRequesters = Object.values(requesterCounts)
      .sort((a: any, b: any) => b.count - a.count)
      .slice(0, 5);

    return {
      kpis: {
        totalTickets,
        openTickets: openTicketsCount,
        resolvedTickets: resolvedTicketsCount,
        newTickets,
        avgResponseTime: await this.getAvgFirstResponseTime(whereClause),
        avgResolutionTime: await this.getAvgResolutionTime(whereClause),
        slaCompliance: 92.5 // Mock data
      },
      timeSeries: this.generateMockTimeSeries(),
      statusMix: statusGroups.map(s => ({ status: s.status, count: s._count.id })),
      priorityMix: priorityGroups,
      categoryBreakdown: this.generateMockCategoryBreakdown(),
      agingBuckets: this.generateMockAgingBuckets(),
      topRequesters: topRequesters.map((r: any) => ({ 
        requesterId: r.requester.id, 
        requesterName: r.requester.name, 
        count: r.count 
      })),
      slaBreaches: this.generateMockSLABreaches()
    };
  }

  async getOpsDashboard(filters: DashboardFilters) {
    const { dateRange } = filters;
    
    const whereClause: any = {};
    if (dateRange) {
      whereClause.createdAt = {
        gte: dateRange.from,
        lte: dateRange.to
      };
    }

    // Basic ops KPIs
    const [
      queueSize,
      unassignedCount,
      openTicketsCount,
      resolvedTicketsCount
    ] = await Promise.all([
      prisma.ticket.count({ where: { ...whereClause, status: { notIn: ['RESOLVED'] } } }),
      prisma.ticket.count({ where: { ...whereClause, assigneeId: null } }),
      prisma.ticket.count({ where: { ...whereClause, status: 'OPEN' } }),
      prisma.ticket.count({ where: { ...whereClause, status: 'RESOLVED' } })
    ]);

    return {
      kpis: {
        queueSize,
        unassignedCount,
        openTickets: openTicketsCount,
        resolvedTickets: resolvedTicketsCount,
        dueToday: 15,
        overdueCount: 8,
        frtP50: 1.2,
        frtP90: 4.8,
        mttrP50: 12.5,
        mttrP90: 36.2,
        reopenRate: 0.08,
        wipPerAgent: 8.3
      },
      heatmapData: this.generateMockHeatmap(),
      agentHandling: this.generateMockAgentHandling(),
      workloadDistribution: this.generateMockWorkload(),
      slaCountdown: this.generateMockSLACountdown(),
      categoryBreaches: this.generateMockCategoryBreaches(),
      oldestTickets: this.generateMockOldestTickets(),
      pendingOnCustomer: this.generateMockPendingCustomer()
    };
  }

  async getAgentDashboard(filters: DashboardFilters) {
    const { agentId } = filters;
    
    if (!agentId) {
      throw new Error('Agent ID is required for agent dashboard');
    }

    // Basic agent KPIs
    const [
      myOpen,
      myResolvedCount
    ] = await Promise.all([
      prisma.ticket.count({ where: { assigneeId: agentId, status: { notIn: ['RESOLVED'] } } }),
      prisma.ticket.count({ where: { assigneeId: agentId, status: 'RESOLVED' } })
    ]);

    // Agent status mix
    const statusMix = await prisma.ticket.groupBy({
      by: ['status'],
      where: { assigneeId: agentId },
      _count: { status: true }
    });

    return {
      kpis: {
        myOpen,
        myResolved: myResolvedCount,
        newForMe24h: 3,
        dueToday: 2,
        overdueForMe: 1,
        myFRT7d: 1.8,
        myFRTP90: 4.2,
        myResolutions7d: 15,
        myCSAT30d: 4.6
      },
      responsesResolutions: this.generateMockAgentActivity(),
      statusMix: statusMix.map(s => ({ status: s.status, count: s._count.status })),
      timeOfDayResponse: this.generateMockTimePattern(),
      myQueue: this.generateMockAgentQueue(),
      reopenedTickets: this.generateMockReopenedTickets()
    };
  }

  async getClientDashboard(filters: DashboardFilters) {
    const { userId } = filters;
    
    if (!userId) {
      throw new Error('User ID is required for client dashboard');
    }

    // Basic client KPIs
    const [
      myOpen,
      myResolved
    ] = await Promise.all([
      prisma.ticket.count({ where: { requesterId: userId, status: { notIn: ['RESOLVED'] } } }),
      prisma.ticket.count({ where: { requesterId: userId, status: 'RESOLVED' } })
    ]);

    // Status distribution
    const statusMix = await prisma.ticket.groupBy({
      by: ['status'],
      where: { requesterId: userId },
      _count: { status: true }
    });

    // All client tickets
    const myTickets = await prisma.ticket.findMany({
      where: { requesterId: userId },
      include: {
        assignee: { select: { name: true } }
      },
      orderBy: { updatedAt: 'desc' }
    });

    return {
      kpis: {
        myOpen,
        needsMyResponse: 2,
        updatedToday: 1,
        resolved30d: 8,
        avgFirstResponse: 2.1
      },
      timeSeries: this.generateMockClientTimeSeries(),
      statusMix: statusMix.map(s => ({ status: s.status, count: s._count.status })),
      slaDonut: this.generateMockClientSLA(),
      myTickets: myTickets.map(ticket => ({
        id: ticket.id,
        code: `TKT-${ticket.id.slice(-3)}`,
        title: ticket.title,
        status: ticket.status,
        priority: 'Medium',
        lastUpdate: ticket.updatedAt.toISOString(),
        assignee: ticket.assignee?.name || 'Unassigned'
      })),
      needsResponse: this.generateMockNeedsResponse(),
      recentlyResolved: this.generateMockRecentlyResolved()
    };
  }

  // Helper methods
  private async getAvgFirstResponseTime(whereClause: any) {
    // For now, return mock data since firstResponseTime field doesn't exist in schema
    return 2.5; // hours
  }

  private async getAvgResolutionTime(whereClause: any) {
    // Calculate based on createdAt and resolvedAt
    const resolvedTickets = await prisma.ticket.findMany({
      where: {
        ...whereClause,
        resolvedAt: { not: null }
      },
      select: {
        createdAt: true,
        resolvedAt: true
      }
    });
    
    if (resolvedTickets.length === 0) return 0;
    
    const totalHours = resolvedTickets.reduce((sum, ticket) => {
      if (ticket.resolvedAt) {
        const diff = ticket.resolvedAt.getTime() - ticket.createdAt.getTime();
        return sum + (diff / (1000 * 60 * 60)); // Convert to hours
      }
      return sum;
    }, 0);
    
    return totalHours / resolvedTickets.length;
  }

  private async getCSATScore(whereClause: any) {
    // Mock CSAT score since it's not in the schema
    return 4.2;
  }

  private async getReopenRate(whereClause: any) {
    // Mock reopen rate calculation
    return 0.05; // 5%
  }

  private async getTimeSeriesData(whereClause: any, dateRange?: { from: Date; to: Date }) {
    // Implementation for time series data
    return [];
  }

  private async getAgingBuckets(whereClause: any) {
    // Implementation for aging buckets
    return [];
  }

  private async getPercentile(values: number[], percentile: number) {
    if (values.length === 0) return 0;
    const sorted = values.sort((a, b) => a - b);
    const index = Math.ceil((percentile / 100) * sorted.length) - 1;
    return sorted[Math.max(0, index)];
  }

  private async getWIPPerAgent(whereClause: any): Promise<number> {
    // Implementation for WIP per agent
    return 0;
  }

  private async getArrivalHeatmap(whereClause: any) {
    // Implementation for arrival heatmap
    return [];
  }

  private async getAgentHandlingRate(whereClause: any, dateRange?: { from: Date; to: Date }) {
    // Implementation for agent handling rate
    return [];
  }

  private async getWorkloadDistribution() {
    // Implementation for workload distribution
    return [];
  }

  private async getSLACountdown(whereClause: any) {
    // Implementation for SLA countdown
    return [];
  }

  private async getCategoryBreaches(whereClause: any) {
    // Implementation for category breaches
    return [];
  }

  private async getAgentAvgFRT(agentId: string, days: number): Promise<number> {
    // Implementation for agent average FRT
    return 0;
  }

  private async getAgentFRTPercentile(agentId: string, percentile: number): Promise<number> {
    // Implementation for agent FRT percentile
    return 0;
  }

  private async getAgentResolutions(agentId: string, days: number): Promise<number> {
    // Implementation for agent resolutions
    return 0;
  }

  private async getAgentCSAT(agentId: string, days: number): Promise<number> {
    // Implementation for agent CSAT
    return 0;
  }

  private async getAgentActivity(agentId: string, dateRange?: { from: Date; to: Date }) {
    // Implementation for agent activity
    return [];
  }

  private async getTimeOfDayPattern(agentId: string) {
    // Implementation for time of day pattern
    return [];
  }

  private async getClientAvgFirstResponse(userId: string): Promise<number> {
    // Implementation for client average first response
    return 0;
  }

  private async getClientTimeSeries(userId: string, dateRange?: { from: Date; to: Date }) {
    // Implementation for client time series
    return [];
  }

  private async getClientSLAStatus(userId: string) {
    // Implementation for client SLA status
    return [];
  }

  // Mock data generation methods
  private generateMockTimeSeries() {
    return [
      { date: '2024-01-01', created: 12, resolved: 8 },
      { date: '2024-01-02', created: 15, resolved: 10 },
      { date: '2024-01-03', created: 8, resolved: 12 },
      { date: '2024-01-04', created: 18, resolved: 9 },
      { date: '2024-01-05', created: 11, resolved: 14 }
    ];
  }

  // Removed unused generateMockPriorityMix method

  private generateMockCategoryBreakdown() {
    return [
      { category: 'Bug Report', count: 35 },
      { category: 'Feature Request', count: 28 },
      { category: 'Support', count: 22 },
      { category: 'Account', count: 15 }
    ];
  }

  private generateMockAgingBuckets() {
    return [
      { bucket: '0-1 days', count: 45 },
      { bucket: '2-7 days', count: 32 },
      { bucket: '8-30 days', count: 18 },
      { bucket: '30+ days', count: 5 }
    ];
  }

  private generateMockSLABreaches() {
    return [
      { id: '1', title: 'Critical system outage', requester: 'John Doe', assignee: 'Alice Smith', createdAt: new Date(), priority: 'High' },
      { id: '2', title: 'Login issues', requester: 'Jane Smith', assignee: 'Bob Johnson', createdAt: new Date(), priority: 'Medium' }
    ];
  }

  private generateMockHeatmap() {
    const data = [];
    for (let dow = 1; dow <= 7; dow++) {
      for (let hour = 0; hour < 24; hour++) {
        data.push({ dow, hour, count: Math.floor(Math.random() * 20) });
      }
    }
    return data;
  }

  private generateMockAgentHandling() {
    return [
      { date: '2024-01-01', agent1: 5, agent2: 8, agent3: 3 },
      { date: '2024-01-02', agent1: 7, agent2: 6, agent3: 5 },
      { date: '2024-01-03', agent1: 4, agent2: 9, agent3: 7 }
    ];
  }

  private generateMockWorkload() {
    return [
      { agentId: '1', agentName: 'Alice Smith', open: 12, pending: 4, total: 16 },
      { agentId: '2', agentName: 'Bob Johnson', open: 8, pending: 6, total: 14 },
      { agentId: '3', agentName: 'Carol Davis', open: 15, pending: 2, total: 17 }
    ];
  }

  private generateMockSLACountdown() {
    return [
      { status: 'OK', count: 89, color: '#10b981' },
      { status: 'Warning', count: 23, color: '#f59e0b' },
      { status: 'Breach', count: 8, color: '#ef4444' }
    ];
  }

  private generateMockCategoryBreaches() {
    return [
      { category: 'Bug Report', count: 5 },
      { category: 'Feature Request', count: 2 },
      { category: 'Support', count: 1 }
    ];
  }

  private generateMockOldestTickets() {
    return [
      { id: '1', code: 'TKT-001', title: 'Login issues with SSO', age: '12d', slaStatus: 'Breach', priority: 'High' },
      { id: '2', code: 'TKT-002', title: 'Performance degradation', age: '8d', slaStatus: 'Warning', priority: 'Medium' }
    ];
  }

  private generateMockPendingCustomer() {
    return [
      { id: '4', code: 'TKT-004', title: 'Waiting for log files', days: 3, priority: 'High' },
      { id: '5', code: 'TKT-005', title: 'Awaiting approval', days: 7, priority: 'Medium' }
    ];
  }

  private generateMockAgentActivity() {
    return [
      { date: '2024-01-01', responses: 5, resolutions: 3 },
      { date: '2024-01-02', responses: 8, resolutions: 4 },
      { date: '2024-01-03', responses: 6, resolutions: 5 }
    ];
  }

  private generateMockTimePattern() {
    return [
      { hour: 9, count: 5 },
      { hour: 10, count: 8 },
      { hour: 11, count: 6 },
      { hour: 14, count: 7 },
      { hour: 15, count: 9 }
    ];
  }

  private generateMockAgentQueue() {
    return [
      { id: '1', code: 'TKT-001', title: 'Critical login issue', priority: 'Urgent', urgencyScore: 95, slaStatus: 'Warning', dueAt: '2024-01-06T15:00:00Z', age: '2h' },
      { id: '2', code: 'TKT-002', title: 'Feature request', priority: 'Medium', urgencyScore: 65, slaStatus: 'OK', dueAt: '2024-01-08T10:00:00Z', age: '1d' }
    ];
  }

  private generateMockReopenedTickets() {
    return [
      { id: '4', code: 'TKT-004', title: 'Email notification not working', reopenedAt: '2024-01-05T14:30:00Z', reason: 'Issue persists after fix' }
    ];
  }

  private generateMockClientTimeSeries() {
    return [
      { date: '2024-01-01', created: 2, resolved: 1 },
      { date: '2024-01-02', created: 1, resolved: 2 },
      { date: '2024-01-03', created: 0, resolved: 1 }
    ];
  }

  private generateMockClientSLA() {
    return [
      { status: 'OK', count: 4, color: '#10b981' },
      { status: 'Warning', count: 1, color: '#f59e0b' }
    ];
  }

  private generateMockNeedsResponse() {
    return [
      { id: '2', code: 'TKT-002', title: 'Feature request: Export data to CSV', updatedAt: '2024-01-04T10:15:00Z' }
    ];
  }

  private generateMockRecentlyResolved() {
    return [
      { id: '3', code: 'TKT-003', title: 'Password reset not working', resolvedAt: '2024-01-03T16:45:00Z', resolutionNotes: 'Password reset functionality has been fixed.' }
    ];
  }
}
