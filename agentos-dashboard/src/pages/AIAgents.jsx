import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const AIAgents = () => {
  const { agents, loading, error } = useContext(AppContext);
  const [showDeployModal, setShowDeployModal] = useState(false);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-cyan-400 text-lg">Loading agents...</div>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-red-400 text-lg">Error loading agents</div>
    </div>
  );

  const aiAgentsList = [
    {
      id: 1,
      name: "Inventory Agent",
      description: "Manages stock levels and predictions",
      status: "Active"
    },
    {
      id: 2,
      name: "Finance Agent",
      description: "Handles approvals and budgeting",
      status: "Active"
    },
    {
      id: 3,
      name: "Planner Agent",
      description: "Optimizes restocking and logistics",
      status: "Active"
    },
    {
      id: 4,
      name: "Logistics Agent",
      description: "Coordinates shipments and deliveries",
      status: "Inactive"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">AI Agents</h1>
        <p className="text-gray-400 mt-2">Monitor and control your AI agents</p>
      </div>

      <div className="bg-[#132A4E] p-6 rounded-2xl shadow-md border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-white">AI Agent Management</h2>
          <button 
            onClick={() => setShowDeployModal(true)}
            className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Deploy New Agent
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiAgentsList.map((agent) => (
            <div key={agent.id} className="bg-[#0A1A32] p-6 rounded-xl border border-gray-700">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  agent.status === 'Active' 
                    ? 'bg-green-900 text-green-300' 
                    : 'bg-red-900 text-red-300'
                }`}>
                  {agent.status}
                </span>
              </div>
              <p className="text-gray-400 mb-4">{agent.description}</p>
              <div className="flex space-x-3">
                <button className="bg-blue-700 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors">
                  Configure
                </button>
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors">
                  Logs
                </button>
                {agent.status === 'Active' ? (
                  <button className="bg-red-700 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors">
                    Stop
                  </button>
                ) : (
                  <button className="bg-green-700 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors">
                    Start
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deploy Modal */}
      {showDeployModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#132A4E] p-6 rounded-2xl w-96 border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-4">Deploy New Agent</h3>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Agent Name" 
                className="w-full p-3 bg-[#0A1A32] border border-gray-600 rounded-lg text-white"
              />
              <select className="w-full p-3 bg-[#0A1A32] border border-gray-600 rounded-lg text-white">
                <option>Select Agent Type</option>
                <option>Inventory Management</option>
                <option>Financial Analysis</option>
                <option>Logistics Planning</option>
                <option>Data Sync</option>
              </select>
              <div className="flex space-x-3 justify-end">
                <button 
                  onClick={() => setShowDeployModal(false)}
                  className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors">
                  Deploy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAgents;