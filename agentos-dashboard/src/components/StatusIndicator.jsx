const StatusIndicator = ({ online = false }) => (
  <div className="flex items-center gap-2">
    <span className={`inline-block w-3 h-3 rounded-full ${online ? 'bg-green-400 animate-pulse-slow' : 'bg-gray-500'}`}></span>
    <span className="text-sm text-gray-300">{online ? 'System Online' : 'Offline'}</span>
  </div>
)

export default StatusIndicator