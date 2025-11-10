const mongoose = require('mongoose');
require('dotenv').config();

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  price: Number,
  description: String,
  category: String,
  pages: Number,
  isAvailable: Boolean
});

const Book = mongoose.model('Book', bookSchema);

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
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/library', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing books
    await Book.deleteMany({});
    console.log('Cleared existing books');

    // Insert sample books
    const result = await Book.insertMany(sampleBooks);
    console.log(`Successfully seeded ${result.length} books`);

    // Display the books
    console.log('\nBooks in database:');
    result.forEach(book => {
      console.log(`- ${book.title} by ${book.author} ($${book.price})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();