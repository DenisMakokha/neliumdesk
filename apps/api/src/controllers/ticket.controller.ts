import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllTickets = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      status,
      priorityId,
      categoryId,
      teamId,
      requesterId,
      assigneeId,
      page = 1,
      limit = 10,
      sort = 'createdAt',
      order = 'desc'
    } = req.query;

    // Build where clause
    const where: any = {};
    
    if (status) where.status = status;
    if (priorityId) where.priorityId = priorityId;
    if (categoryId) where.categoryId = categoryId;
    if (teamId) where.teamId = teamId;
    if (requesterId) where.requesterId = requesterId;
    if (assigneeId) where.assigneeId = assigneeId;

    // Build orderBy clause
    const orderBy: any = {};
    orderBy[sort as string] = order;

    // Calculate pagination
    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const [tickets, total] = await Promise.all([
      prisma.ticket.findMany({
        where,
        orderBy,
        skip,
        take,
        select: {
          id: true,
          title: true,
          description: true,
          status: true,
          requester: {
            select: {
              name: true,
              email: true
            }
          },
          assignee: {
            select: {
              name: true,
              email: true
            }
          },
          team: {
            select: {
              name: true
            }
          },
          priority: {
            select: {
              name: true,
              color: true
            }
          },
          category: {
            select: {
              name: true,
              color: true
            }
          },
          createdAt: true,
          updatedAt: true
        }
      }),
      prisma.ticket.count({ where })
    ]);

    res.status(200).json({
      tickets,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
};

export const getTicketById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    const ticket = await prisma.ticket.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        requester: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        assignee: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        team: {
          select: {
            id: true,
            name: true
          }
        },
        priority: {
          select: {
            id: true,
            name: true,
            color: true
          }
        },
        category: {
          select: {
            id: true,
            name: true,
            color: true
          }
        },
        comments: {
          select: {
            id: true,
            content: true,
            author: {
              select: {
                name: true
              }
            },
            createdAt: true
          },
          orderBy: {
            createdAt: 'asc'
          }
        },
        attachments: {
          select: {
            id: true,
            filename: true,
            original_name: true,
            mime_type: true,
            file_size: true,
            createdAt: true
          }
        },
        createdAt: true,
        updatedAt: true,
        resolvedAt: true
      }
    });
    
    if (!ticket) {
      res.status(404).json({ error: 'Ticket not found' });
      return;
    }
    
    res.status(200).json(ticket);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch ticket' });
  }
};

export const createTicket = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      title,
      description,
      requesterId,
      assigneeId,
      teamId,
      categoryId,
      priorityId
    } = req.body;

    const ticket = await prisma.ticket.create({
      data: {
        title,
        description,
        requesterId,
        assigneeId,
        teamId,
        categoryId,
        priorityId
      },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        requester: {
          select: {
            name: true,
            email: true
          }
        },
        assignee: {
          select: {
            name: true,
            email: true
          }
        },
        team: {
          select: {
            name: true
          }
        },
        priority: {
          select: {
            name: true,
            color: true
          }
        },
        category: {
          select: {
            name: true,
            color: true
          }
        },
        createdAt: true,
        updatedAt: true
      }
    });
    
    res.status(201).json(ticket);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create ticket' });
  }
};

export const updateTicket = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedTicket = await prisma.ticket.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        requester: {
          select: {
            name: true,
            email: true
          }
        },
        assignee: {
          select: {
            name: true,
            email: true
          }
        },
        team: {
          select: {
            name: true
          }
        },
        priority: {
          select: {
            name: true,
            color: true
          }
        },
        category: {
          select: {
            name: true,
            color: true
          }
        },
        createdAt: true,
        updatedAt: true
      }
    });
    
    res.status(200).json(updatedTicket);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update ticket' });
  }
};

export const deleteTicket = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    await prisma.ticket.delete({
      where: { id }
    });
    
    res.status(200).json({ message: 'Ticket deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete ticket' });
  }
};