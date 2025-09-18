import { ReactNode } from 'react';

interface KPICardProps {
  title: string;
  value: string | number;
  delta?: {
    value: number;
    isPositive?: boolean;
    suffix?: string;
  };
  icon?: ReactNode;
  sparkline?: ReactNode;
  className?: string;
}

export function KPICard({ title, value, delta, icon, sparkline, className = '' }: KPICardProps) {
  return (
    <div className={`bg-white rounded-lg border border-slate-200 p-4 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            {icon && <div className="text-slate-400">{icon}</div>}
            <p className="text-sm font-medium text-slate-600">{title}</p>
          </div>
          <div className="mt-2">
            <p className="text-2xl font-semibold text-slate-900">{value}</p>
            {delta && (
              <div className="flex items-center mt-1">
                <span
                  className={`text-sm font-medium ${
                    delta.isPositive ? 'text-emerald-600' : 'text-red-600'
                  }`}
                >
                  {delta.isPositive ? '+' : ''}{delta.value}{delta.suffix || ''}
                </span>
                <span className="text-xs text-slate-500 ml-1">vs prev period</span>
              </div>
            )}
          </div>
        </div>
        {sparkline && (
          <div className="ml-4 w-16 h-8">
            {sparkline}
          </div>
        )}
      </div>
    </div>
  );
}

interface KPIStripProps {
  kpis: Array<{
    id: string;
    title: string;
    value: string | number;
    delta?: {
      value: number;
      isPositive?: boolean;
      suffix?: string;
    };
    icon?: ReactNode;
    sparkline?: ReactNode;
  }>;
}

export function KPIStrip({ kpis }: KPIStripProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-6">
      {kpis.map((kpi) => (
        <KPICard
          key={kpi.id}
          title={kpi.title}
          value={kpi.value}
          delta={kpi.delta}
          icon={kpi.icon}
          sparkline={kpi.sparkline}
        />
      ))}
    </div>
  );
}
