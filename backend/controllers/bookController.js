const Book = require('../models/Book');
const { fetchBookCover } = require('../utils/googleBooks');

// GET /api/books - with SEARCH & FILTER support
exports.getBooks = async (req, res) => {
  try {
    const { author, category, isRead, progressMin, progressMax, search } = req.query;
    
    // Build filter object
    let filter = {};

    // Filter by author (case-insensitive partial match)
    if (author) {
      filter.author = { $regex: author, $options: 'i' };
    }

    // Filter by category (case-insensitive)
    if (category) {
      filter.category = { $regex: category, $options: 'i' };
    }

    // Filter by read status
    if (isRead === 'true') {
      filter.status = 'Read';
    } else if (isRead === 'false') {
      filter.status = 'Not Read';
    }

    // Filter by progress range
    if (progressMin !== undefined || progressMax !== undefined) {
      filter.progress = {};
      if (progressMin !== undefined) filter.progress.$gte = Number(progressMin);
      if (progressMax !== undefined) filter.progress.$lte = Number(progressMax);
    }

    // Search across title and author
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } }
      ];
    }

    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// POST /api/books - Create book with optional auto-fetch cover
exports.createBook = async (req, res) => {
  try {
    const { title, author, category, autoFetchCover } = req.body;
    
    if (!title || !author) {
      return res.status(400).json({ message: 'Title and author are required' });
    }

    let coverImage = null;

    // If file uploaded via multer
    if (req.file) {
      coverImage = `/uploads/${req.file.filename}`;
    }
    // If user wants to auto-fetch cover from Google Books
    else if (autoFetchCover === 'true' || autoFetchCover === true) {
      coverImage = await fetchBookCover(title, author);
    }

    const newBook = new Book({
      title,
      author,
      category: category || 'Uncategorized',
      coverImage,
      progress: 0,
      status: 'Not Read'
    });

    const saved = await newBook.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PUT /api/books/:id - Update book (status, progress, category, cover)
exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, progress, category, coverImage } = req.body;

    const updateData = {};

    // Update status
    if (status && ['Read', 'Not Read'].includes(status)) {
      updateData.status = status;
    }

    // Update progress
    if (progress !== undefined) {
      const progressNum = Number(progress);
      if (progressNum >= 0 && progressNum <= 100) {
        updateData.progress = progressNum;
        
        // Auto-update status based on progress
        if (progressNum === 100) {
          updateData.status = 'Read';
        } else if (progressNum > 0) {
          updateData.status = 'Not Read'; // Currently reading
        }
      }
    }

    // Update category
    if (category) {
      updateData.category = category;
    }

    // Update cover image (if new file uploaded)
    if (req.file) {
      updateData.coverImage = `/uploads/${req.file.filename}`;
    } else if (coverImage) {
      updateData.coverImage = coverImage;
    }

    const book = await Book.findByIdAndUpdate(id, updateData, { new: true });
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE /api/books/:id
exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findByIdAndDelete(id);
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/books/categories - Get list of all unique categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Book.distinct('category');
    res.json(categories.filter(cat => cat)); // Remove null/empty
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};