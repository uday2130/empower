const express = require('express');
const router = express.Router();
const { loginUser, registerUser, getUserProfile } = require('../controllers/authController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);

// Get user badges
router.get('/badges', protect, async (req, res) => {
    try {
        const user = await require('../models/User.js').findById(req.user._id).select('badges');
        res.json({ badges: user.badges || [] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
