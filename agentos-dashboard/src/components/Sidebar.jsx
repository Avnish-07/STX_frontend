import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/vite.svg'
import { FiHome, FiDatabase, FiCpu, FiBarChart2, FiSettings, FiClock } from 'react-icons/fi'

const links = [
  { to: '/', label: 'Dashboard', icon: <FiHome /> },
  { to: '/integration', label: 'Integration Status', icon: <FiDatabase /> },
  { to: '/agents', label: 'AI Agents', icon: <FiCpu /> },
  { to: '/analytics', label: 'Analytics', icon: <FiBarChart2 /> },
  { to: '/configuration', label: 'Configuration', icon: <FiSettings /> },
  { to: '/activity-log', label: 'Activity Log', icon: <FiClock /> }
]

const Sidebar = () => (
  <aside className="w-64 bg-agentos-sidebar-bg p-6 flex flex-col shadow-agent">
    <div className="mb-8 pb-6 border-b border-agentos-cyan/30">
      <h1 className="text-2xl font-bold text-agentos-cyan text-center mb-1">AgentOS</h1>
      <p className="text-xs text-agentos-purple text-center">ERP Integration Platform</p>
    </div>

    <nav className="flex flex-col gap-2 flex-1">
      {links.map(l => (
        <NavLink
          key={l.to}
          to={l.to}
          end
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
              isActive
                ? 'bg-[#1e466e] text-agentos-cyan shadow-md shadow-agentos-cyan/30'
                : 'text-gray-300 hover:text-white hover:bg-[#0E2A50]'
            }`
          }
        >
          <span className="text-xl">{l.icon}</span>
          <span className="font-medium">{l.label}</span>
        </NavLink>
      ))}
    </nav>

    <div className="text-sm text-gray-400 mt-6 text-center pt-4 border-t border-gray-700">v0.1.0</div>
  </aside>
)

export default Sidebar