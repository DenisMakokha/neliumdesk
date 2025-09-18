import { Request, Response } from 'express';
import { DashboardService } from '../services/dashboard.service';

export class DashboardController {
  private dashboardService = new DashboardService();

  getExecutiveDashboard = async (req: Request, res: Response) => {
    try {
      const { dateRange, teams, priorities, categories, slaPolicy } = req.query;
      
      const filters = {
        dateRange: dateRange ? JSON.parse(dateRange as string) : undefined,
        teams: teams ? (teams as string).split(',') : undefined,
        priorities: priorities ? (priorities as string).split(',') : undefined,
        categories: categories ? (categories as string).split(',') : undefined,
        slaPolicy: slaPolicy as string
      };

      const data = await this.dashboardService.getExecutiveDashboard(filters);
      res.json(data);
    } catch (error) {
      console.error('Executive dashboard error:', error);
      res.status(500).json({ error: 'Failed to fetch executive dashboard data' });
    }
  };

  getOpsDashboard = async (req: Request, res: Response) => {
    try {
      const { dateRange, teams, priorities, categories, assignees } = req.query;
      
      const filters = {
        dateRange: dateRange ? JSON.parse(dateRange as string) : undefined,
        teams: teams ? (teams as string).split(',') : undefined,
        priorities: priorities ? (priorities as string).split(',') : undefined,
        categories: categories ? (categories as string).split(',') : undefined,
        assignees: assignees ? (assignees as string).split(',') : undefined
      };

      const data = await this.dashboardService.getOpsDashboard(filters);
      res.json(data);
    } catch (error) {
      console.error('Ops dashboard error:', error);
      res.status(500).json({ error: 'Failed to fetch ops dashboard data' });
    }
  };

  getAgentDashboard = async (req: Request, res: Response) => {
    try {
      const { agentId } = req.params;
      const { dateRange } = req.query;
      
      // Use provided agentId or current user's ID
      const targetAgentId = agentId || (req as any).user?.id;
      
      const filters = {
        dateRange: dateRange ? JSON.parse(dateRange as string) : undefined,
        agentId: targetAgentId
      };

      const data = await this.dashboardService.getAgentDashboard(filters);
      res.json(data);
    } catch (error) {
      console.error('Agent dashboard error:', error);
      res.status(500).json({ error: 'Failed to fetch agent dashboard data' });
    }
  };

  getClientDashboard = async (req: Request, res: Response) => {
    try {
      const { dateRange } = req.query;
      const userId = (req as any).user?.id;
      
      const filters = {
        dateRange: dateRange ? JSON.parse(dateRange as string) : undefined,
        userId
      };

      const data = await this.dashboardService.getClientDashboard(filters);
      res.json(data);
    } catch (error) {
      console.error('Client dashboard error:', error);
      res.status(500).json({ error: 'Failed to fetch client dashboard data' });
    }
  };
}
