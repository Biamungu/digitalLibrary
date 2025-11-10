
import React, { useEffect, useState } from 'react';
import { useUser } from '../UserContext';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const { user } = useUser();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/books');
      if (!res.ok) throw new Error('Failed to fetch books');
      const data = await res.json();
      setBooks(data);
    } catch (error) {
      console.error('Failed to fetch books:', error);
      // Fallback demo books
      setBooks([
        { _id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 12.99, description: 'A classic novel of the Jazz Age exploring themes of idealism, resistance to change, and excess.' },
        { _id: '2', title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 14.99, description: 'A gripping tale of racial injustice and childhood innocence in the American South.' },
        { _id: '3', title: '1984', author: 'George Orwell', price: 11.99, description: 'Dystopian social science fiction novel about totalitarian control and surveillance.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNow = (book) => {
    if (!user) {
      alert('Please login to purchase books');
      return;
    }
    setSelectedBook(book);
    setShowPaymentOptions(true);
  };

  const handlePayment = async (method) => {
    if (!selectedBook || !user) return;

    const successUrl = `${window.location.origin}/success`;
    const cancelUrl = `${window.location.origin}/books`;

    try {
      console.log(`Initiating ${method} payment for:`, selectedBook.title);

      const res = await fetch(`http://localhost:5000/api/pay/${method}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: selectedBook.price,
          bookId: selectedBook._id,
          email: user.email,
          successUrl,
          cancelUrl
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Payment failed: ${res.status} - ${errorText}`);
      }

      const data = await res.json();
      console.log('Payment response:', data);

      if (data.url) {
        // Redirect to Stripe or PayPal payment page
        window.location.href = data.url;
      } else {
        throw new Error('No payment URL received');
      }
    } catch (error) {
      console.error('Payment failed:', error);
      alert(`Payment failed: ${error.message}`);
    } finally {
      setShowPaymentOptions(false);
      setSelectedBook(null);
    }
  };

  const closePaymentModal = () => {
    setShowPaymentOptions(false);
    setSelectedBook(null);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
        <p className="text-gray-600 mt-4">Loading books...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Digital Book Store</h1>

      {!user && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-yellow-800">
            Please <span className="font-semibold">login or register</span> to purchase books.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {books.map((book) => (
          <div key={book._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{book.title}</h2>
              <p className="text-gray-600 mb-1">by {book.author}</p>
              <p className="text-gray-700 mb-4 text-sm">{book.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-indigo-600">${book.price}</span>
                <button
                  onClick={() => handleBuyNow(book)}
                  disabled={!user}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md font-medium"
                >
                  {user ? 'Buy Now' : 'Login to Buy'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Payment Modal */}
      {showPaymentOptions && selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Choose Payment Method</h3>
              <button onClick={closePaymentModal} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-lg">{selectedBook.title}</h4>
              <p className="text-gray-600">by {selectedBook.author}</p>
              <p className="text-xl font-bold text-indigo-600 mt-2">${selectedBook.price}</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => handlePayment('stripe')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-medium"
              >
                Pay with Stripe
              </button>
              <button
                onClick={() => handlePayment('paypal')}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-md font-medium"
              >
                Pay with PayPal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookList;
