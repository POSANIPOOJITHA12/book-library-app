// Optional seed script to add sample books to MongoDB
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Book = require('./models/Book');

const seed = async () => {
  await connectDB();
  await Book.deleteMany({});

  const sample = [
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', status: 'Read' },
    { title: '1984', author: 'George Orwell', status: 'Not Read' },
    { title: 'To Kill a Mockingbird', author: 'Harper Lee', status: 'Read' }
  ];

  await Book.insertMany(sample);
  console.log('Seeded sample books');
  process.exit(0);
};

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
