import { Ticket } from '../../types';
import { StatusChip, PriorityChip } from '../ui/chips';

interface InboxItemProps {
  ticket: Ticket;
  selected: boolean;
  onSelect: (checked: boolean) => void;
  onOpen: () => void;
  onQuickAction: (action: string) => void;
  compact?: boolean;
}

export function InboxItem({ 
  ticket, 
  selected, 
  onSelect, 
  onOpen, 
  onQuickAction,
  compact = true 
}: InboxItemProps) {
  const rowHeight = compact ? 'py-2' : 'py-3';
  
  return (
    <div 
      className={`group flex items-start gap-3 px-3 ${rowHeight} border-b border-slate-100 hover:bg-slate-25 ${selected ? 'bg-slate-50' : ''}`}
      data-ticket-index={ticket.id}
    >
      <input 
        type="checkbox" 
        checked={selected} 
        onChange={(e) => onSelect(e.target.checked)}
        className="mt-1.5 h-4 w-4 text-brand-600 focus:ring-brand-500 border-slate-300 rounded"
      />
      
      <div className="min-w-0 flex-1 cursor-pointer" onClick={onOpen}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs text-slate-500 font-mono">#{ticket.id.slice(-6)}</span>
          <span className="font-medium text-slate-900 truncate">{ticket.title}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="truncate">
            {ticket.requester?.name ?? '—'}
          </span>
          <span>•</span>
          <PriorityChip value={ticket.priority?.name?.toLowerCase() as any ?? 'medium'} />
          <span>•</span>
          <span>{new Date(ticket.updatedAt).toLocaleString()}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <StatusChip value={ticket.status} />
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
          <button 
            className="text-xs border border-slate-200 rounded px-2 py-1 text-slate-600 hover:bg-slate-50"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAction('assignMe');
            }}
          >
            Assign me
          </button>
          <button 
            className="text-xs border border-slate-200 rounded px-2 py-1 text-slate-600 hover:bg-slate-50"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAction('pending');
            }}
          >
            Pending
          </button>
          <button 
            className="text-xs border border-slate-200 rounded px-2 py-1 text-slate-600 hover:bg-slate-50"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAction('resolved');
            }}
          >
            Resolve
          </button>
        </div>
      </div>
    </div>
  );
}
