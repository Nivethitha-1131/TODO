import { motion } from 'framer-motion'

interface FileItem {
  id: number
  filename: string
  path: string
  uploaded_at: string
}

interface FileCardProps {
  file: FileItem
  onDelete: (id: number) => void
}

function getFileIcon(filename: string) {
  const ext = filename.split('.').pop()?.toLowerCase()
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext || '')) return '🖼️'
  if (ext === 'pdf') return '📄'
  return '📁'
}

function getFileColor(filename: string) {
  const ext = filename.split('.').pop()?.toLowerCase()
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext || ''))
    return { bg: 'rgba(107,158,107,0.12)', border: 'rgba(107,158,107,0.3)', color: '#6B9E6B' }
  if (ext === 'pdf')
    return { bg: 'rgba(201,123,99,0.12)', border: 'rgba(201,123,99,0.3)', color: '#C97B63' }
  return { bg: 'rgba(212,175,55,0.12)', border: 'rgba(212,175,55,0.3)', color: '#D4AF37' }
}

export default function FileCard({ file, onDelete }: FileCardProps) {
  const icon = getFileIcon(file.filename)
  const col = getFileColor(file.filename)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      whileHover={{ scale: 1.03, boxShadow: `0 8px 32px ${col.border}` }}
      className="glass p-4 flex flex-col items-center gap-2 group relative text-center"
      style={{ border: `1px solid ${col.border}` }}
    >
      <motion.div
        whileHover={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 0.4 }}
        className="text-3xl"
      >
        {icon}
      </motion.div>
      <p className="text-xs font-inter font-medium truncate w-full" style={{ color: col.color }} title={file.filename}>
        {file.filename}
      </p>
      <p className="text-xs text-beige opacity-30">
        {new Date(file.uploaded_at).toLocaleDateString()}
      </p>
      <motion.button
        initial={{ opacity: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onDelete(file.id)}
        className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-terracotta opacity-0 group-hover:opacity-100 hover:bg-terracotta hover:bg-opacity-20 transition-all"
        style={{ fontSize: '10px' }}
      >
        ✕
      </motion.button>
    </motion.div>
  )
}
