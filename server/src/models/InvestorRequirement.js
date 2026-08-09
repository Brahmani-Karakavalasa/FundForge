const mongoose = require('mongoose');

const investorRequirementSchema = new mongoose.Schema({
  investorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InvestorProfile',
    required: true
  },
  investorName: { type: String, required: true },
  organization: { type: String, required: true },
  title: {
    type: String,
    required: [true, 'Requirement title is required']
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  industry: {
    type: String,
    required: [true, 'Industry is required']
  },
  budget: {
    min: { type: Number, required: true },
    max: { type: Number, required: true },
    currency: { type: String, default: 'USD' }
  },
  preferredStage: [{
    type: String
  }],
  requiredTechnologies: [{
    type: String
  }],
  preferredRegion: {
    type: String,
    default: 'Global'
  },
  deadline: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['Draft', 'Published', 'Closed'],
    default: 'Published'
  }
}, {
  timestamps: true
});

module.exports = mongoose.models.InvestorRequirement || mongoose.model('InvestorRequirement', investorRequirementSchema);
