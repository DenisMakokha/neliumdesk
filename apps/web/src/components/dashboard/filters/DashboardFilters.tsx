import { useState } from 'react';
import { Button } from '../../ui/Button';

interface DateRange {
  from: Date;
  to: Date;
  label: string;
}

interface DashboardFiltersProps {
  showTeamFilter?: boolean;
  showAssigneeFilter?: boolean;
  showSlaFilter?: boolean;
  onFiltersChange: (filters: any) => void;
}

const DATE_PRESETS: DateRange[] = [
  {
    from: new Date(Date.now() - 24 * 60 * 60 * 1000),
    to: new Date(),
    label: 'Today'
  },
  {
    from: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    to: new Date(),
    label: '7d'
  },
  {
    from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    to: new Date(),
    label: '30d'
  },
  {
    from: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
    to: new Date(),
    label: 'Quarter'
  }
];

export function DashboardFilters({ 
  showTeamFilter = true, 
  showAssigneeFilter = true, 
  showSlaFilter = false,
  onFiltersChange 
}: DashboardFiltersProps) {
  const [selectedDateRange, setSelectedDateRange] = useState(DATE_PRESETS[2]); // Default: 30d
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([]);
  const [selectedSlaPolicy, setSelectedSlaPolicy] = useState<string>('');
  const [showCustomDate, setShowCustomDate] = useState(false);

  const handleDateRangeChange = (range: DateRange) => {
    setSelectedDateRange(range);
    setShowCustomDate(false);
    onFiltersChange({
      dateRange: range,
      teams: selectedTeams,
      priorities: selectedPriorities,
      categories: selectedCategories,
      assignees: selectedAssignees,
      slaPolicy: selectedSlaPolicy
    });
  };

  const handleCustomDateChange = (from: string, to: string) => {
    const customRange = {
      from: new Date(from),
      to: new Date(to),
      label: 'Custom'
    };
    setSelectedDateRange(customRange);
    onFiltersChange({
      dateRange: customRange,
      teams: selectedTeams,
      priorities: selectedPriorities,
      categories: selectedCategories,
      assignees: selectedAssignees,
      slaPolicy: selectedSlaPolicy
    });
  };

  return (
    <div className="bg-white border-b border-slate-200 p-4 sticky top-16 z-40">
      <div className="flex flex-wrap items-center gap-4">
        {/* Date Range */}
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-slate-700">Date Range:</label>
          <div className="flex space-x-1">
            {DATE_PRESETS.map((preset) => (
              <Button
                key={preset.label}
                variant={selectedDateRange.label === preset.label ? 'default' : 'ghost'}
                size="sm"
                onClick={() => handleDateRangeChange(preset)}
              >
                {preset.label}
              </Button>
            ))}
            <Button
              variant={showCustomDate ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setShowCustomDate(!showCustomDate)}
            >
              Custom
            </Button>
          </div>
        </div>

        {/* Custom Date Inputs */}
        {showCustomDate && (
          <div className="flex items-center space-x-2">
            <input
              type="date"
              className="px-2 py-1 text-sm border border-slate-300 rounded"
              onChange={(e) => handleCustomDateChange(e.target.value, selectedDateRange.to.toISOString().split('T')[0])}
            />
            <span className="text-slate-500">to</span>
            <input
              type="date"
              className="px-2 py-1 text-sm border border-slate-300 rounded"
              onChange={(e) => handleCustomDateChange(selectedDateRange.from.toISOString().split('T')[0], e.target.value)}
            />
          </div>
        )}

        {/* Team Filter */}
        {showTeamFilter && (
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-slate-700">Team:</label>
            <select 
              multiple
              className="px-2 py-1 text-sm border border-slate-300 rounded"
              value={selectedTeams}
              onChange={(e) => {
                const values = Array.from(e.target.selectedOptions, option => option.value);
                setSelectedTeams(values);
                onFiltersChange({
                  dateRange: selectedDateRange,
                  teams: values,
                  priorities: selectedPriorities,
                  categories: selectedCategories,
                  assignees: selectedAssignees,
                  slaPolicy: selectedSlaPolicy
                });
              }}
            >
              <option value="support">Support</option>
              <option value="engineering">Engineering</option>
              <option value="sales">Sales</option>
            </select>
          </div>
        )}

        {/* Priority Filter */}
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-slate-700">Priority:</label>
          <select 
            multiple
            className="px-2 py-1 text-sm border border-slate-300 rounded"
            value={selectedPriorities}
            onChange={(e) => {
              const values = Array.from(e.target.selectedOptions, option => option.value);
              setSelectedPriorities(values);
              onFiltersChange({
                dateRange: selectedDateRange,
                teams: selectedTeams,
                priorities: values,
                categories: selectedCategories,
                assignees: selectedAssignees,
                slaPolicy: selectedSlaPolicy
              });
            }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-slate-700">Category:</label>
          <select 
            multiple
            className="px-2 py-1 text-sm border border-slate-300 rounded"
            value={selectedCategories}
            onChange={(e) => {
              const values = Array.from(e.target.selectedOptions, option => option.value);
              setSelectedCategories(values);
              onFiltersChange({
                dateRange: selectedDateRange,
                teams: selectedTeams,
                priorities: selectedPriorities,
                categories: values,
                assignees: selectedAssignees,
                slaPolicy: selectedSlaPolicy
              });
            }}
          >
            <option value="bug">Bug Report</option>
            <option value="feature">Feature Request</option>
            <option value="support">Support</option>
            <option value="question">Question</option>
          </select>
        </div>

        {/* Assignee Filter */}
        {showAssigneeFilter && (
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-slate-700">Assignee:</label>
            <select 
              multiple
              className="px-2 py-1 text-sm border border-slate-300 rounded"
              value={selectedAssignees}
              onChange={(e) => {
                const values = Array.from(e.target.selectedOptions, option => option.value);
                setSelectedAssignees(values);
                onFiltersChange({
                  dateRange: selectedDateRange,
                  teams: selectedTeams,
                  priorities: selectedPriorities,
                  categories: selectedCategories,
                  assignees: values,
                  slaPolicy: selectedSlaPolicy
                });
              }}
            >
              <option value="agent1">Agent 1</option>
              <option value="agent2">Agent 2</option>
              <option value="agent3">Agent 3</option>
            </select>
          </div>
        )}

        {/* SLA Policy Filter */}
        {showSlaFilter && (
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-slate-700">SLA Policy:</label>
            <select 
              className="px-2 py-1 text-sm border border-slate-300 rounded"
              value={selectedSlaPolicy}
              onChange={(e) => {
                setSelectedSlaPolicy(e.target.value);
                onFiltersChange({
                  dateRange: selectedDateRange,
                  teams: selectedTeams,
                  priorities: selectedPriorities,
                  categories: selectedCategories,
                  assignees: selectedAssignees,
                  slaPolicy: e.target.value
                });
              }}
            >
              <option value="">All Policies</option>
              <option value="standard">Standard</option>
              <option value="premium">Premium</option>
              <option value="enterprise">Enterprise</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
}
