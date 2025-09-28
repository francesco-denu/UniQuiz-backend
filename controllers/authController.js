const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'jwt_secret';

class AuthController {

  static async registerUser(req, res) {
    try {
      const { name, surname, username, email, password } = req.body;

      if (!name || !surname || !username || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
      }

      const userByEmail = await User.getByEmail(email);
      if (userByEmail) {
        return res.status(401).json({ error: 'Mail already registered' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const newUser = await User.create({
        name,
        surname,
        username,
        email,
        password: hashedPassword,
        role: 0, // Default role for new users
      });

      return res.status(201).json({
        message: 'User registered successfully',
        user: {
          id: newUser.id,
          name: newUser.name,
          surname: newUser.surname,
          username: newUser.username,
          email: newUser.email,
          role: newUser.role,
        },
      });
    } catch (error) {
      console.error('Error registering user:', error.message);
      return res.status(400).json({ error: error.message });
    }
  }

  static async loginUser(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const user = await User.getByEmail(email);
      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: '12h' }
      );

      return res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          name: user.name,
          username: user.username,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error('Error logging in:', error.message);
      return res.status(500).json({ error: 'Server error' });
    }
  }
}

module.exports = AuthController;
