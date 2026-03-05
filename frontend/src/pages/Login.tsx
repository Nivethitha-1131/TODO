import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { fadeInUp, staggerContainer, staggerItem } from '../animations/variants'
import AnimatedButton from '../components/AnimatedButton'

const API = '/api'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await axios.post(`${API}/login`, { email, password })
      if (res.data.success) {
        localStorage.setItem('nive_logged_in', 'true')
        navigate('/dashboard')
      }
    } catch {
      setError('Invalid email or password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(212,175,55,0.2)',
    color: '#F5E6D3',
    borderRadius: '12px',
    padding: '14px 16px',
    width: '100%',
    fontFamily: 'Inter, sans-serif',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.2s',
  }

  return (
    <div className="page-wrapper min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background blobs */}
      <div
        className="absolute top-[-15%] right-[-10%] w-[500px] h-[500px] rounded-full animate-float"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full animate-float-delay"
        style={{ background: 'radial-gradient(circle, rgba(201,123,99,0.08) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md px-4 z-10"
      >
        {/* Back */}
        <motion.button
          variants={staggerItem}
          onClick={() => navigate('/')}
          whileHover={{ x: -3 }}
          className="flex items-center gap-2 text-sm font-inter mb-8 text-beige opacity-40 hover:opacity-70 transition-opacity"
        >
          ← Back
        </motion.button>

        {/* Card */}
        <motion.div
          variants={staggerItem}
          className="glass-strong"
          style={{
            padding: '40px 36px',
            boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(212,175,55,0.15), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(212,175,55,0.2), rgba(201,123,99,0.2))',
                border: '1px solid rgba(212,175,55,0.3)',
                boxShadow: '0 8px 24px rgba(212,175,55,0.15)',
              }}
            >
              ✨
            </motion.div>
            <h1 className="font-playfair text-2xl font-bold gold-text mb-1">Welcome Back</h1>
            <p className="text-sm font-inter" style={{ color: 'rgba(245,230,211,0.5)' }}>
              Sign in to your personal space
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                className="block text-xs font-inter uppercase tracking-wider mb-2"
                style={{ color: 'rgba(245,230,211,0.5)' }}
              >
                Email
              </label>
              <input
                type="email"
                style={inputStyle}
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(212,175,55,0.6)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(212,175,55,0.08)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(212,175,55,0.2)'
                  e.target.style.boxShadow = 'none'
                }}
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label
                className="block text-xs font-inter uppercase tracking-wider mb-2"
                style={{ color: 'rgba(245,230,211,0.5)' }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  style={{ ...inputStyle, paddingRight: '48px' }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(212,175,55,0.6)'
                    e.target.style.boxShadow = '0 0 0 3px rgba(212,175,55,0.08)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(212,175,55,0.2)'
                    e.target.style.boxShadow = 'none'
                  }}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-beige opacity-40 hover:opacity-70 transition-opacity text-sm"
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-inter text-center px-3 py-2 rounded-lg"
                style={{ background: 'rgba(201,123,99,0.12)', color: '#C97B63', border: '1px solid rgba(201,123,99,0.25)' }}
              >
                ⚠️ {error}
              </motion.p>
            )}

            <div className="pt-2">
              <AnimatedButton
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-current border-t-transparent rounded-full inline-block"
                    />
                    Signing in...
                  </span>
                ) : (
                  'LOGIN'
                )}
              </AnimatedButton>
            </div>
          </form>

          {/* Footer note */}
          <p className="text-center text-xs font-inter mt-6" style={{ color: 'rgba(245,230,211,0.25)' }}>
            Private access only · Nive's personal space
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
