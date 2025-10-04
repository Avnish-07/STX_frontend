import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const IntegrationStatus = () => {
  const { integrationStatus, runConnectionTest, loading, error } = useContext(AppContext);
  const [testing, setTesting] = useState(false);

  const handleTestConnection = async () => {
    try {
      setTesting(true);
      await runConnectionTest();
    } catch (err) {
      console.error('Test failed:', err);
    } finally {
      setTesting(false);
    }
  };

  const getStatusColor = (completion) => {
    if (completion === 100) return 'bg-green-500';
    if (completion >= 70) return 'bg-blue-500';
    if (completion >= 30) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  const getStatusText = (completion) => {
    if (completion === 100) return 'Completed';
    if (completion >= 70) return 'In Progress';
    if (completion >= 30) return 'Started';
    return 'Pending';
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-cyan-400 text-lg">Loading integration status...</div>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-red-400 text-lg">Error loading integration status</div>
    </div>
  );

  const integrationData = integrationStatus || {
    overallProgress: 65,
    stages: [],
    connectionTest: { status: 'connected', lastTest: new Date().toISOString(), responseTime: '1.2s', successRate: 98.7 }
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Integration Status</h1>
        <p className="text-gray-400 mt-2">Monitor the connection between your ERP system and AgentOS</p>
      </div>

      {/* Overall Progress */}
      <div className="bg-[#132A4E] p-6 rounded-2xl shadow-md border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-white">Overall Integration Progress</h2>
          <div className="text-2xl font-bold text-cyan-400">
            {integrationData.overallProgress}%
          </div>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-4 mb-2">
          <div 
            className="bg-cyan-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${integrationData.overallProgress}%` }}
          ></div>
        </div>
        <div className="text-gray-400 text-sm">
          {integrationData.overallProgress === 100 ? 'Integration Complete' : 'Integration in Progress'}
        </div>
      </div>

      {/* Integration Stages */}
      <div className="bg-[#132A4E] p-6 rounded-2xl shadow-md border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-6">ERP Integration Status</h2>
        
        <div className="space-y-6">
          {integrationData.stages.map((stage) => (
            <div key={stage.id} className="bg-[#0A1A32] p-6 rounded-xl border border-gray-700">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{stage.name}</h3>
                  <p className="text-gray-400 mt-1">{stage.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-cyan-400">{stage.completion}%</div>
                  <div className={`text-sm ${
                    stage.status === 'completed' ? 'text-green-400' :
                    stage.status === 'in-progress' ? 'text-yellow-400' : 'text-gray-400'
                  }`}>
                    {getStatusText(stage.completion)}
                  </div>
                </div>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-3 mb-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-500 ${getStatusColor(stage.completion)}`}
                  style={{ width: `${stage.completion}%` }}
                ></div>
              </div>
              
              <div className="text-gray-400 text-sm">
                {stage.details}
              </div>

              {/* Stage Details Table */}
              <div className="mt-4 bg-[#132A4E] rounded-lg p-4">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-gray-700">
                      <td className="py-2 text-gray-400 font-medium">Completion</td>
                      <td className="py-2 text-white text-right">{stage.completion}%</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-gray-400 font-medium">Status</td>
                      <td className="py-2 text-right">
                        <span className={`px-2 py-1 rounded text-xs ${
                          stage.status === 'completed' ? 'bg-green-900 text-green-300' :
                          stage.status === 'in-progress' ? 'bg-yellow-900 text-yellow-300' :
                          'bg-gray-700 text-gray-300'
                        }`}>
                          {getStatusText(stage.completion)}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Connection Test */}
      <div className="bg-[#132A4E] p-6 rounded-2xl shadow-md border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-white">Connection Test</h2>
          <button 
            onClick={handleTestConnection}
            disabled={testing}
            className="bg-purple-700 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition-colors disabled:opacity-50 flex items-center"
          >
            {testing ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Testing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Test Connection
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0A1A32] p-4 rounded-xl border border-gray-700 text-center">
            <div className={`text-2xl font-bold mb-2 ${
              integrationData.connectionTest.status === 'connected' ? 'text-green-400' : 'text-red-400'
            }`}>
              {integrationData.connectionTest.status === 'connected' ? 'Connected' : 'Disconnected'}
            </div>
            <div className="text-gray-400 text-sm">Connection Status</div>
          </div>
          
          <div className="bg-[#0A1A32] p-4 rounded-xl border border-gray-700 text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-2">{integrationData.connectionTest.responseTime}</div>
            <div className="text-gray-400 text-sm">Response Time</div>
          </div>
          
          <div className="bg-[#0A1A32] p-4 rounded-xl border border-gray-700 text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-2">{integrationData.connectionTest.successRate}%</div>
            <div className="text-gray-400 text-sm">Success Rate</div>
          </div>
        </div>

        <div className="mt-4 text-gray-400 text-sm">
          Last test: {new Date(integrationData.connectionTest.lastTest).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default IntegrationStatus;