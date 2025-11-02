import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, BookOpen, User, Tag, Sparkles } from 'lucide-react'

const PREDEFINED_CATEGORIES = [
  'Fiction', 'Non-Fiction', 'Mystery', 'Thriller', 'Romance',
  'Science Fiction', 'Fantasy', 'Biography', 'History', 'Self-Help',
  'Business', 'Poetry', 'Drama', 'Horror', 'Adventure', 'Other'
]

export default function BookForm({ onAdd, categories }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('Fiction')
  const [coverImage, setCoverImage] = useState(null)
  const [autoFetchCover, setAutoFetchCover] = useState(true)
  const [preview, setPreview] = useState(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setCoverImage(file)
      setAutoFetchCover(false)
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim() || !author.trim()) return

    const formData = new FormData()
    formData.append('title', title.trim())
    formData.append('author', author.trim())
    formData.append('category', category)
    
    if (coverImage) {
      formData.append('coverImage', coverImage)
    } else if (autoFetchCover) {
      formData.append('autoFetchCover', 'true')
    }

    onAdd(formData)
    
    // Reset form
    setTitle('')
    setAuthor('')
    setCategory('Fiction')
    setCoverImage(null)
    setPreview(null)
    setAutoFetchCover(true)
  }

  return (
    <motion.form
      className="book-form"
      onSubmit={submit}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            <BookOpen size={18} />
            Book Title *
          </label>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter book title"
            required
          />
        </div>

        <div className="form-group">
          <label>
            <User size={18} />
            Author *
          </label>
          <input
            value={author}
            onChange={e => setAuthor(e.target.value)}
            placeholder="Enter author name"
            required
          />
        </div>

        <div className="form-group">
          <label>
            <Tag size={18} />
            Category
          </label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {PREDEFINED_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group cover-upload">
          <label>
            <Upload size={18} />
            Book Cover
          </label>
          
          <div className="upload-options">
            <label className="upload-btn">
              {preview ? 'Change Image' : 'Upload Image'}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={autoFetchCover && !coverImage}
                onChange={e => setAutoFetchCover(e.target.checked)}
                disabled={!!coverImage}
              />
              <Sparkles size={16} />
              Auto-fetch cover
            </label>
          </div>

          {preview && (
            <div className="preview-box">
              <img src={preview} alt="Preview" />
              <button
                type="button"
                className="remove-preview"
                onClick={() => {
                  setCoverImage(null)
                  setPreview(null)
                  setAutoFetchCover(true)
                }}
              >
                ×
              </button>
            </div>
          )}
        </div>
      </div>

      <button type="submit" className="submit-btn">
        Add Book to Library
      </button>
    </motion.form>
  )
}