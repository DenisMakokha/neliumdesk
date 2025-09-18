import { useState } from 'react';
import { Ticket } from '../../types';
import { StatusChip, PriorityChip, CategoryChip } from '../ui/chips';
import { Button } from '../ui/Button';

interface InspectorProps {
  ticket: Ticket | null;
  onClose: () => void;
  onUpdate: (ticketId: string, updates: Partial<Ticket>) => void;
  onAddComment: (ticketId: string, content: string, isInternal: boolean) => void;
}

export function Inspector({ ticket, onClose, onUpdate, onAddComment }: InspectorProps) {
  const [activeTab, setActiveTab] = useState<'conversation' | 'properties' | 'attachments' | 'activity'>('conversation');
  const [replyContent, setReplyContent] = useState('');
  const [isInternal, setIsInternal] = useState(false);

  if (!ticket) {
    return (
      <div className="w-96 bg-slate-50 border-l border-slate-200 flex items-center justify-center">
        <div className="text-center text-slate-500">
          <svg className="mx-auto h-12 w-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-sm">Select a ticket to view details</p>
        </div>
      </div>
    );
  }

  const handleSendReply = () => {
    if (replyContent.trim()) {
      onAddComment(ticket.id, replyContent, isInternal);
      setReplyContent('');
    }
  };

  return (
    <div className="w-96 bg-white border-l border-slate-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-slate-900">#{ticket.id.slice(-6)}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <h3 className="text-sm font-medium text-slate-900 mb-3">{ticket.title}</h3>
        
        <div className="flex items-center gap-2 mb-3">
          <StatusChip value={ticket.status} />
          <PriorityChip value={ticket.priority?.name?.toLowerCase() as any ?? 'medium'} />
          {ticket.category && <CategoryChip value={ticket.category.name} />}
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2">
          <select
            value={ticket.status}
            onChange={(e) => onUpdate(ticket.id, { status: e.target.value as any })}
            className="text-xs border border-slate-300 rounded px-2 py-1 bg-white"
          >
            <option value="NEW">New</option>
            <option value="OPEN">Open</option>
            <option value="PENDING">Pending</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
          
          <select
            value={ticket.assigneeId || ''}
            onChange={(e) => onUpdate(ticket.id, { assigneeId: e.target.value || undefined })}
            className="text-xs border border-slate-300 rounded px-2 py-1 bg-white"
          >
            <option value="">Unassigned</option>
            <option value="current-user">Assign to me</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="flex">
          {[
            { id: 'conversation', label: 'Conversation' },
            { id: 'properties', label: 'Properties' },
            { id: 'attachments', label: 'Attachments' },
            { id: 'activity', label: 'Activity' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'conversation' && (
          <div className="p-4 space-y-4">
            {/* Original Description */}
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-brand-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-brand-700">
                    {ticket.requester?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <span className="text-sm font-medium text-slate-900">
                  {ticket.requester?.name || 'Unknown'}
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(ticket.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-slate-700">{ticket.description || 'No description provided.'}</p>
            </div>

            {/* Comments */}
            {ticket.comments?.map((comment) => (
              <div key={comment.id} className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-slate-700">
                      {comment.author?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-slate-900">
                    {comment.author?.name || 'Unknown'}
                  </span>
                  <span className="text-xs text-slate-500">
                    {new Date(comment.createdAt).toLocaleString()}
                  </span>
                  {comment.is_internal && (
                    <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      Internal
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-700 ml-8">{comment.content}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'properties' && (
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Requester</label>
                <p className="text-sm text-slate-900">{ticket.requester?.name || '—'}</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Assignee</label>
                <p className="text-sm text-slate-900">{ticket.assignee?.name || 'Unassigned'}</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Team</label>
                <p className="text-sm text-slate-900">{ticket.team?.name || '—'}</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Created</label>
                <p className="text-sm text-slate-900">{new Date(ticket.createdAt).toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Updated</label>
                <p className="text-sm text-slate-900">{new Date(ticket.updatedAt).toLocaleString()}</p>
              </div>
              {ticket.resolvedAt && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Resolved</label>
                  <p className="text-sm text-slate-900">{new Date(ticket.resolvedAt).toLocaleString()}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'attachments' && (
          <div className="p-4">
            <div className="text-center text-slate-500">
              <svg className="mx-auto h-8 w-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
              <p className="text-sm">No attachments</p>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="p-4">
            <div className="text-center text-slate-500">
              <svg className="mx-auto h-8 w-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm">No activity</p>
            </div>
          </div>
        )}
      </div>

      {/* Reply Composer */}
      {activeTab === 'conversation' && (
        <div className="border-t border-slate-200 p-4">
          <div className="space-y-3">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write a reply..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              rows={3}
            />
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isInternal}
                  onChange={(e) => setIsInternal(e.target.checked)}
                  className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-slate-300 rounded"
                />
                <span className="text-xs text-slate-600">Internal note</span>
              </label>
              <Button size="sm" onClick={handleSendReply} disabled={!replyContent.trim()}>
                Send
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
