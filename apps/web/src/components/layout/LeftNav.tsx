import { useState } from 'react';
import { Button } from '../ui/Button';
import { useSavedFilters } from '../../hooks/useSavedFilters';

interface FilterItem {
  id: string;
  name: string;
  count?: number;
  icon?: React.ReactNode;
}

interface LeftNavProps {
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
  savedFilters: FilterItem[];
}

const defaultFilters: FilterItem[] = [
  { id: 'all', name: 'All', icon: '📋' },
  { id: 'my-queue', name: 'My Queue', icon: '👤' },
  { id: 'unassigned', name: 'Unassigned', icon: '❓' },
  { id: 'pending', name: 'Pending', icon: '⏳' },
];

export function LeftNav({ activeFilter, onFilterChange }: LeftNavProps) {
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [filterName, setFilterName] = useState('');
  const { savedFilters, addFilter, deleteFilter } = useSavedFilters();

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col">
      {/* Navigation Header */}
      <div className="p-4 border-b border-slate-200">
        <h2 className="text-sm font-semibold text-slate-900">Filters</h2>
      </div>

      {/* Default Filters */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          {defaultFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                activeFilter === filter.id
                  ? 'bg-brand-50 text-brand-700 font-medium'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="text-base">{filter.icon}</span>
              <span className="flex-1 text-left">{filter.name}</span>
              {filter.count !== undefined && (
                <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  {filter.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Saved Filters */}
        <div className="mt-6">
          <div className="flex items-center justify-between px-3 py-2">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Saved Filters
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSaveDialog(true)}
              className="h-6 w-6 p-0"
            >
              +
            </Button>
          </div>
          <div className="space-y-1">
            {savedFilters.map((filter) => (
              <div key={filter.id} className="group relative">
                <button
                  onClick={() => onFilterChange(filter.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors ${
                    activeFilter === filter.id
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span>🔍</span>
                    <span>{filter.name}</span>
                  </div>
                </button>
                <button
                  onClick={() => deleteFilter(filter.id)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 h-5 w-5 text-slate-400 hover:text-red-600 transition-all"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Save Filter Dialog */}
        {showSaveDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-96">
              <h3 className="text-lg font-semibold mb-4">Save Current Filter</h3>
              <input
                type="text"
                value={filterName}
                onChange={(e) => setFilterName(e.target.value)}
                placeholder="Filter name..."
                className="w-full px-3 py-2 border border-slate-300 rounded-md mb-4"
                autoFocus
              />
              <div className="flex justify-end space-x-2">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setShowSaveDialog(false);
                    setFilterName('');
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    if (filterName.trim()) {
                      addFilter({
                        name: filterName.trim(),
                        query: '', // TODO: Get current search query
                      });
                      setShowSaveDialog(false);
                      setFilterName('');
                    }
                  }}
                  disabled={!filterName.trim()}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200">
        <button className="w-full text-left text-sm text-slate-600 hover:text-slate-900 transition-colors">
          + Save current filter
        </button>
      </div>
    </div>
  );
}
