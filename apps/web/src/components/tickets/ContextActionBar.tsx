import React from 'react';
import { Button } from '../ui/Button';

interface ContextActionBarProps {
  selectedCount: number;
  onAssign: () => void;
  onStatusChange: (status: string) => void;
  onPriorityChange: (priority: string) => void;
  onMerge: () => void;
  onDelete: () => void;
  onClear: () => void;
}

export function ContextActionBar({
  selectedCount,
  onAssign,
  onStatusChange,
  onPriorityChange,
  onMerge,
  onDelete,
  onClear
}: ContextActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-white rounded-lg shadow-xl border border-slate-200 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-600 font-medium">
            {selectedCount} ticket{selectedCount > 1 ? 's' : ''} selected
          </span>
          
          <div className="h-4 w-px bg-slate-300" />
          
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" onClick={onAssign}>
              Assign
            </Button>
            
            <div className="relative group">
              <Button size="sm" variant="secondary">
                Status
              </Button>
              <div className="absolute bottom-full mb-1 left-0 hidden group-hover:block bg-white rounded-lg shadow-lg border border-slate-200 py-1 min-w-32">
                <button 
                  className="block w-full text-left px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => onStatusChange('OPEN')}
                >
                  Open
                </button>
                <button 
                  className="block w-full text-left px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => onStatusChange('PENDING')}
                >
                  Pending
                </button>
                <button 
                  className="block w-full text-left px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => onStatusChange('RESOLVED')}
                >
                  Resolved
                </button>
                <button 
                  className="block w-full text-left px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => onStatusChange('CLOSED')}
                >
                  Closed
                </button>
              </div>
            </div>
            
            <div className="relative group">
              <Button size="sm" variant="secondary">
                Priority
              </Button>
              <div className="absolute bottom-full mb-1 left-0 hidden group-hover:block bg-white rounded-lg shadow-lg border border-slate-200 py-1 min-w-32">
                <button 
                  className="block w-full text-left px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => onPriorityChange('low')}
                >
                  Low
                </button>
                <button 
                  className="block w-full text-left px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => onPriorityChange('medium')}
                >
                  Medium
                </button>
                <button 
                  className="block w-full text-left px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => onPriorityChange('high')}
                >
                  High
                </button>
                <button 
                  className="block w-full text-left px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => onPriorityChange('urgent')}
                >
                  Urgent
                </button>
              </div>
            </div>
            
            {selectedCount > 1 && (
              <Button size="sm" variant="secondary" onClick={onMerge}>
                Merge
              </Button>
            )}
            
            <Button size="sm" variant="danger" onClick={onDelete}>
              Delete
            </Button>
          </div>
          
          <div className="h-4 w-px bg-slate-300" />
          
          <button 
            onClick={onClear}
            className="text-sm text-slate-500 hover:text-slate-700"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
