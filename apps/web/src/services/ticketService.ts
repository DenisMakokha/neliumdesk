import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateTicket, addComment } from './api';
import { Ticket } from '../types';

export function useOptimisticTicketUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ticketId, updates }: { ticketId: string; updates: Partial<Ticket> }) =>
      updateTicket(ticketId, updates),
    
    onMutate: async ({ ticketId, updates }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['tickets'] });
      await queryClient.cancelQueries({ queryKey: ['ticket', ticketId] });

      // Snapshot previous values
      const previousTickets = queryClient.getQueryData(['tickets']);
      const previousTicket = queryClient.getQueryData(['ticket', ticketId]);

      // Optimistically update tickets list
      queryClient.setQueryData(['tickets'], (old: Ticket[] | undefined) => {
        if (!old) return old;
        return old.map(ticket => 
          ticket.id === ticketId 
            ? { ...ticket, ...updates, updatedAt: new Date().toISOString() }
            : ticket
        );
      });

      // Optimistically update single ticket
      queryClient.setQueryData(['ticket', ticketId], (old: Ticket | undefined) => {
        if (!old) return old;
        return { ...old, ...updates, updatedAt: new Date().toISOString() };
      });

      return { previousTickets, previousTicket };
    },

    onError: (_err, { ticketId }, context) => {
      // Revert optimistic updates on error
      if (context?.previousTickets) {
        queryClient.setQueryData(['tickets'], context.previousTickets);
      }
      if (context?.previousTicket) {
        queryClient.setQueryData(['ticket', ticketId], context.previousTicket);
      }
    },

    onSettled: (_data, _error, { ticketId }) => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      queryClient.invalidateQueries({ queryKey: ['ticket', ticketId] });
    },
  });
}

export function useOptimisticCommentAdd() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ticketId, content, isInternal }: { ticketId: string; content: string; isInternal: boolean }) =>
      addComment(ticketId, { content, is_internal: isInternal }),
    
    onMutate: async ({ ticketId, content, isInternal }) => {
      await queryClient.cancelQueries({ queryKey: ['ticket', ticketId] });

      const previousTicket = queryClient.getQueryData(['ticket', ticketId]);

      // Create optimistic comment
      const optimisticComment = {
        id: `temp-${Date.now()}`,
        content,
        ticketId,
        authorId: 'current-user', // TODO: Get from auth context
        author: { name: 'You' }, // TODO: Get from auth context
        is_internal: isInternal,
        createdAt: new Date().toISOString()
      };

      // Optimistically update ticket with new comment
      queryClient.setQueryData(['ticket', ticketId], (old: Ticket | undefined) => {
        if (!old) return old;
        return {
          ...old,
          comments: [...(old.comments || []), optimisticComment],
          updatedAt: new Date().toISOString()
        };
      });

      return { previousTicket };
    },

    onError: (_err, { ticketId }, context) => {
      if (context?.previousTicket) {
        queryClient.setQueryData(['ticket', ticketId], context.previousTicket);
      }
    },

    onSettled: (_data, _error, { ticketId }) => {
      queryClient.invalidateQueries({ queryKey: ['ticket', ticketId] });
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });
}

export function useBulkTicketUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ticketIds, updates }: { ticketIds: string[]; updates: Partial<Ticket> }) => {
      // For now, update tickets individually
      // TODO: Implement proper bulk API endpoint
      return Promise.all(ticketIds.map(id => updateTicket(id, updates)));
    },
    
    onMutate: async ({ ticketIds, updates }) => {
      await queryClient.cancelQueries({ queryKey: ['tickets'] });

      const previousTickets = queryClient.getQueryData(['tickets']);

      // Optimistically update all selected tickets
      queryClient.setQueryData(['tickets'], (old: Ticket[] | undefined) => {
        if (!old) return old;
        return old.map(ticket => 
          ticketIds.includes(ticket.id)
            ? { ...ticket, ...updates, updatedAt: new Date().toISOString() }
            : ticket
        );
      });

      return { previousTickets };
    },

    onError: (_err, _variables, context) => {
      if (context?.previousTickets) {
        queryClient.setQueryData(['tickets'], context.previousTickets);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });
}
