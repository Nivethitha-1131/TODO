import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import GlassCard from '../components/GlassCard'
import AnimatedButton from '../components/AnimatedButton'
import TaskCard, { Task } from '../components/TaskCard'
import TaskModal from '../components/TaskModal'
import FileCard from '../components/FileCard'
import { fadeInUp, staggerContainer, staggerItem, pageTransition } from '../animations/variants'

const API = '/api'

interface Link {
  id: number
  platform: string
  url: string
}

interface FileItem {
  id: number
  filename: string
  path: string
  uploaded_at: string
}

const linkIcons: Record<string, string> = {
  LinkedIn: '💼',
  GitHub: '🐙',
  Exercism: '🏋️',
  LeetCode: '⚡',
  HackerRank: '💻',
  Portfolio: '🌐',
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [links, setLinks] = useState<Link[]>([])
  const [files, setFiles] = useState<FileItem[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [editingLink, setEditingLink] = useState<number | null>(null)
  const [linkEditValue, setLinkEditValue] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all')
  const [filterPriority, setFilterPriority] = useState<'all' | 'High' | 'Medium' | 'Low'>('all')
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    fetchAll()
  }, [])

  const fetchAll = async () => {
    try {
      const [tasksRes, linksRes, filesRes] = await Promise.all([
        axios.get(`${API}/tasks`),
        axios.get(`${API}/links`),
        axios.get(`${API}/files`),
      ])
      setTasks(tasksRes.data)
      setLinks(linksRes.data)
      setFiles(filesRes.data)
    } catch (e) {
      console.error(e)
    }
  }

  const handleAddTask = () => {
    setEditingTask(null)
    setModalOpen(true)
  }

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const handleSaveTask = async (data: Partial<Task>) => {
    try {
      if (editingTask?.id) {
        const res = await axios.put(`${API}/tasks/${editingTask.id}`, data)
        setTasks((prev) => prev.map((t) => (t.id === editingTask.id ? res.data : t)))
      } else {
        const res = await axios.post(`${API}/tasks`, data)
        setTasks((prev) => [res.data, ...prev])
      }
      setModalOpen(false)
    } catch (e) {
      console.error(e)
    }
  }

  const handleDeleteTask = (id: number) => {
    setDeleteConfirm(id)
  }

  const confirmDelete = async () => {
    if (!deleteConfirm) return
    try {
      await axios.delete(`${API}/tasks/${deleteConfirm}`)
      setTasks((prev) => prev.filter((t) => t.id !== deleteConfirm))
    } catch (e) {
      console.error(e)
    }
    setDeleteConfirm(null)
  }

  const handleToggleTask = async (task: Task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed'
    try {
      const res = await axios.put(`${API}/tasks/${task.id}`, { status: newStatus })
      setTasks((prev) => prev.map((t) => (t.id === task.id ? res.data : t)))
    } catch (e) {
      console.error(e)
    }
  }

  const handleLinkEdit = (link: Link) => {
    setEditingLink(link.id)
    setLinkEditValue(link.url)
  }

  const handleLinkSave = async (id: number) => {
    try {
      await axios.put(`${API}/links/${id}`, { url: linkEditValue })
      setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, url: linkEditValue } : l)))
    } catch (e) {
      console.error(e)
    }
    setEditingLink(null)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    try {
      const res = await axios.post(`${API}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setFiles((prev) => [res.data, ...prev])
    } catch (e) {
      console.error(e)
    }
    setUploading(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleFileDelete = async (id: number) => {
    try {
      await axios.delete(`${API}/files/${id}`)
      setFiles((prev) => prev.filter((f) => f.id !== id))
    } catch (e) {
      console.error(e)
    }
  }

  const filteredTasks = tasks.filter((t) => {
    const statusMatch = filterStatus === 'all' || t.status === filterStatus
    const priorityMatch = filterPriority === 'all' || t.priority === filterPriority
    return statusMatch && priorityMatch
  })

  const pendingCount = tasks.filter((t) => t.status === 'pending').length
  const completedCount = tasks.filter((t) => t.status === 'completed').length
  const highCount = tasks.filter((t) => t.priority === 'High' && t.status === 'pending').length

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      {/* Main content */}
      <motion.main
        variants={pageTransition}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex-1 ml-64 p-8 overflow-auto"
        style={{ background: 'linear-gradient(135deg, #1E1A17 0%, #231C16 50%, #1E1A17 100%)' }}
      >
        <Header title="Welcome, Nive" subtitle="Your personal productivity space" />

        {/* Stats row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {[
            { label: 'Pending Tasks', value: pendingCount, icon: '⏳', color: '#D4AF37' },
            { label: 'Completed', value: completedCount, icon: '✅', color: '#6B9E6B' },
            { label: 'High Priority', value: highCount, icon: '🔥', color: '#C97B63' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              whileHover={{ scale: 1.02, y: -2 }}
              className="glass p-5 flex items-center gap-4"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: `${stat.color}18`, border: `1px solid ${stat.color}30` }}
              >
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold font-playfair" style={{ color: stat.color }}>
                  {stat.value}
                </p>
                <p className="text-xs font-inter text-beige opacity-50">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Task Manager */}
        <motion.section variants={fadeInUp} initial="hidden" animate="visible" className="mb-8">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-playfair text-xl font-semibold text-beige">Task Manager</h2>
              <p className="text-xs font-inter text-beige opacity-40 mt-0.5">
                {filteredTasks.length} tasks shown
              </p>
            </div>
            <AnimatedButton onClick={handleAddTask} variant="primary" size="sm">
              + Add Task
            </AnimatedButton>
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-4 flex-wrap">
            {(['all', 'pending', 'completed'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className="px-3 py-1.5 rounded-lg text-xs font-inter font-medium transition-all duration-200 capitalize"
                style={{
                  background: filterStatus === s ? 'rgba(212,175,55,0.2)' : 'rgba(255,255,255,0.04)',
                  color: filterStatus === s ? '#D4AF37' : 'rgba(245,230,211,0.5)',
                  border: `1px solid ${filterStatus === s ? 'rgba(212,175,55,0.4)' : 'rgba(255,255,255,0.08)'}`,
                }}
              >
                {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
            <div className="w-px bg-white bg-opacity-10 mx-1" />
            {(['all', 'High', 'Medium', 'Low'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                className="px-3 py-1.5 rounded-lg text-xs font-inter font-medium transition-all duration-200"
                style={{
                  background: filterPriority === p ? 'rgba(212,175,55,0.2)' : 'rgba(255,255,255,0.04)',
                  color: filterPriority === p ? '#D4AF37' : 'rgba(245,230,211,0.5)',
                  border: `1px solid ${filterPriority === p ? 'rgba(212,175,55,0.4)' : 'rgba(255,255,255,0.08)'}`,
                }}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Task grid */}
          {filteredTasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass py-16 text-center"
            >
              <p className="text-4xl mb-3">📋</p>
              <p className="font-inter text-beige opacity-40 text-sm">
                No tasks yet. Add your first task!
              </p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                    onToggle={handleToggleTask}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </motion.section>

        {/* Quick Storage + Document Vault */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Important Links */}
          <motion.section variants={fadeInUp} initial="hidden" animate="visible">
            <h2 className="font-playfair text-xl font-semibold text-beige mb-4">
              Important Links
            </h2>
            <GlassCard className="space-y-2">
              {links.map((link) => (
                <motion.div
                  key={link.id}
                  whileHover={{ x: 2 }}
                  className="flex items-center gap-3 group p-2 rounded-xl hover:bg-white hover:bg-opacity-5 transition-all"
                >
                  <span className="text-xl w-8 text-center">
                    {linkIcons[link.platform] || '🔗'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-inter font-semibold text-beige opacity-70 uppercase tracking-wide">
                      {link.platform}
                    </p>
                    {editingLink === link.id ? (
                      <div className="flex gap-2 mt-1">
                        <input
                          value={linkEditValue}
                          onChange={(e) => setLinkEditValue(e.target.value)}
                          className="text-xs flex-1 bg-transparent outline-none"
                          style={{
                            borderBottom: '1px solid rgba(212,175,55,0.5)',
                            color: '#D4AF37',
                            padding: '2px 0',
                          }}
                          onKeyDown={(e) => e.key === 'Enter' && handleLinkSave(link.id)}
                          autoFocus
                        />
                        <button
                          onClick={() => handleLinkSave(link.id)}
                          className="text-xs text-gold font-semibold hover:text-beige transition-colors"
                          style={{ color: '#D4AF37' }}
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingLink(null)}
                          className="text-xs text-beige opacity-40 hover:opacity-70 transition-opacity"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs truncate block hover:underline"
                        style={{ color: 'rgba(212,175,55,0.7)' }}
                      >
                        {link.url}
                      </a>
                    )}
                  </div>
                  {editingLink !== link.id && (
                    <motion.button
                      onClick={() => handleLinkEdit(link)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-white hover:bg-opacity-10 text-beige opacity-50 transition-all"
                      whileTap={{ scale: 0.9 }}
                      title="Edit URL"
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </motion.button>
                  )}
                </motion.div>
              ))}
            </GlassCard>
          </motion.section>

          {/* Document Vault */}
          <motion.section variants={fadeInUp} initial="hidden" animate="visible">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-playfair text-xl font-semibold text-beige">Document Vault</h2>
              <AnimatedButton
                onClick={() => fileInputRef.current?.click()}
                variant="secondary"
                size="sm"
                disabled={uploading}
              >
                {uploading ? '⏳ Uploading...' : '+ Upload'}
              </AnimatedButton>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.gif,.webp,.svg"
              onChange={handleFileUpload}
              className="hidden"
            />

            {files.length === 0 ? (
              <motion.div
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="glass py-12 text-center cursor-pointer hover:border-gold hover:border-opacity-30 transition-all"
                style={{ border: '2px dashed rgba(212,175,55,0.2)' }}
              >
                <p className="text-3xl mb-2">📂</p>
                <p className="text-sm font-inter text-beige opacity-40">
                  Click to upload PDF or images
                </p>
                <p className="text-xs font-inter text-beige opacity-25 mt-1">
                  Supported: PDF, JPG, PNG, SVG
                </p>
              </motion.div>
            ) : (
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <AnimatePresence>
                    {files.map((file) => (
                      <FileCard key={file.id} file={file} onDelete={handleFileDelete} />
                    ))}
                  </AnimatePresence>
                  {/* Upload more */}
                  <motion.div
                    onClick={() => fileInputRef.current?.click()}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="glass p-4 flex flex-col items-center justify-center gap-2 cursor-pointer"
                    style={{ border: '1px dashed rgba(212,175,55,0.2)', minHeight: '100px' }}
                  >
                    <span className="text-2xl opacity-40">+</span>
                    <span className="text-xs font-inter text-beige opacity-30">Add file</span>
                  </motion.div>
                </div>
              </div>
            )}
          </motion.section>
        </div>
      </motion.main>

      {/* Task Modal */}
      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
        initial={editingTask}
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-strong p-7 max-w-sm w-full text-center"
            >
              <div className="text-4xl mb-3">🗑️</div>
              <h3 className="font-playfair text-lg font-semibold text-beige mb-2">Delete Task?</h3>
              <p className="text-sm font-inter text-beige opacity-50 mb-6">
                This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <AnimatedButton variant="ghost" onClick={() => setDeleteConfirm(null)} fullWidth>
                  Cancel
                </AnimatedButton>
                <AnimatedButton variant="danger" onClick={confirmDelete} fullWidth>
                  Delete
                </AnimatedButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
