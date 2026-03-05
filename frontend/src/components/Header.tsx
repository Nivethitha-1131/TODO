import { motion } from 'framer-motion'

interface HeaderProps {
  title?: string
  subtitle?: string
}

export default function Header({ title = 'Welcome, Nive', subtitle }: HeaderProps) {
  const now = new Date()
  const greeting =
    now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="mb-8 flex items-center justify-between"
    >
      <div>
        <p className="text-sm font-inter text-beige opacity-50 mb-1 tracking-wide">
          {greeting} ✨
        </p>
        <h1 className="font-playfair text-3xl font-bold gold-text">{title}</h1>
        {subtitle && (
          <p className="text-sm font-inter text-beige opacity-60 mt-1">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <div
          className="px-4 py-2 rounded-full text-xs font-inter font-medium"
          style={{
            background: 'rgba(212,175,55,0.1)',
            border: '1px solid rgba(212,175,55,0.25)',
            color: '#D4AF37',
          }}
        >
          {now.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
        </div>
      </div>
    </motion.header>
  )
}
