import { motion } from 'framer-motion'
import AnimatedButton from './AnimatedButton'

export interface Task {
  id: number
  title: string
  description: string
  priority: 'High' | 'Medium' | 'Low'
  status: 'pending' | 'completed'
  due_date: string | null
  created_at: string
}

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: number) => void
  onToggle: (task: Task) => void
}

const priorityConfig = {
  High: {
    color: '#C97B63',
    bg: 'rgba(201,123,99,0.12)',
    border: 'rgba(201,123,99,0.3)',
    dot: '#C97B63',
  },
  Medium: {
    color: '#D4AF37',
    bg: 'rgba(212,175,55,0.12)',
    border: 'rgba(212,175,55,0.3)',
    dot: '#D4AF37',
  },
  Low: {
    color: '#6B9E6B',
    bg: 'rgba(107,158,107,0.12)',
    border: 'rgba(107,158,107,0.3)',
    dot: '#6B9E6B',
  },
}

export default function TaskCard({ task, onEdit, onDelete, onToggle }: TaskCardProps) {
  const p = priorityConfig[task.priority] || priorityConfig.Medium
  const isCompleted = task.status === 'completed'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isCompleted ? 0.65 : 1, y: 0 }}
      exit={{ opacity: 0, x: -30, transition: { duration: 0.25 } }}
      whileHover={{
        scale: 1.015,
        boxShadow: `0 8px 32px rgba(212,175,55,0.18), 0 0 0 1px rgba(212,175,55,0.35)`,
      }}
      transition={{ duration: 0.2 }}
      className="glass p-4 flex flex-col gap-2 group"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Completion toggle */}
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => onToggle(task)}
            className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200"
            style={{
              borderColor: isCompleted ? '#D4AF37' : 'rgba(245,230,211,0.3)',
              background: isCompleted ? 'rgba(212,175,55,0.2)' : 'transparent',
            }}
          >
            {isCompleted && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-gold text-xs font-bold"
                style={{ color: '#D4AF37', fontSize: '10px' }}
              >
                ✓
              </motion.span>
            )}
          </motion.button>

          <div className="flex-1 min-w-0">
            <h3
              className="font-inter font-semibold text-sm leading-snug truncate"
              style={{
                color: isCompleted ? 'rgba(245,230,211,0.5)' : '#F5E6D3',
                textDecoration: isCompleted ? 'line-through' : 'none',
              }}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-xs mt-0.5 text-beige opacity-40 truncate">
                {task.description}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg hover:bg-white hover:bg-opacity-10 text-beige text-opacity-60 hover:text-beige transition-all"
            title="Edit"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-lg hover:bg-terracotta hover:bg-opacity-20 text-terracotta text-opacity-70 hover:text-terracotta transition-all"
            title="Delete"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 mt-1 flex-wrap">
        <span
          className="px-2 py-0.5 rounded-md text-xs font-medium font-inter flex items-center gap-1"
          style={{ background: p.bg, color: p.color, border: `1px solid ${p.border}` }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: p.dot }}
          />
          {task.priority}
        </span>
        {task.due_date && (
          <span className="text-xs text-beige opacity-40 font-inter">
            📅 {new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        )}
        {isCompleted && (
          <span
            className="ml-auto text-xs font-inter px-2 py-0.5 rounded-md"
            style={{ background: 'rgba(212,175,55,0.1)', color: '#D4AF37' }}
          >
            Done ✓
          </span>
        )}
      </div>
    </motion.div>
  )
}
