const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  founderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StartupProfile',
    required: true
  },
  investorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InvestorProfile',
    required: true
  },
  requirementId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InvestorRequirement',
    required: true
  },
  status: {
    type: String,
    enum: ['Submitted', 'AI Screening', 'Investor Review', 'Shortlisted', 'Meeting Requested', 'Approved', 'Rejected'],
    default: 'Submitted'
  },
  aiCompatibilityScore: {
    type: Number,
    default: 88
  },
  matchReasoning: {
    reason: String,
    matchingFactors: [String],
    potentialConcerns: [String]
  },
  notes: {
    type: String,
    default: ''
  },
  meetingDate: {
    type: Date
  },
  rejectionFeedback: {
    reason: String,
    forgeAiAdvice: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.models.Application || mongoose.model('Application', applicationSchema);
