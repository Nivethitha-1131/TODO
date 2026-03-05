import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
  style?: React.CSSProperties
}

export default function GlassCard({ children, className = '', hover = false, onClick, style }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.015, borderColor: 'rgba(212,175,55,0.45)' } : {}}
      whileTap={onClick ? { scale: 0.99 } : {}}
      onClick={onClick}
      className={`glass p-5 ${hover ? 'cursor-pointer transition-shadow duration-300 glow-gold' : ''} ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  )
}
