import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { fadeInUp, staggerContainer, staggerItem } from '../animations/variants'

export default function IndexPage() {
  const navigate = useNavigate()

  return (
    <div className="page-wrapper min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Floating blur shapes */}
      <div
        className="absolute top-[-10%] left-[-5%] w-80 h-80 rounded-full animate-float"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-96 h-96 rounded-full animate-float-delay"
        style={{ background: 'radial-gradient(circle, rgba(201,123,99,0.1) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />
      <div
        className="absolute top-[40%] left-[60%] w-60 h-60 rounded-full animate-float-delay2"
        style={{ background: 'radial-gradient(circle, rgba(62,39,35,0.4) 0%, transparent 70%)', filter: 'blur(30px)' }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="text-center z-10 px-6 max-w-2xl"
      >
        {/* Decorative line */}
        <motion.div variants={staggerItem} className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold opacity-60" />
          <span className="text-gold text-xs font-inter tracking-[0.3em] uppercase opacity-80">
            Personal Space
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold opacity-60" />
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={staggerItem}
          className="font-playfair font-bold mb-4 leading-tight flex flex-col items-center gap-1"
        >
          <span
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.6rem)',
              background: 'linear-gradient(135deg, #D4AF37 0%, #F5E6D3 50%, #D4AF37 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shine 4s linear infinite',
              display: 'inline-block',
              paddingLeft: '2px',
            }}
          >
            NIVE's
          </span>
          <span
            style={{
              fontSize: 'clamp(1.6rem, 4vw, 3rem)',
              background: 'linear-gradient(135deg, #C97B63 0%, #F5E6D3 40%, #D4AF37 70%, #F5E6D3 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shine 4s linear infinite',
              display: 'inline-block',
              paddingLeft: '2px',
              letterSpacing: '0.15em',
            }}
          >
            PERSONALISATION
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={staggerItem}
          className="font-inter text-lg mb-2 font-light"
          style={{ color: 'rgba(245,230,211,0.7)', letterSpacing: '0.05em' }}
        >
          Personal Productivity Space
        </motion.p>

        <motion.p
          variants={staggerItem}
          className="font-inter text-sm mb-12"
          style={{ color: 'rgba(245,230,211,0.4)' }}
        >
          Tasks · Storage · Analytics · Growth
        </motion.p>

        {/* Enter button */}
        <motion.div variants={staggerItem}>
          <motion.button
            onClick={() => navigate('/login')}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center gap-3 px-10 py-4 btn-shine font-inter font-semibold text-base tracking-wide"
            style={{
              background: 'linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(201,123,99,0.15) 100%)',
              border: '1px solid rgba(212,175,55,0.45)',
              borderRadius: '50px',
              color: '#D4AF37',
              boxShadow: '0 8px 32px rgba(212,175,55,0.15), inset 0 1px 0 rgba(255,255,255,0.1)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span>Enter</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>

        {/* Bottom decorative */}
        <motion.div
          variants={staggerItem}
          className="mt-16 flex items-center justify-center gap-2"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: '#D4AF37' }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
