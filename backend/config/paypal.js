// backend/config/paypal.js
const paypal = require('@paypal/checkout-server-sdk');

// Sandbox or Live environment
let environment;
if (process.env.NODE_ENV === 'production') {
  environment = new paypal.core.LiveEnvironment(
    process.env.PAYPAL_CLIENT_ID,
    process.env.PAYPAL_SECRET
  );
} else {
  environment = new paypal.core.SandboxEnvironment(
    process.env.PAYPAL_CLIENT_ID || 'YOUR_SANDBOX_CLIENT_ID',
    process.env.PAYPAL_SECRET || 'YOUR_SANDBOX_SECRET'
  );
}

const client = new paypal.core.PayPalHttpClient(environment);

module.exports = client;
