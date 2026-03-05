import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: '⚡' },
  { label: 'Analytics', path: '/analytics', icon: '📊' },
  { label: 'History', path: '/history', icon: '🕐' },
  { label: 'Profile', path: '/profile', icon: '👤' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    localStorage.removeItem('nive_logged_in')
    navigate('/login')
  }

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-0 left-0 h-full w-64 z-40 flex flex-col"
      style={{
        background: 'rgba(30, 26, 23, 0.95)',
        backdropFilter: 'blur(24px)',
        borderRight: '1px solid rgba(212, 175, 55, 0.15)',
      }}
    >
      {/* Logo */}
      <div className="p-6 border-b border-gold border-opacity-10">
        <h1 className="font-playfair text-xl font-bold gold-text">NIVE's</h1>
        <p className="text-xs text-beige opacity-50 mt-1 font-inter tracking-widest uppercase">
          Smart Dashboard
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              whileHover={{ x: 4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 group ${
                isActive
                  ? 'bg-gold bg-opacity-15 text-gold border border-gold border-opacity-30'
                  : 'text-beige text-opacity-70 hover:bg-white hover:bg-opacity-5 hover:text-beige'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-inter font-medium text-sm">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-gold"
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gold border-opacity-10">
        <motion.button
          onClick={handleLogout}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-terracotta hover:bg-terracotta hover:bg-opacity-10 transition-all duration-200 font-inter font-medium text-sm"
        >
          <span>🚪</span>
          <span>Logout</span>
        </motion.button>
      </div>
    </motion.aside>
  )
}
