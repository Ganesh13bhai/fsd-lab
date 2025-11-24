const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { registerSchema, loginSchema } = require('../validators/auth');

// ============================
// REGISTER CONTROLLER (SET 5 + SET 7)
// ============================
exports.register = async (req, res) => {
  try {
    // Validate request data using Zod schema
    const data = registerSchema.parse(req.body);
    const { name, email, password } = data;

    // Check for existing user
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user to DB
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    return res.status(201).json({
      msg: "User saved to DB",
      userId: user._id
    });

  } catch (err) {
    if (err.errors && err.errors.length > 0) {
      return res.status(400).json({ msg: err.errors[0].message });
    }
    return res.status(400).json({ msg: "Invalid data" });
  }
};

// ============================
// LOGIN CONTROLLER (SET 6 + SET 7 + SET 10)
// ============================
exports.login = async (req, res) => {
  try {
    // Validate login data
    const data = loginSchema.parse(req.body);
    const { email, password } = data;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // ============================
    // SET 10: Generate JWT token
    // ============================
    const token = jwt.sign(
      { id: user._id, email: user.email },         // payload
      process.env.JWT_SECRET,                      // secret key
      { expiresIn: process.env.JWT_EXPIRES_IN }    // expiration
    );

    // Login success response with token
    return res.json({
      msg: "Login successful",
      token,
      userId: user._id
    });

  } catch (err) {
    if (err.errors && err.errors.length > 0) {
      return res.status(400).json({ msg: err.errors[0].message });
    }
    return res.status(400).json({ msg: "Invalid data" });
  }
};
