export interface User {
  id: string;
  email: string;
  name: string;
  role: 'REQUESTER' | 'AGENT' | 'ADMIN';
  teamId?: string;
  team?: Team;
  createdAt: string;
  updatedAt: string;
}

export interface Team {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  color?: string;
  createdAt: string;
}

export interface Priority {
  id: string;
  name: string;
  level: number;
  color?: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  title: string;
  description?: string;
  status: 'NEW' | 'OPEN' | 'PENDING' | 'RESOLVED' | 'CLOSED';
  requesterId: string;
  requester?: User;
  assigneeId?: string;
  assignee?: User;
  teamId: string;
  team?: Team;
  categoryId?: string;
  category?: Category;
  priorityId?: string;
  priority?: Priority;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  comments?: Comment[];
  attachments?: Attachment[];
}

export interface Comment {
  id: string;
  content: string;
  ticketId: string;
  authorId: string;
  author?: User;
  is_internal: boolean;
  createdAt: string;
}

export interface Attachment {
  id: string;
  filename: string;
  original_name: string;
  mime_type: string;
  file_size: number;
  ticketId: string;
  uploadedById: string;
  uploadedBy?: User;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  user?: User;
  action: string;
  table: string;
  record_id: string;
  old_values?: any;
  new_values?: any;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface DashboardStats {
  totalTickets: number;
  resolvedTickets: number;
  pendingTickets: number;
  openTickets: number;
  closedTickets: number;
}