const mongoose = require('mongoose');

const aiReportSchema = new mongoose.Schema({
  startupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StartupProfile',
    required: true
  },
  overallFundingReadiness: {
    type: Number,
    required: true
  },
  dimensionScores: {
    innovation: { type: Number, required: true },
    marketValidation: { type: Number, required: true },
    revenueModel: { type: Number, required: true },
    businessModel: { type: Number, required: true },
    scalability: { type: Number, required: true },
    team: { type: Number, required: true },
    technology: { type: Number, required: true },
    competitiveAdvantage: { type: Number, required: true },
    documentationQuality: { type: Number, required: true },
    investorReadiness: { type: Number, required: true }
  },
  summary: {
    type: String,
    required: true
  },
  strengths: [{
    title: String,
    reason: String,
    evidence: String,
    confidence: Number
  }],
  weaknesses: [{
    title: String,
    reason: String,
    evidence: String,
    improvementAdvice: String,
    confidence: Number
  }],
  improvementSuggestions: [{
    title: String,
    category: String,
    expectedImpact: String,
    confidence: Number
  }],
  recommendedNextSteps: [{
    step: String,
    timeframe: String
  }]
}, {
  timestamps: true
});

module.exports = mongoose.models.AIReport || mongoose.model('AIReport', aiReportSchema);
