import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import GlassCard from '../components/GlassCard'
import AnimatedButton from '../components/AnimatedButton'
import { pageTransition, staggerContainer, staggerItem } from '../animations/variants'

const API = '/api'

interface Link {
  id: number
  platform: string
  url: string
}

const linkIcons: Record<string, string> = {
  LinkedIn: '💼',
  GitHub: '🐙',
  Exercism: '🏋️',
  LeetCode: '⚡',
  HackerRank: '💻',
  Portfolio: '🌐',
}

const initialProfile = {
  name: 'Nivethitha',
  email: 'nivethitha1131@gmail.com',
  education: 'AI and Data Science Engineering Student',
  bio: 'Passionate about technology and productivity. Building cool things one line at a time. 🚀',
  photo: '',
}

export default function ProfilePage() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('nive_profile')
    return saved ? JSON.parse(saved) : initialProfile
  })
  const [editing, setEditing] = useState(false)
  const [editForm, setEditForm] = useState(profile)
  const [links, setLinks] = useState<Link[]>([])
  const [editingLink, setEditingLink] = useState<number | null>(null)
  const [linkVal, setLinkVal] = useState('')
  const photoRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    axios.get(`${API}/links`).then((res) => setLinks(res.data))
  }, [])

  const handleSaveProfile = () => {
    setProfile(editForm)
    localStorage.setItem('nive_profile', JSON.stringify(editForm))
    setEditing(false)
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const data = ev.target?.result as string
      setEditForm((p: typeof editForm) => ({ ...p, photo: data }))
    }
    reader.readAsDataURL(file)
  }

  const handleLinkSave = async (id: number) => {
    try {
      await axios.put(`${API}/links/${id}`, { url: linkVal })
      setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, url: linkVal } : l)))
    } catch {}
    setEditingLink(null)
  }

  const inputStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(212,175,55,0.2)',
    color: '#F5E6D3',
    borderRadius: '10px',
    padding: '10px 14px',
    width: '100%',
    fontFamily: 'Inter, sans-serif',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
  }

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
        <Header title="Profile" subtitle="Your personal information" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl space-y-6"
        >
          {/* Profile Card */}
          <motion.div variants={staggerItem}>
            <GlassCard className="!p-8">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="w-24 h-24 rounded-2xl overflow-hidden cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, rgba(212,175,55,0.2), rgba(201,123,99,0.2))',
                      border: '2px solid rgba(212,175,55,0.3)',
                    }}
                    onClick={() => editing && photoRef.current?.click()}
                  >
                    {(editing ? editForm.photo : profile.photo) ? (
                      <img
                        src={editing ? editForm.photo : profile.photo}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl">
                        👤
                      </div>
                    )}
                    {editing && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-2xl">
                        <span className="text-white text-xs font-inter">Change</span>
                      </div>
                    )}
                  </motion.div>
                  <input
                    ref={photoRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 w-full">
                  {editing ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-inter uppercase tracking-wider mb-1 block" style={{ color: 'rgba(245,230,211,0.5)' }}>Name</label>
                          <input
                            style={inputStyle}
                            value={editForm.name}
                            onChange={(e) => setEditForm((p: typeof editForm) => ({ ...p, name: e.target.value }))}
                            onFocus={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.6)')}
                            onBlur={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.2)')}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-inter uppercase tracking-wider mb-1 block" style={{ color: 'rgba(245,230,211,0.5)' }}>Email</label>
                          <input
                            style={inputStyle}
                            value={editForm.email}
                            onChange={(e) => setEditForm((p: typeof editForm) => ({ ...p, email: e.target.value }))}
                            onFocus={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.6)')}
                            onBlur={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.2)')}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-inter uppercase tracking-wider mb-1 block" style={{ color: 'rgba(245,230,211,0.5)' }}>Education</label>
                        <input
                          style={inputStyle}
                          value={editForm.education}
                          onChange={(e) => setEditForm((p: typeof editForm) => ({ ...p, education: e.target.value }))}
                          onFocus={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.6)')}
                          onBlur={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.2)')}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-inter uppercase tracking-wider mb-1 block" style={{ color: 'rgba(245,230,211,0.5)' }}>Bio</label>
                        <textarea
                          style={{ ...inputStyle, resize: 'none', minHeight: 80 }}
                          value={editForm.bio}
                          onChange={(e) => setEditForm((p: typeof editForm) => ({ ...p, bio: e.target.value }))}
                          onFocus={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.6)')}
                          onBlur={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.2)')}
                        />
                      </div>
                      <div className="flex gap-3 pt-1">
                        <AnimatedButton variant="ghost" onClick={() => { setEditing(false); setEditForm(profile) }}>
                          Cancel
                        </AnimatedButton>
                        <AnimatedButton variant="primary" onClick={handleSaveProfile}>
                          Save Profile
                        </AnimatedButton>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <h2 className="font-playfair text-2xl font-bold gold-text">{profile.name}</h2>
                        <AnimatedButton
                          variant="secondary"
                          size="sm"
                          onClick={() => { setEditing(true); setEditForm(profile) }}
                        >
                          Edit
                        </AnimatedButton>
                      </div>
                      <p className="text-sm font-inter mb-1" style={{ color: 'rgba(245,230,211,0.6)' }}>
                        ✉️ {profile.email}
                      </p>
                      <p className="text-sm font-inter mb-3" style={{ color: 'rgba(212,175,55,0.8)' }}>
                        🎓 {profile.education}
                      </p>
                      <div
                        className="px-4 py-3 rounded-xl text-sm font-inter"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          color: 'rgba(245,230,211,0.65)',
                          lineHeight: '1.6',
                        }}
                      >
                        {profile.bio}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Stats badges */}
          <motion.div variants={staggerItem} className="grid grid-cols-3 gap-4">
            {[
              { label: 'Focused', icon: '🎯', desc: 'Goal oriented' },
              { label: 'Creative', icon: '🧠', desc: 'Problem solver' },
              { label: 'Builder', icon: '⚡', desc: 'Always building' },
            ].map((badge) => (
              <motion.div
                key={badge.label}
                whileHover={{ scale: 1.03, y: -2 }}
                className="glass p-4 text-center"
              >
                <div className="text-2xl mb-1">{badge.icon}</div>
                <p className="text-sm font-inter font-semibold text-beige">{badge.label}</p>
                <p className="text-xs font-inter text-beige opacity-40 mt-0.5">{badge.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Links */}
          <motion.div variants={staggerItem}>
            <h3 className="font-playfair text-lg font-semibold text-beige mb-4">Quick Links</h3>
            <GlassCard className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {links.map((link) => (
                <motion.div
                  key={link.id}
                  whileHover={{ scale: 1.02, y: -1 }}
                  className="group relative p-3 rounded-xl transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(212,175,55,0.12)',
                  }}
                >
                  {editingLink === link.id ? (
                    <div className="space-y-2">
                      <input
                        value={linkVal}
                        onChange={(e) => setLinkVal(e.target.value)}
                        style={{ ...inputStyle, fontSize: '12px', padding: '6px 10px' }}
                        onKeyDown={(e) => e.key === 'Enter' && handleLinkSave(link.id)}
                        autoFocus
                      />
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleLinkSave(link.id)}
                          className="text-xs font-semibold px-2 py-1 rounded"
                          style={{ background: 'rgba(212,175,55,0.2)', color: '#D4AF37' }}
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingLink(null)}
                          className="text-xs px-2 py-1 rounded text-beige opacity-50"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{linkIcons[link.platform] || '🔗'}</span>
                        <span className="text-xs font-inter font-semibold text-beige opacity-70 uppercase tracking-wide">
                          {link.platform}
                        </span>
                      </div>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs truncate block"
                        style={{ color: 'rgba(212,175,55,0.65)' }}
                      >
                        {link.url}
                      </a>
                      <motion.button
                        onClick={() => { setEditingLink(link.id); setLinkVal(link.url) }}
                        className="absolute top-2 right-2 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ background: 'rgba(212,175,55,0.1)' }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="#D4AF37" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </motion.button>
                    </>
                  )}
                </motion.div>
              ))}
            </GlassCard>
          </motion.div>
        </motion.div>
      </motion.main>
    </div>
  )
}
