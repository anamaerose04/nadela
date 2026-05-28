/**
 * Contact Routes
 * POST /contact - Handle contact form submissions
 * 
 * Note: In this implementation, routes are defined directly in server.js
 * This file is kept for reference and potential future use with Router
 */

const express = require('express');
const router = express.Router();

// POST /contact - Handle contact form submission
router.post('/', (req, res) => {
    // Extract form data from request body
    const { name, email, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required!'
        });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid email format!'
        });
    }
    
    // Log form data (simulate sending message)
    console.log('========================================');
    console.log('NEW CONTACT FORM SUBMISSION');
    console.log('========================================');
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Message: ${message}`);
    console.log(`Timestamp: ${new Date().toISOString()}`);
    console.log('========================================');
    
    // Send success response
    res.status(200).json({
        success: true,
        message: 'Thank you for your message! I will get back to you soon.'
    });
});

module.exports = router;
