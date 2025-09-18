import { useState } from 'react';
import { InboxLayout } from '../components/layout/InboxLayout';
import { CreateTicketModal } from '../components/tickets/CreateTicketModal';

export function InboxPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <>
      <InboxLayout onCreateTicket={() => setShowCreateModal(true)} />
      {showCreateModal && (
        <CreateTicketModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            // Refresh will be handled by react-query
          }}
        />
      )}
    </>
  );
}
