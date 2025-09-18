import axios from 'axios';

const API_BASE_URL = '/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const login = (email: string, password: string) => {
  return api.post('/auth/login', { email, password });
};

export const register = (name: string, email: string, password: string, role?: string) => {
  return api.post('/auth/register', { name, email, password, role });
};

// User endpoints
export const getUsers = () => {
  return api.get('/users');
};

export const getUser = (id: string) => {
  return api.get(`/users/${id}`);
};

export const createUser = (data: any) => {
  return api.post('/users', data);
};

export const updateUser = (id: string, data: any) => {
  return api.put(`/users/${id}`, data);
};

export const deleteUser = (id: string) => {
  return api.delete(`/users/${id}`);
};

// Ticket endpoints
export const getTickets = async () => {
  const response = await api.get('/tickets');
  return response.data;
};

export const getTicket = (id: string) => {
  return api.get(`/tickets/${id}`);
};

export const createTicket = (data: any) => {
  return api.post('/tickets', data);
};

export const updateTicket = (id: string, data: any) => {
  return api.put(`/tickets/${id}`, data);
};

export const deleteTicket = (id: string) => {
  return api.delete(`/tickets/${id}`);
};

// Comment endpoints
export const getComments = (ticketId: string) => {
  return api.get(`/tickets/${ticketId}/comments`);
};

export const addComment = (ticketId: string, data: any) => {
  return api.post(`/tickets/${ticketId}/comments`, data);
};

// Attachment endpoints
export const uploadAttachment = (ticketId: string, formData: FormData) => {
  return api.post(`/attachments/${ticketId}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getAttachment = (id: string) => {
  return api.get(`/attachments/${id}`);
};

export const deleteAttachment = (id: string) => {
  return api.delete(`/attachments/${id}`);
};

// Dashboard stats
export const getDashboardStats = () => {
  return api.get('/dashboard/stats');
};

export default api;