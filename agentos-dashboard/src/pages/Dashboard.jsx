import React, { useContext } from 'react';
import Card from '../components/Card';
import FlowDiagram from '../components/FlowDiagram';
import { AppContext } from '../context/AppContext';

const Dashboard = () => {
  const { systemStatus, agents, erp, loading, error } = useContext(AppContext);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-agentos-cyan text-lg">Loading...</div>
    </div>
  );
  
  if (error) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-red-400 text-lg">Error fetching data</div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-2">Monitor your AgentOS integration platform</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card 
          title="System Status" 
          value={`${systemStatus.percent}%`} 
          subtitle={systemStatus.message} 
        />
        <Card 
          title="Active Agents" 
          value={`${agents.running}/${agents.total}`} 
          subtitle={agents.message} 
        />
        <Card 
          title="ERP Connection" 
          value={erp.connected ? 'Connected' : 'Disconnected'} 
          subtitle={erp.connected ? `${erp.name} integrated` : 'No ERP connection'} 
        />
      </div>

      <FlowDiagram />
    </div>
  );
};

export default Dashboard;