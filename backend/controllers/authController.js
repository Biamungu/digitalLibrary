const User = require('../models/User');

// Register new user
const register = async (req, res, next) => {
  try {
    const { email, name, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    // Create new user
    const user = new User({ 
      email, 
      name, 
      password, // In production, use bcrypt to hash passwords
      purchasedBooks: [] 
    });
    
    await user.save();

    // Return user without password (using the toJSON virtual)
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

// Login user
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    // Check password (in production, use bcrypt.compare)
    if (user.password !== password) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    // Return user without password
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// Demo auth (for quick testing)
const demoAuth = async (req, res, next) => {
  try {
    const { email, name } = req.body;
    let user = await User.findOne({ email });
    
    if (!user) {
      // Create user without password for demo
      user = new User({ email, name, password: 'demo', purchasedBooks: [] });
      await user.save();
    }
    
    res.json(user);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  demoAuth
};