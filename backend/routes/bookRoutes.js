const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const upload = require('../config/multer');

// GET /api/books - Get all books (with optional filters)
router.get('/', bookController.getBooks);

// GET /api/books/categories - Get list of all categories
router.get('/categories', bookController.getCategories);

// POST /api/books - Create new book (with optional file upload)
router.post('/', upload.single('coverImage'), bookController.createBook);

// PUT /api/books/:id - Update book (status, progress, category, cover)
router.put('/:id', upload.single('coverImage'), bookController.updateBook);

// DELETE /api/books/:id - Delete book
router.delete('/:id', bookController.deleteBook);

module.exports = router;