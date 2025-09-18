import React, { useState } from 'react';

export const AgentDashboard = () => {
  const [selectedView, setSelectedView] = useState('myWork');

  // Action-oriented data for agent work
  const myWork = {
    urgent: 3,
    dueToday: 5,
    inProgress: 8,
    awaitingCustomer: 4,
    readyToClose: 2,
    overdue: 1
  };

  // Mock urgent tickets for agent
  const urgentTickets = [
    { id: 'TKT-101', title: 'Critical payment processing error', priority: 'Critical', age: '2h', sla: '4h remaining' },
    { id: 'TKT-102', title: 'User unable to access dashboard', priority: 'High', age: '6h', sla: '2h remaining' },
    { id: 'TKT-103', title: 'API timeout issues', priority: 'High', age: '1d', sla: 'Breached' }
  ];

  // Mock today's tasks
  const todaysTasks = [
    { id: 'TKT-104', title: 'Update user permissions', priority: 'Medium', estimatedTime: '30m', type: 'task' },
    { id: 'TKT-105', title: 'Follow up on bug report', priority: 'Low', estimatedTime: '15m', type: 'followup' },
    { id: 'TKT-106', title: 'Review feature request', priority: 'Medium', estimatedTime: '45m', type: 'review' }
  ];

  // Performance metrics
  const todaysStats = {
    resolved: 4,
    target: 8,
    responseTime: '1.2h',
    customerRating: 4.7
  };

  return (
    <div className="p-6 space-y-6">
      {/* Personal Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Workspace</h1>
          <p className="text-gray-600">Today's progress: {todaysStats.resolved}/{todaysStats.target} tickets resolved</p>
        </div>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
            Quick Update
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Take Break
          </button>
        </div>
      </div>

      {/* Work Status Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 cursor-pointer hover:bg-red-100"
             onClick={() => setSelectedView('urgent')}>
          <div className="text-2xl font-bold text-red-600">{myWork.urgent}</div>
          <div className="text-sm text-red-700">Urgent</div>
          <div className="text-xs text-red-500 mt-1">Need immediate attention</div>
        </div>
        
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 cursor-pointer hover:bg-orange-100"
             onClick={() => setSelectedView('dueToday')}>
          <div className="text-2xl font-bold text-orange-600">{myWork.dueToday}</div>
          <div className="text-sm text-orange-700">Due Today</div>
          <div className="text-xs text-orange-500 mt-1">Complete by EOD</div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 cursor-pointer hover:bg-blue-100"
             onClick={() => setSelectedView('inProgress')}>
          <div className="text-2xl font-bold text-blue-600">{myWork.inProgress}</div>
          <div className="text-sm text-blue-700">In Progress</div>
          <div className="text-xs text-blue-500 mt-1">Currently working on</div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 cursor-pointer hover:bg-purple-100"
             onClick={() => setSelectedView('awaiting')}>
          <div className="text-2xl font-bold text-purple-600">{myWork.awaitingCustomer}</div>
          <div className="text-sm text-purple-700">Awaiting Customer</div>
          <div className="text-xs text-purple-500 mt-1">Follow up needed</div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4 cursor-pointer hover:bg-green-100"
             onClick={() => setSelectedView('readyToClose')}>
          <div className="text-2xl font-bold text-green-600">{myWork.readyToClose}</div>
          <div className="text-sm text-green-700">Ready to Close</div>
          <div className="text-xs text-green-500 mt-1">Final review</div>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-gray-100"
             onClick={() => setSelectedView('overdue')}>
          <div className="text-2xl font-bold text-gray-600">{myWork.overdue}</div>
          <div className="text-sm text-gray-700">Overdue</div>
          <div className="text-xs text-gray-500 mt-1">Needs escalation</div>
        </div>
      </div>

      {/* Main Work Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Current Work Items */}
        <div className="lg:col-span-2">
          {selectedView === 'urgent' && (
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">🚨 Urgent Tickets - Action Required</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {urgentTickets.map((ticket) => (
                  <div key={ticket.id} className="p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">{ticket.id}</span>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            ticket.priority === 'Critical' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                          }`}>
                            {ticket.priority}
                          </span>
                          <span className="text-sm text-gray-500">Age: {ticket.age}</span>
                        </div>
                        <p className="text-sm text-gray-700 mt-1">{ticket.title}</p>
                        <p className={`text-xs mt-1 ${
                          ticket.sla === 'Breached' ? 'text-red-600 font-medium' : 'text-gray-500'
                        }`}>
                          SLA: {ticket.sla}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                          Work On It
                        </button>
                        <button className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">
                          Escalate
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedView === 'dueToday' && (
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">📅 Due Today - Complete by EOD</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {todaysTasks.map((task) => (
                  <div key={task.id} className="p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">{task.id}</span>
                          <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">{task.priority}</span>
                          <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">{task.type}</span>
                          <span className="text-sm text-gray-500">~{task.estimatedTime}</span>
                        </div>
                        <p className="text-sm text-gray-700 mt-1">{task.title}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">
                          Start
                        </button>
                        <button className="px-3 py-1 bg-gray-600 text-white text-xs rounded hover:bg-gray-700">
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Personal Stats & Quick Actions */}
        <div className="space-y-6">
          {/* Today's Performance */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900">📊 Today's Performance</h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Resolved</span>
                <span className="text-lg font-semibold text-green-600">{todaysStats.resolved}/{todaysStats.target}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${(todaysStats.resolved / todaysStats.target) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Avg Response</span>
                <span className="text-sm font-medium text-blue-600">{todaysStats.responseTime}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Customer Rating</span>
                <span className="text-sm font-medium text-yellow-600">⭐ {todaysStats.customerRating}/5</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900">⚡ Quick Actions</h3>
            </div>
            <div className="p-4 space-y-2">
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                🎯 Pick Next High Priority
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                📞 Follow Up Pending Items
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                ✅ Bulk Close Resolved
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                📝 Update Status Notes
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                🔄 Request Reassignment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
