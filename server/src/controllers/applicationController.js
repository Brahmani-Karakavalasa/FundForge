const Application = require('../models/Application');
const { getIsConnected, getMockDb } = require('../config/db');

// @desc Get all applications
// @route GET /api/v1/applications
// @access Private
exports.getApplications = async (req, res, next) => {
  try {
    const role = req.user.role;
    const userId = req.user._id || req.user.id;

    if (getIsConnected()) {
      let query = {};
      if (role === 'founder') query.founderId = userId;
      const applications = await Application.find(query).sort({ createdAt: -1 });
      return res.json({ success: true, count: applications.length, applications });
    } else {
      const mockDb = getMockDb();
      let applications = mockDb.applications;
      if (role === 'founder') {
        applications = applications.filter(a => a.founderId === userId || a.founderId === 'user_founder_ananya');
      }
      return res.json({ success: true, count: applications.length, applications });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get single application details
// @route GET /api/v1/applications/:id
// @access Private
exports.getApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getIsConnected()) {
      const application = await Application.findById(id);
      if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
      return res.json({ success: true, application });
    } else {
      const mockDb = getMockDb();
      const application = mockDb.applications.find(a => a._id === id || a.id === id);
      if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
      return res.json({ success: true, application });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Update application status
// @route PUT /api/v1/applications/:id
// @access Private (Investor)
exports.updateApplicationStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, rejectionReason, forgeAiAdvice } = req.body;

    if (getIsConnected()) {
      const updateData = { status };
      if (status === 'Rejected') {
        updateData.rejectionFeedback = {
          reason: rejectionReason || 'Market size is smaller than our portfolio baseline requirements.',
          forgeAiAdvice: forgeAiAdvice || 'Refine your TAM projection analysis by including tertiary market demographics.'
        };
      }
      const application = await Application.findByIdAndUpdate(id, updateData, { new: true });
      return res.json({ success: true, application });
    } else {
      const mockDb = getMockDb();
      const idx = mockDb.applications.findIndex(a => a._id === id || a.id === id);
      if (idx !== -1) {
        mockDb.applications[idx].status = status;
        if (status === 'Rejected') {
          mockDb.applications[idx].rejectionFeedback = {
            reason: rejectionReason || 'Market size is smaller than our portfolio baseline requirements.',
            forgeAiAdvice: forgeAiAdvice || 'Refine your TAM projection analysis by including tertiary market demographics.'
          };
        }
        return res.json({ success: true, application: mockDb.applications[idx] });
      }
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
  } catch (error) {
    next(error);
  }
};
