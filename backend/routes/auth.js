const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Login user
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'User not found' });
    if (user.password !== password) return res.status(400).json({ msg: 'Invalid password' });
    res.json({ msg: 'Login successful', user: { email: user.email, roll: user.roll } });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Register user
router.post('/register', async (req, res) => {
  const { email, roll, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    user = new User({ email, roll, password });
    await user.save();
    res.json({ msg: 'User registered successfully' });
  } catch (err) {
    console.error("Register error:", err.message); // <-- log error
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
