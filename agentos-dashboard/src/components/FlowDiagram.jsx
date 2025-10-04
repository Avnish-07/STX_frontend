import React from 'react';
import { FiServer, FiCpu, FiChevronRight, FiLink } from 'react-icons/fi';
import Button from './Button';

const FlowDiagram = () => (
  <div className="bg-agentos-card-bg p-8 rounded-2xl shadow-agent border border-gray-700 flex flex-col md:flex-row items-center justify-between gap-6">
    <div className="flex items-center gap-8 md:gap-12 flex-wrap justify-center">
      {/* ERP System */}
      <div className="text-center">
        <FiServer className="text-4xl text-agentos-cyan mx-auto mb-2" />
        <h4 className="font-semibold text-white">ERP System</h4>
        <p className="text-sm text-gray-300">SAP ECC 6.0</p>
      </div>

      <FiChevronRight className="text-2xl text-agentos-purple hidden md:block" />

      {/* Integration */}
      <div className="text-center">
        <FiLink className="text-4xl text-agentos-cyan mx-auto mb-2" />
        <h4 className="font-semibold text-white">Integration</h4>
        <p className="text-sm text-gray-300">OData Services</p>
      </div>

      <FiChevronRight className="text-2xl text-agentos-purple hidden md:block" />

      {/* AgentOS */}
      <div className="text-center">
        <FiCpu className="text-4xl text-agentos-cyan mx-auto mb-2" />
        <h4 className="font-semibold text-white">AgentOS</h4>
        <p className="text-sm text-gray-300">AI Layer</p>
      </div>
    </div>

    <div className="mt-4 md:mt-0">
      <Button>View Detailed Report</Button>
    </div>
  </div>
);

export default FlowDiagram;