import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Trash2, CheckCircle, Circle, Edit2, Save, X } from 'lucide-react'

export default function BookCard({ book, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [progress, setProgress] = useState(book.progress || 0)
  const [category, setCategory] = useState(book.category || 'Uncategorized')

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.2 }
    }
  }

  const handleSaveEdit = () => {
    onUpdate(book._id, { progress, category })
    setIsEditing(false)
  }

  const toggleStatus = () => {
    const newStatus = book.status === 'Read' ? 'Not Read' : 'Read'
    onUpdate(book._id, { status: newStatus })
  }

  const coverUrl = book.coverImage
    ? (book.coverImage.startsWith('http') ? book.coverImage : `http://localhost:5001${book.coverImage}`)
    : null

  return (
    <motion.div
      className={`book-card ${book.status === 'Read' ? 'read' : ''}`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
    >
      {/* Book Cover */}
      <div className="book-cover">
        {coverUrl ? (
          <img src={coverUrl} alt={book.title} />
        ) : (
          <div className="cover-placeholder">
            <span>📚</span>
          </div>
        )}
        <div className="status-badge">
          {book.status === 'Read' ? (
            <CheckCircle size={16} />
          ) : (
            <Circle size={16} />
          )}
        </div>
      </div>

      {/* Book Info */}
      <div className="book-content">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>

        {/* Category Badge */}
        {isEditing ? (
          <input
            type="text"
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="category-input"
          />
        ) : (
          <span className="category-badge">{book.category}</span>
        )}

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="progress-label">
            <span>Progress</span>
            <span className="progress-value">{isEditing ? progress : book.progress}%</span>
          </div>
          
          {isEditing ? (
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={e => setProgress(Number(e.target.value))}
              className="progress-slider"
            />
          ) : (
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${book.progress}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="book-actions">
          {isEditing ? (
            <>
              <button className="btn-save" onClick={handleSaveEdit}>
                <Save size={16} />
                Save
              </button>
              <button className="btn-cancel" onClick={() => {
                setIsEditing(false)
                setProgress(book.progress)
                setCategory(book.category)
              }}>
                <X size={16} />
                Cancel
              </button>
            </>
          ) : (
            <>
              <button className="btn-status" onClick={toggleStatus}>
                {book.status === 'Read' ? 'Mark Unread' : 'Mark Read'}
              </button>
              <button className="btn-edit" onClick={() => setIsEditing(true)}>
                <Edit2 size={16} />
              </button>
              <button className="btn-delete" onClick={() => onDelete(book._id)}>
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}