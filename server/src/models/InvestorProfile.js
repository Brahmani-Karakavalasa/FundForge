const mongoose = require('mongoose');

const investorProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  organization: {
    type: String,
    required: true
  },
  investorType: {
    type: String,
    enum: ['Angel', 'VC', 'Incubator', 'Government'],
    default: 'Angel'
  },
  investmentRange: {
    min: { type: Number, default: 25000 },
    max: { type: Number, default: 500000 },
    currency: { type: String, default: 'USD' }
  },
  preferredIndustries: [{ type: String }],
  preferredStages: [{ type: String }],
  yearsExperience: { type: Number, default: 5 },
  numberOfInvestments: { type: Number, default: 12 },
  website: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  companyDescription: { type: String, default: '' },
  investmentPhilosophy: { type: String, default: '' },
  verificationBadge: { type: Boolean, default: true }
}, {
  timestamps: true
});

module.exports = mongoose.models.InvestorProfile || mongoose.model('InvestorProfile', investorProfileSchema);
