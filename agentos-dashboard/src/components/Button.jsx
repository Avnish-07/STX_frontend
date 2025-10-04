const Button = ({ children, onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={`bg-agentos-cyan/10 text-agentos-cyan font-semibold px-4 py-2 rounded-lg shadow-md hover:opacity-95 transition-all duration-300 hover:translate-y-[-2px] hover:bg-agentos-cyan/20 ${className}`}
  >
    {children}
  </button>
)

export default Button