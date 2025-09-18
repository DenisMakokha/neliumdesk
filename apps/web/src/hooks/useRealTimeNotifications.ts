import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

interface Notification {
  id: string;
  type: 'ticket_created' | 'ticket_updated' | 'comment_added' | 'assignment_changed';
  title: string;
  message: string;
  ticketId?: string;
  timestamp: string;
  read: boolean;
}

export function useRealTimeNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const queryClient = useQueryClient();

  useEffect(() => {
    // In a real implementation, this would connect to WebSocket or Server-Sent Events
    // For now, we'll simulate with periodic polling
    const pollInterval = setInterval(() => {
      // Simulate receiving notifications
      const mockNotifications = [
        {
          id: `notif-${Date.now()}`,
          type: 'ticket_updated' as const,
          title: 'Ticket Updated',
          message: 'Ticket #123 status changed to In Progress',
          ticketId: '123',
          timestamp: new Date().toISOString(),
          read: false
        }
      ];

      // Only add notifications occasionally to avoid spam
      if (Math.random() > 0.95) {
        setNotifications(prev => [...mockNotifications, ...prev].slice(0, 50));
        setUnreadCount(prev => prev + mockNotifications.length);
        
        // Invalidate queries to refresh data
        queryClient.invalidateQueries({ queryKey: ['tickets'] });
      }
    }, 10000); // Poll every 10 seconds

    return () => clearInterval(pollInterval);
  }, [queryClient]);

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId 
          ? { ...notif, read: true }
          : notif
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
    setUnreadCount(0);
  };

  const clearNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications
  };
}

// WebSocket implementation for real-time notifications
export function useWebSocketNotifications() {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [connected, setConnected] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    // In production, replace with your WebSocket server URL
    const wsUrl = process.env.NODE_ENV === 'production' 
      ? 'wss://your-api.com/ws' 
      : 'ws://localhost:3001/ws';

    try {
      const ws = new WebSocket(wsUrl);
      
      ws.onopen = () => {
        setConnected(true);
        console.log('WebSocket connected');
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          // Handle different types of real-time updates
          switch (data.type) {
            case 'ticket_updated':
              queryClient.invalidateQueries({ queryKey: ['tickets'] });
              queryClient.invalidateQueries({ queryKey: ['ticket', data.ticketId] });
              break;
            case 'comment_added':
              queryClient.invalidateQueries({ queryKey: ['ticket', data.ticketId] });
              break;
            case 'assignment_changed':
              queryClient.invalidateQueries({ queryKey: ['tickets'] });
              break;
          }
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      ws.onclose = () => {
        setConnected(false);
        console.log('WebSocket disconnected');
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setConnected(false);
      };

      setSocket(ws);

      return () => {
        ws.close();
      };
    } catch (error) {
      console.error('Failed to connect to WebSocket:', error);
    }
  }, [queryClient]);

  const sendMessage = (message: any) => {
    if (socket && connected) {
      socket.send(JSON.stringify(message));
    }
  };

  return {
    connected,
    sendMessage
  };
}
