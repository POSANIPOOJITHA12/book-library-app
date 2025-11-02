import React from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, X } from 'lucide-react'

export default function SearchFilters({ filters, setFilters, categories, onClear, resultsCount }) {
  const hasActiveFilters = filters.search || filters.category || filters.status || 
    filters.progressMin > 0 || filters.progressMax < 100

  return (
    <motion.div
      className="search-filters"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="filter-header">
        <div className="filter-title">
          <Filter size={20} />
          <span>Search & Filters</span>
        </div>
        {hasActiveFilters && (
          <button className="clear-btn" onClick={onClear}>
            <X size={16} />
            Clear All
          </button>
        )}
      </div>

      <div className="filters-grid">
        {/* Search Bar */}
        <div className="filter-group search-group">
          <label>
            <Search size={16} />
            Search
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={e => setFilters(prev => ({ ...prev, search: e.target.value }))}
            placeholder="Search by title or author..."
          />
        </div>

        {/* Category Filter */}
        <div className="filter-group">
          <label>Category</label>
          <select
            value={filters.category}
            onChange={e => setFilters(prev => ({ ...prev, category: e.target.value }))}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="filter-group">
          <label>Status</label>
          <select
            value={filters.status}
            onChange={e => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="">All Books</option>
            <option value="Read">Read</option>
            <option value="Not Read">Not Read / Reading</option>
          </select>
        </div>

        {/* Progress Range */}
        <div className="filter-group progress-filter">
          <label>
            Progress Range: {filters.progressMin}% - {filters.progressMax}%
          </label>
          <div className="range-inputs">
            <input
              type="range"
              min="0"
              max="100"
              value={filters.progressMin}
              onChange={e => setFilters(prev => ({
                ...prev,
                progressMin: Math.min(Number(e.target.value), prev.progressMax)
              }))}
            />
            <input
              type="range"
              min="0"
              max="100"
              value={filters.progressMax}
              onChange={e => setFilters(prev => ({
                ...prev,
                progressMax: Math.max(Number(e.target.value), prev.progressMin)
              }))}
            />
          </div>
        </div>
      </div>

      <div className="results-count">
        {resultsCount} {resultsCount === 1 ? 'book' : 'books'} found
      </div>
    </motion.div>
  )
}