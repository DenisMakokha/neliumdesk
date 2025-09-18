import { useState, useCallback, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getTickets } from '../../services/api';
import { useOptimisticTicketUpdate, useOptimisticCommentAdd, useBulkTicketUpdate } from '../../services/ticketService';
import { LoadingState } from '../ui/LoadingSpinner';
import { Ticket } from '../../types';
import { LeftNav } from './LeftNav';
import { InboxList } from '../tickets/InboxList';
import { Inspector } from '../tickets/Inspector';
import { ContextActionBar } from '../tickets/ContextActionBar';
import { Button } from '../ui/Button';
import { useKeyboardNavigation } from '../../hooks/useKeyboardNavigation';

interface InboxLayoutProps {
  onCreateTicket?: () => void;
}

export function InboxLayout({ onCreateTicket }: InboxLayoutProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedTickets, setSelectedTickets] = useState<Set<string>>(new Set());
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [compact, setCompact] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const { data: ticketsResponse, isLoading, refetch } = useQuery({
    queryKey: ['tickets'],
    queryFn: getTickets
  });

  // Ensure tickets is always an array
  const tickets = Array.isArray(ticketsResponse) ? ticketsResponse : (ticketsResponse?.data || ticketsResponse?.tickets || []);

  // Filter tickets based on active filter
  const filteredTickets = tickets.filter((ticket: Ticket) => {
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!ticket.title.toLowerCase().includes(query) && 
          !ticket.description?.toLowerCase().includes(query) &&
          !ticket.requester?.name?.toLowerCase().includes(query)) {
        return false;
      }
    }

    // Apply status filters
    switch (activeFilter) {
      case 'all':
        return true;
      case 'my-queue':
        return ticket.assigneeId === 'current-user'; // TODO: Replace with actual user ID
      case 'unassigned':
        return !ticket.assigneeId;
      case 'pending':
        return ticket.status === 'PENDING';
      case 'resolved':
        return ticket.status === 'RESOLVED';
      case 'closed':
        return ticket.status === 'CLOSED';
      case 'sla-breaches':
        return false; // TODO: Implement SLA logic
      default:
        return true;
    }
  });

  // Handle ticket selection
  const handleSelectTicket = useCallback((ticketId: string, selected: boolean) => {
    setSelectedTickets(prev => {
      const newSet = new Set(prev);
      if (selected) {
        newSet.add(ticketId);
      } else {
        newSet.delete(ticketId);
      }
      return newSet;
    });
  }, []);

  const handleSelectAll = useCallback((selected: boolean) => {
    if (selected) {
      setSelectedTickets(new Set(filteredTickets.map((t: Ticket) => t.id)));
    } else {
      setSelectedTickets(new Set());
    }
  }, [filteredTickets]);

  const handleOpenTicket = useCallback((ticket: Ticket) => {
    setSelectedTicket(ticket);
  }, []);

  const handleCloseInspector = useCallback(() => {
    setSelectedTicket(null);
  }, []);

  // Mutations
  const updateTicketMutation = useOptimisticTicketUpdate();
  const addCommentMutation = useOptimisticCommentAdd();
  const bulkUpdateMutation = useBulkTicketUpdate();

  // Quick actions
  const handleQuickAction = useCallback((ticketId: string, action: string) => {
    const updates: Partial<Ticket> = {};
    
    switch (action) {
      case 'assignMe':
        updates.assigneeId = 'current-user'; // TODO: Get from auth context
        break;
      case 'pending':
        updates.status = 'PENDING';
        break;
      case 'resolved':
        updates.status = 'RESOLVED';
        break;
    }
    
    if (Object.keys(updates).length > 0) {
      updateTicketMutation.mutate({ ticketId, updates });
    }
  }, [updateTicketMutation]);

  // Bulk actions
  const handleBulkAssign = useCallback(() => {
    const ticketIds = Array.from(selectedTickets);
    bulkUpdateMutation.mutate({ 
      ticketIds, 
      updates: { assigneeId: 'current-user' } // TODO: Get from auth context
    });
    setSelectedTickets(new Set());
  }, [selectedTickets, bulkUpdateMutation]);

  const handleBulkStatusChange = useCallback((status: string) => {
    const ticketIds = Array.from(selectedTickets);
    bulkUpdateMutation.mutate({ 
      ticketIds, 
      updates: { status: status as any } 
    });
    setSelectedTickets(new Set());
  }, [selectedTickets, bulkUpdateMutation]);

  const handleBulkPriorityChange = useCallback((priority: string) => {
    const ticketIds = Array.from(selectedTickets);
    bulkUpdateMutation.mutate({ 
      ticketIds, 
      updates: { priorityId: priority } 
    });
    setSelectedTickets(new Set());
  }, [selectedTickets, bulkUpdateMutation]);

  const handleBulkMerge = useCallback(() => {
    console.log('Bulk merge:', Array.from(selectedTickets));
    // TODO: Implement bulk merge functionality
  }, [selectedTickets]);

  const handleBulkDelete = useCallback(() => {
    console.log('Bulk delete:', Array.from(selectedTickets));
    // TODO: Implement bulk delete functionality
    setSelectedTickets(new Set());
  }, [selectedTickets]);

  // Ticket updates
  const handleUpdateTicket = useCallback((ticketId: string, updates: Partial<Ticket>) => {
    updateTicketMutation.mutate({ ticketId, updates });
  }, [updateTicketMutation]);

  const handleAddComment = useCallback((ticketId: string, content: string, isInternal: boolean) => {
    addCommentMutation.mutate({ ticketId, content, isInternal });
  }, [addCommentMutation]);

  // Keyboard navigation
  const handleFocusSearch = useCallback(() => {
    const searchInput = document.getElementById('global-search') as HTMLInputElement;
    searchInput?.focus();
  }, []);

  const handleAssignToMe = useCallback((ticket: Ticket) => {
    handleQuickAction(ticket.id, 'assignMe');
  }, []);

  const handleOpenStatusMenu = useCallback((ticket: Ticket) => {
    // TODO: Implement status menu
    console.log('Open status menu for ticket:', ticket.id);
  }, []);

  useKeyboardNavigation({
    items: filteredTickets,
    selectedIndex,
    onSelectIndex: setSelectedIndex,
    onOpenItem: handleOpenTicket,
    onAssignToMe: handleAssignToMe,
    onOpenStatusMenu: handleOpenStatusMenu,
    onFocusSearch: handleFocusSearch,
    enabled: true
  });

  if (isLoading) {
    return <LoadingState message="Loading tickets..." />;
  }

  return (
    <div className="flex-1 flex h-full">
      {/* Left Navigation */}
      <LeftNav
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        savedFilters={[]} // TODO: Implement saved filters
      />

      {/* Middle - Inbox List */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="bg-white border-b border-slate-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-lg font-semibold text-slate-900">
                {activeFilter === 'all' ? 'All Tickets' :
                 activeFilter === 'my-queue' ? 'My Queue' :
                 activeFilter === 'unassigned' ? 'Unassigned' :
                 activeFilter === 'pending' ? 'Pending' :
                 activeFilter === 'resolved' ? 'Resolved' :
                 activeFilter === 'closed' ? 'Closed' :
                 activeFilter === 'sla-breaches' ? 'SLA Breaches' :
                 'Tickets'}
              </h1>
              
              <div className="flex items-center gap-2">
                <input
                  type="search"
                  placeholder="Search tickets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 w-64"
                />
                
                <button
                  onClick={() => setCompact(!compact)}
                  className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded"
                  title={compact ? 'Comfortable view' : 'Compact view'}
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {compact ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button size="sm" onClick={onCreateTicket}>
                New Ticket
              </Button>
            </div>
          </div>
        </div>

        {/* Ticket List */}
        <InboxList
          tickets={filteredTickets}
          selectedTickets={selectedTickets}
          onSelectTicket={handleSelectTicket}
          onSelectAll={handleSelectAll}
          onOpenTicket={handleOpenTicket}
          onQuickAction={handleQuickAction}
          compact={compact}
        />
      </div>

      {/* Right - Inspector */}
      <Inspector
        ticket={selectedTicket}
        onClose={handleCloseInspector}
        onUpdate={handleUpdateTicket}
        onAddComment={handleAddComment}
      />

      {/* Context Action Bar */}
      <ContextActionBar
        selectedCount={selectedTickets.size}
        onAssign={handleBulkAssign}
        onStatusChange={handleBulkStatusChange}
        onPriorityChange={handleBulkPriorityChange}
        onMerge={handleBulkMerge}
        onDelete={handleBulkDelete}
        onClear={() => setSelectedTickets(new Set())}
      />
    </div>
  );
}
