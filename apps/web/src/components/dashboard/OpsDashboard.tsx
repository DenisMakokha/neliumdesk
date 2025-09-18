import React, { useState } from 'react';

export const OpsDashboard = () => {
  const [selectedView, setSelectedView] = useState('urgent');

  // Action-oriented data focused on immediate tasks
  const actionItems = {
    urgentQueue: 8,
    unassigned: 12,
    escalated: 3,
    breachingSLA: 5,
    awaitingResponse: 15,
    readyToClose: 7
  };

  // Mock urgent tickets requiring immediate action
  const urgentTickets = [
    { id: 'TKT-001', title: 'Production server down', priority: 'Critical', age: '15m', assignee: null, action: 'Assign' },
    { id: 'TKT-002', title: 'Payment gateway failing', priority: 'High', age: '45m', assignee: 'John Doe', action: 'Escalate' },
    { id: 'TKT-003', title: 'Database connection timeout', priority: 'High', age: '1h 20m', assignee: null, action: 'Assign' }
  ];

  // Mock unassigned tickets
  const unassignedTickets = [
    { id: 'TKT-004', title: 'User login issues', priority: 'Medium', age: '2h', category: 'Authentication' },
    { id: 'TKT-005', title: 'Email notifications not working', priority: 'Low', age: '4h', category: 'Email' }
  ];

  // Mock team workload for assignment
  const teamMembers = [
    { id: 'agent1', name: 'Alice Smith', currentLoad: 3, maxLoad: 8, skills: ['Backend', 'Database'] },
    { id: 'agent2', name: 'Bob Johnson', currentLoad: 6, maxLoad: 8, skills: ['Frontend', 'UI/UX'] },
    { id: 'agent3', name: 'Carol Davis', currentLoad: 2, maxLoad: 6, skills: ['DevOps', 'Security'] }
  ];

  const handleAssignTicket = (ticketId: string, agentId: string) => {
    console.log(`Assigning ticket ${ticketId} to agent ${agentId}`);
  };

  const handleEscalateTicket = (ticketId: string) => {
    console.log(`Escalating ticket ${ticketId}`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Action-Oriented Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Operations Command Center</h1>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
            Emergency Escalation
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Bulk Assignment
          </button>
        </div>
      </div>

      {/* Action Cards - Immediate Tasks */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 cursor-pointer hover:bg-red-100"
             onClick={() => setSelectedView('urgent')}>
          <div className="text-2xl font-bold text-red-600">{actionItems.urgentQueue}</div>
          <div className="text-sm text-red-700">Urgent Queue</div>
          <div className="text-xs text-red-500 mt-1">Needs immediate action</div>
        </div>
        
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 cursor-pointer hover:bg-orange-100"
             onClick={() => setSelectedView('unassigned')}>
          <div className="text-2xl font-bold text-orange-600">{actionItems.unassigned}</div>
          <div className="text-sm text-orange-700">Unassigned</div>
          <div className="text-xs text-orange-500 mt-1">Ready for assignment</div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 cursor-pointer hover:bg-purple-100"
             onClick={() => setSelectedView('escalated')}>
          <div className="text-2xl font-bold text-purple-600">{actionItems.escalated}</div>
          <div className="text-sm text-purple-700">Escalated</div>
          <div className="text-xs text-purple-500 mt-1">Manager attention needed</div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 cursor-pointer hover:bg-yellow-100"
             onClick={() => setSelectedView('sla')}>
          <div className="text-2xl font-bold text-yellow-600">{actionItems.breachingSLA}</div>
          <div className="text-sm text-yellow-700">SLA Risk</div>
          <div className="text-xs text-yellow-500 mt-1">Close to breach</div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 cursor-pointer hover:bg-blue-100"
             onClick={() => setSelectedView('awaiting')}>
          <div className="text-2xl font-bold text-blue-600">{actionItems.awaitingResponse}</div>
          <div className="text-sm text-blue-700">Awaiting Response</div>
          <div className="text-xs text-blue-500 mt-1">Customer follow-up</div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4 cursor-pointer hover:bg-green-100"
             onClick={() => setSelectedView('ready')}>
          <div className="text-2xl font-bold text-green-600">{actionItems.readyToClose}</div>
          <div className="text-sm text-green-700">Ready to Close</div>
          <div className="text-xs text-green-500 mt-1">Final review needed</div>
        </div>
      </div>

      {/* Main Action Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Current Action Items */}
        <div className="lg:col-span-2">
          {selectedView === 'urgent' && (
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">🚨 Urgent Queue - Immediate Action Required</h2>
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
                          <span className="text-sm text-gray-500">{ticket.age}</span>
                        </div>
                        <p className="text-sm text-gray-700 mt-1">{ticket.title}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {ticket.assignee ? `Assigned to: ${ticket.assignee}` : 'Unassigned'}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        {ticket.action === 'Assign' && (
                          <button 
                            onClick={() => handleAssignTicket(ticket.id, 'agent1')}
                            className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
                          >
                            Quick Assign
                          </button>
                        )}
                        {ticket.action === 'Escalate' && (
                          <button 
                            onClick={() => handleEscalateTicket(ticket.id)}
                            className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
                          >
                            Escalate Now
                          </button>
                        )}
                        <button className="px-3 py-1 bg-gray-600 text-white text-xs rounded hover:bg-gray-700">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedView === 'unassigned' && (
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">📋 Unassigned Tickets - Ready for Assignment</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {unassignedTickets.map((ticket) => (
                  <div key={ticket.id} className="p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">{ticket.id}</span>
                          <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">{ticket.priority}</span>
                          <span className="text-sm text-gray-500">{ticket.age}</span>
                          <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">{ticket.category}</span>
                        </div>
                        <p className="text-sm text-gray-700 mt-1">{ticket.title}</p>
                      </div>
                      <div className="flex space-x-2">
                        <select className="text-xs border border-gray-300 rounded px-2 py-1">
                          <option>Select Agent</option>
                          {teamMembers.map(member => (
                            <option key={member.id} value={member.id}>
                              {member.name} ({member.currentLoad}/{member.maxLoad})
                            </option>
                          ))}
                        </select>
                        <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                          Assign
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Team Status & Quick Actions */}
        <div className="space-y-6">
          {/* Team Workload */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900">👥 Team Workload</h3>
            </div>
            <div className="p-4 space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{member.name}</div>
                    <div className="text-xs text-gray-500">{member.skills.join(', ')}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-700">{member.currentLoad}/{member.maxLoad}</div>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          member.currentLoad / member.maxLoad > 0.8 ? 'bg-red-500' : 
                          member.currentLoad / member.maxLoad > 0.6 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${(member.currentLoad / member.maxLoad) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900">⚡ Quick Actions</h3>
            </div>
            <div className="p-4 space-y-2">
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                📞 Emergency Escalation Protocol
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                🔄 Auto-Assign by Skills
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                📊 Generate Shift Report
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                🎯 Set Team Priorities
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                📋 Bulk Status Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
