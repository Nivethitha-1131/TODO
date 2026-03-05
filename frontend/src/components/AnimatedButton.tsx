import { motion } from 'framer-motion'
import { ReactNode, useState } from 'react'

interface AnimatedButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  fullWidth?: boolean
}

const variants = {
  primary: {
    background: 'linear-gradient(135deg, #D4AF37, #C97B63)',
    color: '#1E1A17',
    border: 'none',
    fontWeight: '600',
  },
  secondary: {
    background: 'rgba(212,175,55,0.12)',
    color: '#D4AF37',
    border: '1px solid rgba(212,175,55,0.35)',
    fontWeight: '500',
  },
  danger: {
    background: 'rgba(201,123,99,0.15)',
    color: '#C97B63',
    border: '1px solid rgba(201,123,99,0.35)',
    fontWeight: '500',
  },
  ghost: {
    background: 'rgba(255,255,255,0.05)',
    color: '#F5E6D3',
    border: '1px solid rgba(255,255,255,0.1)',
    fontWeight: '500',
  },
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-8 py-3.5 text-base rounded-2xl',
}

export default function AnimatedButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  fullWidth = false,
}: AnimatedButtonProps) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setRipples((prev) => [...prev, { id, x, y }])
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600)
    onClick?.()
  }

  return (
    <motion.button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.03, y: -1 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`relative overflow-hidden btn-shine font-inter transition-all duration-200 ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      style={variants[variant]}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute pointer-events-none rounded-full animate-ping"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
            background: 'rgba(255,255,255,0.3)',
            animationDuration: '0.6s',
          }}
        />
      ))}
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
