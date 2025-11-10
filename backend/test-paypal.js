import dotenv from 'dotenv';
dotenv.config();
import fetch from 'node-fetch';

async function testPayPal() {
  const auth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_SECRET}`).toString('base64');
  try {
    const res = await fetch('https://api-m.sandbox.paypal.com/v1/oauth2/token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials',
      timeout: 30000
    });
    const data = await res.json();
    console.log('PayPal test token:', data);
  } catch (err) {
    console.error('PayPal test error:', err);
  }
}

testPayPal();
