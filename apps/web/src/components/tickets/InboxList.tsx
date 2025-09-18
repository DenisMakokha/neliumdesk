import React, { useState, useCallback, useMemo } from 'react';
import { Ticket } from '../../types';
import { InboxItem } from './InboxItem';

interface InboxListProps {
  tickets: Ticket[];
  selectedTickets: Set<string>;
  onSelectTicket: (ticketId: string, selected: boolean) => void;
  onSelectAll: (selected: boolean) => void;
  onOpenTicket: (ticket: Ticket) => void;
  onQuickAction: (ticketId: string, action: string) => void;
  compact?: boolean;
}

export function InboxList({
  tickets,
  selectedTickets,
  onSelectTicket,
  onSelectAll,
  onOpenTicket,
  onQuickAction,
  compact = true
}: InboxListProps) {
  const allSelected = tickets.length > 0 && selectedTickets.size === tickets.length;
  const someSelected = selectedTickets.size > 0 && selectedTickets.size < tickets.length;

  const handleSelectAll = useCallback((checked: boolean) => {
    onSelectAll(checked);
  }, [onSelectAll]);

  const handleSelectTicket = useCallback((ticketId: string, selected: boolean) => {
    onSelectTicket(ticketId, selected);
  }, [onSelectTicket]);

  const handleQuickAction = useCallback((ticketId: string, action: string) => {
    onQuickAction(ticketId, action);
  }, [onQuickAction]);

  if (tickets.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2M4 13h2m13-8V4a1 1 0 00-1-1H7a1 1 0 00-1 1v1m8 0V4.5" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-slate-900">No tickets</h3>
          <p className="mt-1 text-sm text-slate-500">Get started by creating a new ticket.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header with select all */}
      <div className="flex items-center gap-3 px-3 py-2 border-b border-slate-200 bg-slate-25">
        <input
          type="checkbox"
          checked={allSelected}
          ref={(input) => {
            if (input) input.indeterminate = someSelected;
          }}
          onChange={(e) => handleSelectAll(e.target.checked)}
          className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-slate-300 rounded"
        />
        <span className="text-sm text-slate-600">
          {selectedTickets.size > 0 ? `${selectedTickets.size} selected` : `${tickets.length} tickets`}
        </span>
      </div>

      {/* Ticket list */}
      <div className="flex-1 overflow-y-auto">
        {tickets.map((ticket) => (
          <InboxItem
            key={ticket.id}
            ticket={ticket}
            selected={selectedTickets.has(ticket.id)}
            onSelect={(selected) => handleSelectTicket(ticket.id, selected)}
            onOpen={() => onOpenTicket(ticket)}
            onQuickAction={(action) => handleQuickAction(ticket.id, action)}
            compact={compact}
          />
        ))}
      </div>
    </div>
  );
}
