const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['Read', 'Not Read'],
    default: 'Not Read'
  },
  // NEW: Book cover image
  coverImage: {
    type: String,
    default: null // URL or file path
  },
  // NEW: Category/Genre
  category: {
    type: String,
    trim: true,
    default: 'Uncategorized'
  },
  // NEW: Reading progress (0-100%)
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);