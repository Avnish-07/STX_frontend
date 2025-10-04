import React, { useContext } from 'react'
import StatusIndicator from './StatusIndicator'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  const { systemStatus } = useContext(AppContext)
  const online = systemStatus?.percent >= 90

  return (
    <header className="h-20 px-6 flex items-center justify-between bg-agentos-navy rounded-2xl m-4 shadow-agent">
      <h2 className="text-2xl font-bold text-agentos-cyan">Dashboard</h2>
      <div className="flex items-center gap-4">
        <div className="text-sm text-agentos-purple">Admin User</div>
        <StatusIndicator online={online} />
      </div>
    </header>
  )
}

export default Navbar