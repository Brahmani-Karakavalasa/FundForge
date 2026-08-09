const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['founder', 'investor', 'admin'],
    default: 'founder'
  },
  profilePicture: {
    type: String,
    default: ''
  },
  phone: {
    type: String,
    default: ''
  },
  location: {
    type: String,
    default: ''
  },
  verificationStatus: {
    type: String,
    enum: ['unverified', 'pending', 'verified', 'rejected'],
    default: 'unverified'
  },
  verificationReason: {
    type: String,
    default: ''
  },
  isEmailVerified: {
    type: Boolean,
    default: true
  },
  onboardingCompleted: {
    type: Boolean,
    default: false
  },
  
  // Investor Verification Fields (§3)
  companyName: { type: String, default: '' },
  investmentFirm: { type: String, default: '' },
  officialEmail: { type: String, default: '' },
  website: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  panGst: { type: String, default: '' },
  investmentRangeMin: { type: Number, default: 0 },
  investmentRangeMax: { type: Number, default: 0 },
  preferredIndustries: [{ type: String }],
  preferredStages: [{ type: String }],
  yearsExperience: { type: Number, default: 0 }
}, {
  timestamps: true
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
