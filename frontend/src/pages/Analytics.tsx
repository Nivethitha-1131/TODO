import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import GlassCard from '../components/GlassCard'
import { pageTransition, staggerContainer, staggerItem } from '../animations/variants'

const API = '/api'

interface Analytics {
  total: number
  completed: number
  pending: number
  completion_rate: number
  priority_distribution: Record<string, number>
  weekly_completions: { week: string; completed: number }[]
  monthly_completions: { month: string; completed: number }[]
}

const COLORS = ['#C97B63', '#D4AF37', '#6B9E6B']
const PRIORITY_COLORS: Record<string, string> = {
  High: '#C97B63',
  Medium: '#D4AF37',
  Low: '#6B9E6B',
}

const customTooltipStyle = {
  background: 'rgba(30, 26, 23, 0.95)',
  border: '1px solid rgba(212,175,55,0.2)',
  borderRadius: '10px',
  fontFamily: 'Inter, sans-serif',
  fontSize: 12,
  color: '#F5E6D3',
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div style={customTooltipStyle} className="px-3 py-2">
        <p style={{ color: 'rgba(245,230,211,0.6)', marginBottom: 4, fontSize: 11 }}>{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color || '#D4AF37', fontWeight: 600 }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function AnalyticsPage() {
  const [data, setData] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`${API}/analytics`).then((res) => {
      setData(res.data)
      setLoading(false)
    })
  }, [])

  const pieData = data
    ? Object.entries(data.priority_distribution).map(([name, value]) => ({ name, value }))
    : []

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
        <Header title="Analytics" subtitle="Your productivity insights" />

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full"
              style={{ borderColor: '#D4AF37', borderTopColor: 'transparent' }}
            />
          </div>
        ) : data ? (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            {/* KPI Cards */}
            <motion.div variants={staggerItem} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Tasks', value: data.total, icon: '📋', color: '#D4AF37' },
                { label: 'Completed', value: data.completed, icon: '✅', color: '#6B9E6B' },
                { label: 'Pending', value: data.pending, icon: '⏳', color: '#C97B63' },
                {
                  label: 'Completion Rate',
                  value: `${data.completion_rate}%`,
                  icon: '📈',
                  color: '#D4AF37',
                },
              ].map((kpi) => (
                <motion.div
                  key={kpi.label}
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="glass p-5 text-center"
                >
                  <div className="text-3xl mb-2">{kpi.icon}</div>
                  <p
                    className="font-playfair text-2xl font-bold"
                    style={{ color: kpi.color }}
                  >
                    {kpi.value}
                  </p>
                  <p className="text-xs font-inter text-beige opacity-50 mt-1">{kpi.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Completion rate bar */}
            <motion.div variants={staggerItem}>
              <GlassCard>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-playfair text-lg font-semibold text-beige">
                    Overall Progress
                  </h3>
                  <span
                    className="text-sm font-inter font-bold"
                    style={{ color: '#D4AF37' }}
                  >
                    {data.completion_rate}%
                  </span>
                </div>
                <div
                  className="w-full h-3 rounded-full overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${data.completion_rate}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    className="h-full rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #D4AF37, #C97B63)',
                      boxShadow: '0 0 12px rgba(212,175,55,0.4)',
                    }}
                  />
                </div>
                <p className="text-xs font-inter text-beige opacity-40 mt-2">
                  {data.completed} of {data.total} tasks completed
                </p>
              </GlassCard>
            </motion.div>

            {/* Charts row */}
            <motion.div variants={staggerItem} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Weekly bar chart */}
              <div className="lg:col-span-2">
                <GlassCard>
                  <h3 className="font-playfair text-lg font-semibold text-beige mb-5">
                    Weekly Completions
                  </h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={data.weekly_completions} barSize={28}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(245,230,211,0.05)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="week"
                        tick={{ fill: 'rgba(245,230,211,0.4)', fontFamily: 'Inter', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: 'rgba(245,230,211,0.4)', fontFamily: 'Inter', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        allowDecimals={false}
                      />
                      <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(212,175,55,0.05)' }} />
                      <Bar dataKey="completed" name="Completed" radius={[6, 6, 0, 0]}>
                        {data.weekly_completions.map((_entry, index) => (
                          <Cell
                            key={index}
                            fill={
                              index === data.weekly_completions.length - 1
                                ? '#D4AF37'
                                : 'rgba(212,175,55,0.35)'
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </GlassCard>
              </div>

              {/* Priority Pie */}
              <div>
                <GlassCard className="h-full">
                  <h3 className="font-playfair text-lg font-semibold text-beige mb-5">
                    Priority Split
                  </h3>
                  {pieData.length > 0 ? (
                    <>
                      <ResponsiveContainer width="100%" height={160}>
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={72}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell
                                key={index}
                                fill={PRIORITY_COLORS[entry.name] || COLORS[index % COLORS.length]}
                                stroke="none"
                              />
                            ))}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="space-y-1.5 mt-3">
                        {pieData.map((entry) => (
                          <div key={entry.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ background: PRIORITY_COLORS[entry.name] || '#D4AF37' }}
                              />
                              <span className="text-xs font-inter text-beige opacity-60">
                                {entry.name}
                              </span>
                            </div>
                            <span
                              className="text-xs font-inter font-semibold"
                              style={{ color: PRIORITY_COLORS[entry.name] || '#D4AF37' }}
                            >
                              {entry.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="h-40 flex items-center justify-center">
                      <p className="text-sm font-inter text-beige opacity-30">No tasks yet</p>
                    </div>
                  )}
                </GlassCard>
              </div>
            </motion.div>

            {/* Monthly Line chart */}
            <motion.div variants={staggerItem}>
              <GlassCard>
                <h3 className="font-playfair text-lg font-semibold text-beige mb-5">
                  Monthly Trend
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={data.monthly_completions}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(245,230,211,0.05)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: 'rgba(245,230,211,0.4)', fontFamily: 'Inter', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: 'rgba(245,230,211,0.4)', fontFamily: 'Inter', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="completed"
                      name="Completed"
                      stroke="#D4AF37"
                      strokeWidth={2.5}
                      dot={{ fill: '#D4AF37', r: 4, strokeWidth: 0 }}
                      activeDot={{ r: 6, fill: '#D4AF37' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </GlassCard>
            </motion.div>
          </motion.div>
        ) : (
          <p className="text-center text-beige opacity-40 font-inter mt-20">Failed to load analytics.</p>
        )}
      </motion.main>
    </div>
  )
}
