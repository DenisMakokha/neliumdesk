import { Router } from 'express';
import { 
  getAllTickets, 
  getTicketById, 
  createTicket, 
  updateTicket, 
  deleteTicket 
} from '../controllers/ticket.controller';

export const ticketRoutes = Router();

// Public routes (for authenticated users)
ticketRoutes.get('/', getAllTickets);
ticketRoutes.get('/:id', getTicketById);

// Protected routes (require authentication)
ticketRoutes.post('/', createTicket);
ticketRoutes.put('/:id', updateTicket);
ticketRoutes.delete('/:id', deleteTicket);