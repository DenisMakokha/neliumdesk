import { Router } from 'express';
import { 
  uploadAttachment,
  getAttachment,
  deleteAttachment,
  uploadMiddleware 
} from '../controllers/attachment.controller';

export const attachmentRoutes = Router();

// Apply upload middleware to the upload route
attachmentRoutes.post('/:ticketId', uploadMiddleware, uploadAttachment);
attachmentRoutes.get('/:id', getAttachment);
attachmentRoutes.delete('/:id', deleteAttachment);