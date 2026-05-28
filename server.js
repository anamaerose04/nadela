/**
 * Freelancer Portfolio Website - Server
 * Node.js + Express Backend
 * 
 * Features:
 * - Serve static files from /public
 * - POST route /contact for form submission
 * - Body parsing with express.json()
 */

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// MIDDLEWARE CONFIGURATION
// ============================================

// Body parser - parse JSON bodies
app.use(express.json());

// Body parser - parse URL-encoded bodies (for form submissions)
app.use(express.urlencoded({ extended: true }));

// Serve static files from /public directory
app.use(express.static(path.join(__dirname, 'public')));

// ============================================
// ROUTES
// ============================================

// GET / - Serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST /contact - Handle contact form submission
app.post('/contact', (req, res) => {
    // Extract form data from request body
    const { name, email, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required!'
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

// ============================================
// SERVER STARTUP
// ============================================

app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`Freelancer Portfolio Server`);
    console.log(`========================================`);
    console.log(`Server running at: http://localhost:${PORT}`);
    console.log(`Press Ctrl+C to stop`);
    console.log(`========================================`);
});
