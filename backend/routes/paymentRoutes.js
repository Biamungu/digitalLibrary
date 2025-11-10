// backend/routes/paymentRoutes.js
const express = require('express');
const { stripePayment, paypalPayment, confirmPayment, testPayment } = require('../controllers/paymentController');

const router = express.Router();

router.post('/stripe', stripePayment);
router.post('/paypal', paypalPayment);
router.post('/confirm', confirmPayment);
router.post('/test', testPayment);

module.exports = router;
