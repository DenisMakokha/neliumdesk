const statusStyles: Record<string, string> = {
  new: 'bg-slate-50 text-slate-700 border-slate-200',
  open: 'bg-blue-50 text-blue-700 border-blue-200',
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  closed: 'bg-slate-100 text-slate-700 border-slate-200'
}

export function StatusChip({ value }: { value: keyof typeof statusStyles }) {
  return <span className={`inline-flex items-center px-2 py-0.5 text-xs border rounded-full ${statusStyles[value]}`}>{value}</span>
}

const priorityStyles: Record<string, string> = {
  low: 'bg-slate-50 text-slate-600 border-slate-200',
  medium: 'bg-blue-50 text-blue-700 border-blue-200',
  high: 'bg-orange-50 text-orange-700 border-orange-200',
  urgent: 'bg-red-50 text-red-700 border-red-200'
};

interface PriorityChipProps {
  value: keyof typeof priorityStyles;
  size?: 'sm' | 'xs';
}

export function PriorityChip({ value, size = 'xs' }: PriorityChipProps) {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-1 text-sm' : 'px-2 py-0.5 text-xs';
  
  return (
    <span className={`inline-flex items-center border rounded-full font-medium ${sizeClasses} ${priorityStyles[value]}`}>
      {value}
    </span>
  );
}

interface CategoryChipProps {
  value: string;
  size?: 'sm' | 'xs';
}

export function CategoryChip({ value, size = 'xs' }: CategoryChipProps) {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-1 text-sm' : 'px-2 py-0.5 text-xs';
  
  return (
    <span className={`inline-flex items-center border rounded-full font-medium ${sizeClasses} bg-slate-50 text-slate-600 border-slate-200`}>
      {value}
    </span>
  );
}
