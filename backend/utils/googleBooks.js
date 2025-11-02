const axios = require('axios');

/**
 * Fetch book cover image from Google Books API
 * @param {string} title - Book title
 * @param {string} author - Book author (optional, for better results)
 * @returns {Promise<string|null>} - Cover image URL or null
 */
const fetchBookCover = async (title, author = '') => {
  try {
    // Build search query
    const query = author ? `${title} ${author}` : title;
    const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=1`;

    const response = await axios.get(url);

    if (response.data.items && response.data.items.length > 0) {
      const book = response.data.items[0];
      
      // Try to get high-quality thumbnail
      const imageLinks = book.volumeInfo?.imageLinks;
      
      if (imageLinks) {
        // Priority: large > medium > thumbnail > smallThumbnail
        return imageLinks.large || 
               imageLinks.medium || 
               imageLinks.thumbnail || 
               imageLinks.smallThumbnail || 
               null;
      }
    }

    return null; // No cover found
  } catch (error) {
    console.error('Google Books API Error:', error.message);
    return null;
  }
};

module.exports = { fetchBookCover };