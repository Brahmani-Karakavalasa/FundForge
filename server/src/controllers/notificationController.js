const Notification = require('../models/Notification');
const { getIsConnected, getMockDb } = require('../config/db');

// @desc Get all notifications for current user
// @route GET /api/v1/notifications
// @access Private
exports.getNotifications = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    if (getIsConnected()) {
      const notifications = await Notification.find({ userId }).sort({ createdAt: -1 });
      return res.json({ success: true, count: notifications.length, notifications });
    } else {
      const mockDb = getMockDb();
      const notifications = mockDb.notifications.filter(n => n.userId === userId || n.userId === 'user_founder_ananya');
      return res.json({ success: true, count: notifications.length, notifications });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Mark all notifications as read
// @route PUT /api/v1/notifications
// @access Private
exports.markAsRead = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    if (getIsConnected()) {
      await Notification.updateMany({ userId }, { read: true });
      return res.json({ success: true });
    } else {
      const mockDb = getMockDb();
      mockDb.notifications.forEach(n => {
        if (n.userId === userId || n.userId === 'user_founder_ananya') {
          n.read = true;
        }
      });
      return res.json({ success: true });
    }
  } catch (error) {
    next(error);
  }
};
