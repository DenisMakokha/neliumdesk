import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { auth } from '../middleware/auth';
import { roleAuth } from '../middleware/roleAuth';

const router = Router();
const dashboardController = new DashboardController();

// Executive Dashboard - Admin/Executive only
router.get('/executive', 
  auth, 
  roleAuth(['admin', 'executive']), 
  dashboardController.getExecutiveDashboard
);

// Operations Dashboard - Ops/Team Lead/Admin
router.get('/ops', 
  auth, 
  roleAuth(['admin', 'ops', 'team_lead']), 
  dashboardController.getOpsDashboard
);

// Agent Dashboard - All internal users
router.get('/agent/:agentId?', 
  auth, 
  roleAuth(['admin', 'ops', 'team_lead', 'agent']), 
  dashboardController.getAgentDashboard
);

// Client Portal Dashboard - Client/Requester only
router.get('/client', 
  auth, 
  roleAuth(['client', 'requester']), 
  dashboardController.getClientDashboard
);

export default router;
