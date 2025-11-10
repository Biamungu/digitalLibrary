import React, { useEffect, useState } from 'react';
import { useUser } from '../UserContext';
import { useNavigate } from 'react-router-dom';

const MyLibrary = () => {
  const [purchasedBooks, setPurchasedBooks] = useState([]);
  const [allBooks, setAllBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchPurchasedBooks();
      fetchAllBooks();
    }
  }, [user]);

  const fetchPurchasedBooks = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/user/${user.email}/books`);
      if (!res.ok) {
        throw new Error('Failed to fetch purchased books');
      }
      const data = await res.json();
      setPurchasedBooks(data);
    } catch (error) {
      console.error('Failed to fetch purchased books:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllBooks = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/books');
      if (!res.ok) {
        throw new Error('Failed to fetch books');
      }
      const data = await res.json();
      setAllBooks(data);
    } catch (error) {
      console.error('Failed to fetch books:', error);
    }
  };

  const handlePayment = async (book, method) => {
    if (!user) {
      alert('Please login to purchase books');
      return;
    }

    const successUrl = `${window.location.origin}/success`;
    const cancelUrl = `${window.location.origin}/my-library`;

    try {
      const res = await fetch(`http://localhost:5000/api/pay/${method}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: book.price,
          bookId: book._id,
          email: user.email,
          successUrl,
          cancelUrl
        }),
      });
      
      if (!res.ok) {
        throw new Error('Payment initiation failed');
      }
      
      const data = await res.json();
      window.location.href = data.url;
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  // Get book details for purchased books
  const getBookDetails = (bookId) => {
    return allBooks.find(book => book._id === bookId) || {
      _id: bookId,
      title: `Book ${bookId}`,
      author: 'Unknown Author',
      description: 'Book details not available',
      price: 0,
      category: 'Unknown'
    };
  };

  // Check if user already owns a book
  const userOwnsBook = (bookId) => {
    return purchasedBooks.some(purchase => purchase.bookId === bookId);
  };

  // Get books user doesn't own yet
  const getRecommendedBooks = () => {
    return allBooks.filter(book => !userOwnsBook(book._id)).slice(0, 3);
  };

  const handleReadBook = (bookId) => {
    // In a real app, this would open the book reader
    alert(`Opening book reader for book: ${bookId}\n\nIn a real application, this would open the digital book reader with your purchased content.`);
  };

  const handleDownloadBook = (bookId) => {
    // In a real app, this would download the book
    alert(`Initiating download for book: ${bookId}\n\nIn a real application, this would download the book in your preferred format (PDF, EPUB, etc.).`);
  };

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto py-8 px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Please login to view your library</h2>
        <button
          onClick={() => navigate('/login')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md transition-colors duration-200"
        >
          Login
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center min-h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  const recommendedBooks = getRecommendedBooks();

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Library</h1>
        <p className="text-gray-600">Welcome back, {user.name}! Here are your purchased books.</p>
      </div>
      
      {purchasedBooks.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your library is empty</h2>
            <p className="text-gray-600 mb-6">Start building your digital library by purchasing your first book.</p>
            <button
              onClick={() => navigate('/books')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md transition-colors duration-200"
            >
              Browse Books
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Purchased Books Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Your Books ({purchasedBooks.length})</h2>
              <button
                onClick={() => navigate('/books')}
                className="text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Browse More Books →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {purchasedBooks.map((purchase, index) => {
                const book = getBookDetails(purchase.bookId);
                return (
                  <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{book.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">by {book.author}</p>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Owned
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                          {book.category}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{book.description}</p>
                      
                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
                          <span>Purchased: {new Date(purchase.purchaseDate).toLocaleDateString()}</span>
                          <span className="capitalize bg-gray-100 px-2 py-1 rounded text-xs">
                            {purchase.paymentMethod}
                          </span>
                        </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => handleReadBook(book._id)}
                            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md transition-colors duration-200 text-sm font-medium flex items-center justify-center"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            Read Now
                          </button>
                          <button 
                            onClick={() => handleDownloadBook(book._id)}
                            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-md transition-colors duration-200 text-sm font-medium flex items-center justify-center"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommended Books Section */}
          {recommendedBooks.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended for You</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendedBooks.map((book) => (
                  <div key={book._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{book.title}</h3>
                      <p className="text-sm text-gray-600 mb-1">by {book.author}</p>
                      <div className="mb-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                          {book.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{book.description}</p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-lg font-bold text-indigo-600">${book.price}</span>
                      </div>
                      
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handlePayment(book, 'stripe')}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-md text-sm font-medium transition-colors duration-200 flex items-center justify-center"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                          Stripe
                        </button>
                        <button
                          onClick={() => handlePayment(book, 'paypal')}
                          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-3 rounded-md text-sm font-medium transition-colors duration-200 flex items-center justify-center"
                        >
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7.5 14.25c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5zm9 0c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                          </svg>
                          PayPal
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Quick Stats */}
      {purchasedBooks.length > 0 && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-2xl font-bold text-indigo-600 mb-2">{purchasedBooks.length}</div>
            <div className="text-gray-600">Books Owned</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-2xl font-bold text-indigo-600 mb-2">
              {new Set(purchasedBooks.map(p => p.paymentMethod)).size}
            </div>
            <div className="text-gray-600">Payment Methods</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-2xl font-bold text-indigo-600 mb-2">
              {purchasedBooks.filter(p => new Date(p.purchaseDate).getMonth() === new Date().getMonth()).length}
            </div>
            <div className="text-gray-600">This Month</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyLibrary;