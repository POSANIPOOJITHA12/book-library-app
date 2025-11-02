import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import SearchFilters from './components/SearchFilters'
import ThemeToggle from './components/ThemeToggle'
import './styles/global.css'

const API_URL = 'http://localhost:5001/api/books'

export default function App() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [message, setMessage] = useState(null)
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
    progressMin: 0,
    progressMax: 100
  })

  const fetchBooks = async () => {
    try {
      // Build query string from filters
      const params = new URLSearchParams()
      if (filters.search) params.append('search', filters.search)
      if (filters.category) params.append('category', filters.category)
      if (filters.status) params.append('isRead', filters.status === 'Read' ? 'true' : 'false')
      if (filters.progressMin > 0) params.append('progressMin', filters.progressMin)
      if (filters.progressMax < 100) params.append('progressMax', filters.progressMax)

      const res = await axios.get(`${API_URL}?${params.toString()}`)
      setBooks(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_URL}/categories`)
      setCategories(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchBooks()
    fetchCategories()
  }, [filters])

  const addBook = async (formData) => {
    try {
      const res = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setBooks(prev => [res.data, ...prev])
      showMessage('Book added successfully! 📚', 'success')
      fetchCategories() // Refresh categories
    } catch (err) {
      console.error(err)
      showMessage('Failed to add book', 'error')
    }
  }

  const updateBook = async (id, updateData) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, updateData)
      setBooks(prev => prev.map(b => (b._id === id ? res.data : b)))
      showMessage('Book updated! ✓', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Update failed', 'error')
    }
  }

  const deleteBook = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      setBooks(prev => prev.filter(b => b._id !== id))
      showMessage('Book deleted', 'info')
    } catch (err) {
      console.error(err)
    }
  }

  const showMessage = (text, type = 'info') => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      status: '',
      progressMin: 0,
      progressMax: 100
    })
  }

  return (
    <div className="app">
      <ThemeToggle />
      
      <div className="container">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>📚 Book Library</h1>
          <p className="subtitle">Track your reading journey</p>
        </motion.header>

        <AnimatePresence>
          {message && (
            <motion.div
              className={`toast toast-${message.type}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {message.text}
            </motion.div>
          )}
        </AnimatePresence>

        <BookForm onAdd={addBook} categories={categories} />

        <SearchFilters
          filters={filters}
          setFilters={setFilters}
          categories={categories}
          onClear={clearFilters}
          resultsCount={books.length}
        />

        <BookList
          books={books}
          onUpdate={updateBook}
          onDelete={deleteBook}
        />
      </div>
    </div>
  )
}