import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const ActivityLog = () => {
  const { activityLog, loading, error } = useContext(AppContext);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-cyan-400 text-lg">Loading activity log...</div>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-red-400 text-lg">Error loading activity log</div>
    </div>
  );

  const logs = activityLog || [];

  const getAgentColor = (agent) => {
    const colors = {
      'Inventory Agent': 'text-blue-400',
      'Finance Agent': 'text-green-400',
      'Planner Agent': 'text-purple-400',
      'Logistics Agent': 'text-orange-400',
      'System': 'text-cyan-400'
    };
    return colors[agent] || 'text-gray-400';
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Activity Log</h1>
        <p className="text-gray-400 mt-2">Recent system activities and events</p>
      </div>

      <div className="bg-[#132A4E] p-6 rounded-2xl shadow-md border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-6">Activity Log</h2>
        
        <div className="space-y-4">
          {logs.map((log) => (
            <div key={log.id} className="bg-[#0A1A32] p-4 rounded-xl border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    log.type === 'success' ? 'bg-green-500' : 
                    log.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
                  }`}></div>
                  <span className={`font-semibold ${getAgentColor(log.agent)}`}>
                    {log.agent}
                  </span>
                </div>
                <span className="text-gray-500 text-sm">
                  {formatTimestamp(log.timestamp)}
                </span>
              </div>
              <p className="text-gray-300 ml-6">{log.action}</p>
            </div>
          ))}
        </div>

        {logs.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            No activity logs found
          </div>
        )}

        <div className="mt-6 flex justify-between items-center">
          <button className="text-gray-400 hover:text-white transition-colors flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export Logs
          </button>
          
          <div className="flex space-x-2">
            <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors">
              Previous
            </button>
            <button className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLog;