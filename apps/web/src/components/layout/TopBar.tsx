import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

interface TopBarProps {
  onCreateTicket?: () => void;
}

export function TopBar({ onCreateTicket }: TopBarProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Brand & Navigation */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="text-xl font-semibold text-slate-900">NeliumDesk</span>
          </Link>
          
          {/* Main Navigation */}
          <nav className="flex items-center gap-4">
            <Link 
              to="/inbox" 
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md hover:bg-slate-100"
            >
              Inbox
            </Link>
            <Link 
              to="/dashboard" 
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md hover:bg-slate-100"
            >
              Dashboard
            </Link>
          </nav>
        </div>

        {/* Global Search */}
        <div className="flex-1 max-w-lg mx-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="search"
              placeholder="Search tickets, users, or content..."
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Quick Add */}
          <Button size="sm" onClick={onCreateTicket}>
            <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            New
          </Button>

          {/* User Menu */}
          <div className="flex items-center gap-2 p-1.5 text-slate-700">
            <div className="w-7 h-7 bg-brand-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-brand-700">AD</span>
            </div>
            <span className="text-sm font-medium text-slate-900">Admin User</span>
          </div>
        </div>
      </div>
    </header>
  );
}
