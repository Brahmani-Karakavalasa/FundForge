const mongoose = require('mongoose');

const startupProfileSchema = new mongoose.Schema({
  founderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Startup name is required'],
    trim: true
  },
  logo: {
    type: String,
    default: ''
  },
  tagline: {
    type: String,
    required: [true, 'Tagline is required'],
    trim: true
  },
  problemStatement: {
    type: String,
    required: [true, 'Problem statement is required']
  },
  solution: {
    type: String,
    required: [true, 'Solution description is required']
  },
  industry: {
    type: String,
    required: [true, 'Industry sector is required']
  },
  techStack: [{
    type: String
  }],
  stage: {
    type: String,
    enum: ['Idea', 'Prototype', 'MVP', 'Revenue', 'Growth'],
    default: 'MVP'
  },
  fundingRequired: {
    type: Number,
    required: [true, 'Funding required amount is required']
  },
  currency: {
    type: String,
    default: 'USD'
  },
  revenueModel: {
    type: String,
    default: ''
  },
  businessModel: {
    type: String,
    default: ''
  },
  targetMarket: {
    type: String,
    default: ''
  },
  marketSize: {
    type: String,
    default: ''
  },
  competitorOverview: {
    type: String,
    default: ''
  },
  achievements: [{
    type: String
  }],
  teamMembers: [{
    name: String,
    role: String,
    linkedin: String
  }],
  website: {
    type: String,
    default: ''
  },
  github: {
    type: String,
    default: ''
  },
  linkedin: {
    type: String,
    default: ''
  },
  proposalUrl: {
    type: String,
    default: ''
  },
  pitchDeckUrl: {
    type: String,
    default: ''
  },
  privacy: {
    type: String,
    enum: ['Public', 'Verified Investors Only', 'Private'],
    default: 'Public'
  },
  status: {
    type: String,
    default: 'Looking for Funding'
  },
  fundingReadiness: {
    type: Number,
    default: 75
  },
  scoreExplanation: {
    type: String,
    default: ''
  },
  latestReportId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AIReport'
  },
  activeRoadmapId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AIRoadmap'
  },
  isDraft: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.models.StartupProfile || mongoose.model('StartupProfile', startupProfileSchema);
