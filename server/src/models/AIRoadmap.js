const mongoose = require('mongoose');

const aiRoadmapSchema = new mongoose.Schema({
  startupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StartupProfile',
    required: true
  },
  evaluationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AIReport'
  },
  currentReadinessScore: { type: Number, required: true },
  targetReadinessScore: { type: Number, default: 92 },
  tasks: [{
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    timeframe: { type: String, enum: ['Weekly', 'Monthly'], default: 'Weekly' },
    weekOrMonthLabel: { type: String, default: 'Week 1' },
    priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'High' },
    estimatedUplift: { type: Number, default: 5 },
    category: { type: String, default: 'General' },
    completed: { type: Boolean, default: false }
  }],
  milestones: [{
    title: String,
    targetDate: String,
    status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.models.AIRoadmap || mongoose.model('AIRoadmap', aiRoadmapSchema);
