import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = './uploads/';
    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    // Generate unique filename to prevent conflicts
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    // Allow only specific file types
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain', 'application/msword'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images, PDFs, and documents are allowed.'));
    }
  }
});

// Middleware for handling file uploads
export const uploadMiddleware = upload.single('attachment');

export const uploadAttachment = async (req: Request, res: Response): Promise<void> => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const { ticketId } = req.params;
    const { uploadedById } = req.body;

    // Validate ticket exists
    const ticketExists = await prisma.ticket.findUnique({
      where: { id: ticketId }
    });

    if (!ticketExists) {
      // Clean up uploaded file if ticket doesn't exist
      fs.unlinkSync(req.file.path);
      res.status(404).json({ error: 'Ticket not found' });
      return;
    }

    // Create attachment record
    const attachment = await prisma.attachment.create({
      data: {
        filename: req.file.filename,
        original_name: req.file.originalname,
        mime_type: req.file.mimetype,
        file_size: req.file.size,
        ticketId,
        uploadedById
      },
      select: {
        id: true,
        filename: true,
        original_name: true,
        mime_type: true,
        file_size: true,
        createdAt: true
      }
    });

    res.status(201).json(attachment);
  } catch (error: any) {
    // Clean up uploaded file on error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'Failed to upload attachment' });
  }
};

export const getAttachment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    const attachment = await prisma.attachment.findUnique({
      where: { id },
      select: {
        id: true,
        filename: true,
        original_name: true,
        mime_type: true,
        file_size: true,
        createdAt: true
      }
    });
    
    if (!attachment) {
      res.status(404).json({ error: 'Attachment not found' });
      return;
    }
    
    res.status(200).json(attachment);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch attachment' });
  }
};

export const deleteAttachment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    // Get attachment info before deleting
    const attachment = await prisma.attachment.findUnique({
      where: { id }
    });
    
    if (!attachment) {
      res.status(404).json({ error: 'Attachment not found' });
      return;
    }
    
    // Delete the file from disk
    const filePath = path.join('./uploads/', attachment.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    
    // Delete the database record
    await prisma.attachment.delete({
      where: { id }
    });
    
    res.status(200).json({ message: 'Attachment deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete attachment' });
  }
};