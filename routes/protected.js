const express = require('express');
const { authenticate, authorizeRoles } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin-only example
router.get('/admin/dashboard', authenticate, authorizeRoles(['admin']), (req, res) => {
  res.json({ message: 'Welcome to admin dashboard' });
});

router.get('/user-area', authenticate, authorizeRoles(['user', 'admin']), (req, res) => {
  res.json({ message: `Hello ${req.user.email}, this is user area` });
});

module.exports = router;
