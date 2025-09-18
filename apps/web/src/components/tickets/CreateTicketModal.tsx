import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTicket } from '../../services/api';
import { TicketEditor } from './TicketEditor';
import { Ticket } from '../../types';

interface CreateTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateTicketModal({ isOpen, onClose }: CreateTicketModalProps) {
  const queryClient = useQueryClient();
  
  const createMutation = useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      onClose();
    }
  });

  const handleSave = (ticketData: Partial<Ticket>) => {
    createMutation.mutate(ticketData);
  };

  return (
    <TicketEditor
      isOpen={isOpen}
      onClose={onClose}
      onSave={handleSave}
      isLoading={createMutation.isPending}
    />
  );
}
