// const User = require('../models/User');

// // Get user's purchased books
// const getUserBooks = async (req, res, next) => {
//   try {
//     const user = await User.findOne({ email: req.params.email });
//     if (!user) {
//       return res.status(404).json({ error: 'User not found' });
//     }
//     res.json(user.purchasedBooks || []);
//   } catch (error) {
//     next(error);
//   }
// };

// // Add book to user's library (for testing and direct purchases)
// const addBookToLibrary = async (req, res, next) => {
//   try {
//     const { email } = req.params;
//     const { bookId, paymentMethod = 'test' } = req.body;

//     console.log('Adding book to library:', { email, bookId, paymentMethod }); // Debug log

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(404).json({ error: 'User not found' });
//     }

//     // Check if book already exists in library
//     const alreadyOwned = user.purchasedBooks.some(book => book.bookId === bookId);
//     if (alreadyOwned) {
//       return res.status(400).json({ error: 'Book already in library' });
//     }

//     // Add book to user's library
//     user.purchasedBooks.push({
//       bookId,
//       purchaseDate: new Date(),
//       paymentMethod
//     });

//     await user.save();

//     console.log('Book added successfully to user library'); // Debug log

//     res.json({ 
//       success: true, 
//       message: 'Book added to library',
//       purchasedBooks: user.purchasedBooks 
//     });
//   } catch (error) {
//     console.error('Error adding book to library:', error); // Debug log
//     next(error);
//   }
// };

// module.exports = {
//   getUserBooks,
//   addBookToLibrary
// };


const User = require('../models/User');

// Get user's purchased books
const getUserBooks = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user.purchasedBooks || []);
  } catch (error) {
    next(error);
  }
};

// Add book to user's library (for testing and direct purchases)
const addBookToLibrary = async (req, res, next) => {
  try {
    const { email } = req.params;
    const { bookId, paymentMethod = 'test' } = req.body;

    console.log('Adding book to library:', { email, bookId, paymentMethod });

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if book already exists in library
    const alreadyOwned = user.purchasedBooks.some(book => book.bookId === bookId);
    if (alreadyOwned) {
      return res.status(400).json({ error: 'Book already in library' });
    }

    // Add book to user's library
    user.purchasedBooks.push({
      bookId,
      purchaseDate: new Date(),
      paymentMethod
    });

    await user.save();

    console.log('Book added successfully to user library');

    res.json({ 
      success: true, 
      message: 'Book added to library',
      purchasedBooks: user.purchasedBooks 
    });
  } catch (error) {
    console.error('Error adding book to library:', error);
    next(error);
  }
};

// Make sure both functions are exported
module.exports = {
  getUserBooks,
  addBookToLibrary
};