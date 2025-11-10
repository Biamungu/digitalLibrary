import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../UserContext';

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const query = new URLSearchParams(location.search);
  const bookId = query.get('bookId');
  const sessionId = query.get('session_id');

  useEffect(() => {
    const confirmPayment = async () => {
      if (!user || !bookId) return;

      try {
        await fetch('http://localhost:5000/api/confirm-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: user.email,
            bookId,
            paymentMethod: sessionId ? 'stripe' : 'paypal',
            sessionId
          }),
        });
      } catch (error) {
        console.error('Failed to confirm payment:', error);
      }
    };

    confirmPayment();
  }, [user, bookId, sessionId]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">Thank you for your purchase. The book has been added to your library.</p>
        <div className="space-y-3">
          <button
            onClick={() => navigate('/my-library')}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md transition-colors"
          >
            View My Library
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-md transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;