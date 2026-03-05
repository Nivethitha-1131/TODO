import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import GlassCard from '../components/GlassCard'
import { pageTransition, staggerContainer, staggerItem } from '../animations/variants'

const API = '/api'

interface HistoryItem {
  id: number
  action: string
  timestamp: string
}

function getActionStyle(action: string) {
  if (action.toLowerCase().includes('completed'))
    return { color: '#6B9E6B', bg: 'rgba(107,158,107,0.12)', icon: '✅', border: 'rgba(107,158,107,0.25)' }
  if (action.toLowerCase().includes('deleted') || action.toLowerCase().includes('delete'))
    return { color: '#C97B63', bg: 'rgba(201,123,99,0.12)', icon: '🗑️', border: 'rgba(201,123,99,0.25)' }
  if (action.toLowerCase().includes('upload'))
    return { color: '#7BA7C9', bg: 'rgba(123,167,201,0.12)', icon: '📎', border: 'rgba(123,167,201,0.25)' }
  if (action.toLowerCase().includes('created') || action.toLowerCase().includes('create'))
    return { color: '#D4AF37', bg: 'rgba(212,175,55,0.12)', icon: '✨', border: 'rgba(212,175,55,0.25)' }
  return { color: '#D4AF37', bg: 'rgba(212,175,55,0.08)', icon: '📝', border: 'rgba(212,175,55,0.15)' }
}

function groupByDate(items: HistoryItem[]) {
  const groups: Record<string, HistoryItem[]> = {}
  items.forEach((item) => {
    const date = new Date(item.timestamp)
    const key = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    if (!groups[key]) groups[key] = []
    groups[key].push(item)
  })
  return groups
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [filter, setFilter] = useState<'all' | 'weekly' | 'monthly'>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    axios
      .get(`${API}/history`, { params: { filter } })
      .then((res) => setHistory(res.data))
      .finally(() => setLoading(false))
  }, [filter])

  const grouped = groupByDate(history)

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <motion.main
        variants={pageTransition}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex-1 ml-64 p-8 overflow-auto"
        style={{ background: 'linear-gradient(135deg, #1E1A17 0%, #231C16 50%, #1E1A17 100%)' }}
      >
        <Header title="Activity History" subtitle="Track everything you've done" />

        {/* Filter tabs */}
        <div className="flex gap-2 mb-8">
          {(['all', 'weekly', 'monthly'] as const).map((f) => (
            <motion.button
              key={f}
              onClick={() => setFilter(f)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2 rounded-xl text-sm font-inter font-medium capitalize transition-all duration-200"
              style={{
                background: filter === f ? 'rgba(212,175,55,0.18)' : 'rgba(255,255,255,0.04)',
                color: filter === f ? '#D4AF37' : 'rgba(245,230,211,0.5)',
                border: `1px solid ${filter === f ? 'rgba(212,175,55,0.4)' : 'rgba(255,255,255,0.08)'}`,
              }}
            >
              {f === 'all' ? 'All Time' : f === 'weekly' ? 'This Week' : 'This Month'}
            </motion.button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-8 h-8 border-2 border-t-transparent rounded-full"
              style={{ borderColor: '#D4AF37', borderTopColor: 'transparent' }}
            />
          </div>
        ) : history.length === 0 ? (
          <div className="glass py-20 text-center">
            <p className="text-4xl mb-3">🕐</p>
            <p className="text-sm font-inter text-beige opacity-40">
              No activity recorded yet. Start using the dashboard!
            </p>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {Object.entries(grouped).map(([date, items]) => (
              <motion.div key={date} variants={staggerItem}>
                {/* Date separator */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.1)' }} />
                  <span
                    className="text-xs font-inter font-medium px-3 py-1 rounded-full"
                    style={{
                      color: '#D4AF37',
                      background: 'rgba(212,175,55,0.08)',
                      border: '1px solid rgba(212,175,55,0.15)',
                    }}
                  >
                    {date}
                  </span>
                  <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.1)' }} />
                </div>

                {/* Timeline items */}
                <div className="relative">
                  {/* Vertical line */}
                  <div
                    className="absolute left-5 top-0 bottom-0 w-px"
                    style={{ background: 'rgba(212,175,55,0.1)' }}
                  />

                  <div className="space-y-3">
                    <AnimatePresence>
                      {items.map((item, idx) => {
                        const style = getActionStyle(item.action)
                        const time = new Date(item.timestamp).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })

                        return (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="flex items-center gap-4 pl-2"
                          >
                            {/* Icon bubble */}
                            <div
                              className="w-7 h-7 rounded-full flex items-center justify-center text-sm flex-shrink-0 z-10"
                              style={{
                                background: style.bg,
                                border: `1px solid ${style.border}`,
                                boxShadow: `0 0 12px ${style.bg}`,
                              }}
                            >
                              <span style={{ fontSize: '13px' }}>{style.icon}</span>
                            </div>

                            {/* Card */}
                            <motion.div
                              whileHover={{ x: 3, scale: 1.005 }}
                              className="flex-1 glass px-4 py-3 flex items-center justify-between gap-3"
                            >
                              <p
                                className="text-sm font-inter font-medium"
                                style={{ color: style.color }}
                              >
                                {item.action}
                              </p>
                              <span
                                className="text-xs font-inter flex-shrink-0"
                                style={{ color: 'rgba(245,230,211,0.35)' }}
                              >
                                {time}
                              </span>
                            </motion.div>
                          </motion.div>
                        )
                      })}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.main>
    </div>
  )
}
