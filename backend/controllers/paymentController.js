// backend/controllers/paymentController.js
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_your_stripe_key');
const paypal = require('@paypal/checkout-server-sdk');
const paypalClient = require('../config/paypal');
const User = require('../models/User');

// Stripe payment
const stripePayment = async (req, res) => {
  try {
    const { amount, bookId, email, successUrl, cancelUrl } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'usd',
          product_data: { name: `Book Purchase`, description: `Book ID: ${bookId}` },
          unit_amount: Math.round(amount * 100),
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}&bookId=${bookId}&email=${encodeURIComponent(email)}`,
      cancel_url: cancelUrl,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).json({ error: error.message });
  }
};

// PayPal payment
const paypalPayment = async (req, res) => {
  try {
    const { amount, bookId, email, successUrl, cancelUrl } = req.body;

    // Create PayPal order using the SDK
    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [{
        amount: { currency_code: 'USD', value: amount.toString() },
        description: `Book Purchase - ${bookId}`,
      }],
      application_context: {
        return_url: `${successUrl}?bookId=${bookId}&email=${encodeURIComponent(email)}`,
        cancel_url: cancelUrl,
      },
    });

    const response = await paypalClient.execute(request);

    // Find approval URL
    const approvalLink = response.result.links.find(link => link.rel === 'approve');
    if (!approvalLink) throw new Error('No approval link found in PayPal response');

    res.json({ url: approvalLink.href });
  } catch (error) {
    console.error('PayPal error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Confirm payment and add book to library
const confirmPayment = async (req, res) => {
  try {
    const { email, bookId, paymentMethod, sessionId } = req.body;

    // Verify Stripe payment if sessionId provided
    if (sessionId) {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status !== 'paid') {
        return res.status(400).json({ error: 'Payment not completed' });
      }
    }

    // Add book to user's collection
    const user = await User.findOneAndUpdate(
      { email },
      { $push: { purchasedBooks: { bookId, purchaseDate: new Date(), paymentMethod: paymentMethod || (sessionId ? 'stripe' : 'paypal') } } },
      { new: true }
    );

    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({ success: true, message: 'Book added to your library' });
  } catch (error) {
    console.error('Payment confirmation error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Test payment endpoint (optional for development)
const testPayment = async (req, res) => {
  try {
    const { email, bookId } = req.body;

    const user = await User.findOneAndUpdate(
      { email },
      { $push: { purchasedBooks: { bookId, purchaseDate: new Date(), paymentMethod: 'test' } } },
      { new: true }
    );

    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({ success: true, message: 'Book added to your library (test mode)' });
  } catch (error) {
    console.error('Test payment error:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = { stripePayment, paypalPayment, confirmPayment, testPayment };
