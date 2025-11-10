const Book = require('../models/Book');

// Get all books
const getBooks = async (req, res, next) => {
  try {
    const books = await Book.find({ isAvailable: true });
    res.json(books);
  } catch (error) {
    next(error);
  }
};

// Get book by ID
const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    next(error);
  }
};

// Seed sample books
const seedBooks = async (req, res, next) => {
  try {
    const sampleBooks = [
      {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 12.99,
        description: "A classic novel of the Jazz Age exploring themes of idealism, resistance to change, and excess.",
        category: "Fiction",
        pages: 180,
        isAvailable: true
      },
      {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: 14.99,
        description: "A gripping tale of racial injustice and childhood innocence in the American South.",
        category: "Fiction",
        pages: 281,
        isAvailable: true
      },
      {
        title: "1984",
        author: "George Orwell",
        price: 11.99,
        description: "Dystopian social science fiction novel about totalitarian control and surveillance.",
        category: "Science Fiction",
        pages: 328,
        isAvailable: true
      },
      {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        price: 10.99,
        description: "A romantic novel of manners that depicts the emotional development of protagonist Elizabeth Bennet.",
        category: "Romance",
        pages: 432,
        isAvailable: true
      },
      {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        price: 13.99,
        description: "Fantasy novel about the adventures of hobbit Bilbo Baggins.",
        category: "Fantasy",
        pages: 310,
        isAvailable: true
      },
      {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        price: 15.99,
        description: "The first novel in the Harry Potter series following Harry's discovery of his magical heritage.",
        category: "Fantasy",
        pages: 320,
        isAvailable: true
      }
    ];

    await Book.deleteMany({});
    await Book.insertMany(sampleBooks);
    
    res.json({ 
      message: 'Sample books added successfully', 
      count: sampleBooks.length 
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBooks,
  getBookById,
  seedBooks
};