import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Task } from './TaskCard'
import AnimatedButton from './AnimatedButton'
import { modalVariants } from '../animations/variants'

interface TaskModalProps {
  open: boolean
  onClose: () => void
  onSave: (data: Partial<Task>) => void
  initial?: Partial<Task> | null
}

const emptyTask = { title: '', description: '', priority: 'Medium', status: 'pending', due_date: '' }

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

export default function TaskModal({ open, onClose, onSave, initial }: TaskModalProps) {
  const [form, setForm] = useState<Partial<Task>>(emptyTask as Partial<Task>)

  useEffect(() => {
    if (open) {
      setForm(initial ? { ...initial } : { ...emptyTask } as Partial<Task>)
    }
  }, [open, initial])

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title?.trim()) return
    onSave(form)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="glass-strong w-full max-w-md"
            style={{ padding: '28px' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-playfair text-xl font-semibold gold-text">
                {initial?.id ? 'Edit Task' : 'New Task'}
              </h2>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-beige opacity-50 hover:opacity-100 hover:bg-white hover:bg-opacity-10 transition-all"
              >
                ✕
              </motion.button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-inter text-beige opacity-60 mb-1.5 block uppercase tracking-wider">
                  Title *
                </label>
                <input
                  style={inputStyle}
                  placeholder="Task title..."
                  value={form.title || ''}
                  onChange={(e) => handleChange('title', e.target.value)}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.6)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.2)')}
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs font-inter text-beige opacity-60 mb-1.5 block uppercase tracking-wider">
                  Description
                </label>
                <textarea
                  style={{ ...inputStyle, resize: 'none', minHeight: 80 }}
                  placeholder="Optional description..."
                  value={form.description || ''}
                  onChange={(e) => handleChange('description', e.target.value)}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.6)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.2)')}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-inter text-beige opacity-60 mb-1.5 block uppercase tracking-wider">
                    Priority
                  </label>
                  <select
                    style={inputStyle}
                    value={form.priority || 'Medium'}
                    onChange={(e) => handleChange('priority', e.target.value)}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.6)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.2)')}
                  >
                    <option value="High">🔴 High</option>
                    <option value="Medium">🟡 Medium</option>
                    <option value="Low">🟢 Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-inter text-beige opacity-60 mb-1.5 block uppercase tracking-wider">
                    Due Date
                  </label>
                  <input
                    type="date"
                    style={{ ...inputStyle, colorScheme: 'dark' }}
                    value={form.due_date || ''}
                    onChange={(e) => handleChange('due_date', e.target.value)}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.6)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(212,175,55,0.2)')}
                  />
                </div>
              </div>

              {initial?.id && (
                <div>
                  <label className="text-xs font-inter text-beige opacity-60 mb-1.5 block uppercase tracking-wider">
                    Status
                  </label>
                  <select
                    style={inputStyle}
                    value={form.status || 'pending'}
                    onChange={(e) => handleChange('status', e.target.value)}
                  >
                    <option value="pending">⏳ Pending</option>
                    <option value="completed">✅ Completed</option>
                  </select>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <AnimatedButton variant="ghost" onClick={onClose} fullWidth>
                  Cancel
                </AnimatedButton>
                <AnimatedButton type="submit" variant="primary" fullWidth>
                  {initial?.id ? 'Save Changes' : 'Add Task'}
                </AnimatedButton>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
