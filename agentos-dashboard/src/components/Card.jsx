import React from 'react';

const Card = ({ title, value, subtitle }) => (
  <div className="bg-agentos-card-bg p-6 rounded-2xl shadow-agent border border-gray-700 transition-all duration-300 hover:translate-y-[-5px]">
    <h3 className="text-agentos-purple font-semibold text-sm uppercase tracking-wider border-b border-agentos-purple/30 pb-2 mb-4">{title}</h3>
    <div className="mt-3">
      <div className="text-4xl font-bold text-agentos-cyan text-shadow-lg shadow-agentos-cyan/30">{value}</div>
      <div className="text-sm text-gray-300 mt-2">{subtitle}</div>
    </div>
  </div>
);

export default Card;