const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { getIsConnected, getMockDb } = require('../config/db');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'forgefund_ai_super_secret_jwt_key_2026_production_ready', {
    expiresIn: '30d'
  });
};

// @desc    Register a new user
// @route   POST /api/v1/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email and password' });
    }

    const assignedRole = ['founder', 'investor', 'admin'].includes(role) ? role : 'founder';

    if (getIsConnected()) {
      const userExists = await User.findOne({ email: email.toLowerCase() });
      if (userExists) {
        return res.status(400).json({ success: false, message: 'User already exists with this email' });
      }

      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        role: assignedRole,
        verificationStatus: assignedRole === 'investor' ? 'pending' : 'unverified'
      });

      const token = generateToken(user._id);

      return res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          verificationStatus: user.verificationStatus,
          onboardingCompleted: user.onboardingCompleted
        }
      });
    } else {
      const mockDb = getMockDb();
      const existing = mockDb.users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        return res.status(400).json({ success: false, message: 'User already exists with this email' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUser = {
        _id: 'user_' + Date.now(),
        id: 'user_' + Date.now(),
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: assignedRole,
        verificationStatus: assignedRole === 'investor' ? 'pending' : 'unverified',
        onboardingCompleted: false,
        createdAt: new Date().toISOString()
      };

      mockDb.users.push(newUser);
      const token = generateToken(newUser._id);

      return res.status(201).json({
        success: true,
        token,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          verificationStatus: newUser.verificationStatus,
          onboardingCompleted: newUser.onboardingCompleted
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/v1/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    if (getIsConnected()) {
      const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
      if (!user || !(await user.matchPassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }

      const token = generateToken(user._id);

      return res.json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          verificationStatus: user.verificationStatus,
          onboardingCompleted: user.onboardingCompleted
        }
      });
    } else {
      const mockDb = getMockDb();
      const user = mockDb.users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }

      const token = generateToken(user._id || user.id);

      return res.json({
        success: true,
        token,
        user: {
          id: user._id || user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          verificationStatus: user.verificationStatus,
          onboardingCompleted: user.onboardingCompleted
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged in user
// @route   GET /api/v1/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = req.user;
    res.json({
      success: true,
      user: {
        id: user._id || user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePicture: user.profilePicture || '',
        phone: user.phone || '',
        location: user.location || '',
        verificationStatus: user.verificationStatus || 'unverified',
        onboardingCompleted: user.onboardingCompleted || false
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user onboarding state
// @route   PUT /api/v1/auth/onboarding
// @access  Private
exports.updateOnboarding = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const updateFields = { ...req.body };
    
    // Set onboarding completed
    if (updateFields.onboardingCompleted === undefined) {
      updateFields.onboardingCompleted = true;
    }
    
    // Auto-set verification status for investors
    if (updateFields.role === 'investor' && !updateFields.verificationStatus) {
      updateFields.verificationStatus = 'pending';
    }

    if (getIsConnected()) {
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        updateFields,
        { new: true }
      );
      return res.json({ success: true, user: updatedUser });
    } else {
      const mockDb = getMockDb();
      const user = mockDb.users.find(u => (u._id === userId || u.id === userId));
      if (user) {
        Object.keys(updateFields).forEach(key => {
          user[key] = updateFields[key];
        });
      }
      return res.json({ success: true, user });
    }
  } catch (error) {
    next(error);
  }
};
