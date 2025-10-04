import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Analytics = () => {
  const { analytics, loading, error } = useContext(AppContext);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-cyan-400 text-lg">Loading analytics...</div>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-red-400 text-lg">Error loading analytics</div>
    </div>
  );

  const metrics = analytics || {
    uptime: 95.1,
    avgResponseTime: 2.5,
    processedToday: 1248,
    errors: 0,
    performance: []
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Analytics</h1>
        <p className="text-gray-400 mt-2">Performance metrics and insights</p>
      </div>

      <div className="bg-[#132A4E] p-6 rounded-2xl shadow-md border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-6">System Analytics</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#0A1A32] p-4 rounded-xl border border-gray-700 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{metrics.uptime}%</div>
            <div className="text-gray-400 text-sm">System Uptime</div>
          </div>
          <div className="bg-[#0A1A32] p-4 rounded-xl border border-gray-700 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{metrics.avgResponseTime}s</div>
            <div className="text-gray-400 text-sm">Avg Response Time</div>
          </div>
          <div className="bg-[#0A1A32] p-4 rounded-xl border border-gray-700 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{metrics.processedToday.toLocaleString()}</div>
            <div className="text-gray-400 text-sm">Processed Today</div>
          </div>
          <div className="bg-[#0A1A32] p-4 rounded-xl border border-gray-700 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{metrics.errors}</div>
            <div className="text-gray-400 text-sm">Errors</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Agent Performance Chart */}
          <div className="bg-[#0A1A32] p-6 rounded-xl border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Agent Performance Chart</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {metrics.performance.map((item, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div 
                    className="w-full bg-cyan-500 rounded-t transition-all duration-500"
                    style={{ height: `${item.performance}%` }}
                  ></div>
                  <div className="text-gray-400 text-xs mt-2">{item.month}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ERP Integration Metrics */}
          <div className="bg-[#0A1A32] p-6 rounded-xl border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">ERP Integration Metrics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>Data Sync Success Rate</span>
                  <span>98.7%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '98.7%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>API Response Time</span>
                  <span>1.2s</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>Error Rate</span>
                  <span>0.3%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: '0.3%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button className="bg-purple-700 hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition-colors flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;