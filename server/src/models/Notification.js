const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: {
    type: String,
    enum: ['application', 'evaluation', 'roadmap', 'match', 'system', 'verification', 'meeting'],
    default: 'system'
  },
  link: { type: String, default: '' },
  read: { type: Boolean, default: false }
}, {
  timestamps: true
});

module.exports = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
