/**
 * Express router for /api/webhooks Razorpay webhook receiver.
 */
const express = require('express');
const router = express.Router();
const { handleRazorpayWebhook } = require('../controllers/paymentController');

router.post('/razorpay', handleRazorpayWebhook);

module.exports = router;
