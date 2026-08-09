const StartupProfile = require('../models/StartupProfile');
const { getIsConnected, getMockDb } = require('../config/db');
const { calculateScoreAndExplanation } = require('../utils/scoring');

// @desc Create or Update Startup Profile
// @route POST /api/v1/startups
// @access Private (Founder)
exports.createOrUpdateStartup = async (req, res, next) => {
  try {
    const founderId = req.user._id || req.user.id;
    const startupData = { ...req.body, founderId };

    // Calculate dynamic readiness score
    const scoreResult = calculateScoreAndExplanation(startupData);
    startupData.fundingReadiness = scoreResult.score;
    startupData.scoreExplanation = scoreResult.explanation;

    if (getIsConnected()) {
      let startup;
      if (req.body.id || req.body._id) {
        startup = await StartupProfile.findByIdAndUpdate(req.body.id || req.body._id, startupData, { new: true, runValidators: true });
      } else {
        startup = await StartupProfile.create(startupData);
      }
      return res.status(201).json({ success: true, startup });
    } else {
      const mockDb = getMockDb();
      let startup;
      const targetId = req.body.id || req.body._id;
      if (targetId) {
        const idx = mockDb.startupProfiles.findIndex(s => s._id === targetId || s.id === targetId);
        if (idx !== -1) {
          mockDb.startupProfiles[idx] = { ...mockDb.startupProfiles[idx], ...startupData, updatedAt: new Date().toISOString() };
          startup = mockDb.startupProfiles[idx];
        }
      }
      if (!startup) {
        startup = {
          _id: 'startup_' + Date.now(),
          id: 'startup_' + Date.now(),
          ...startupData,
          createdAt: new Date().toISOString()
        };
        mockDb.startupProfiles.push(startup);
      }
      return res.status(201).json({ success: true, startup });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get all Startups (Marketplace & Discovery)
// @route GET /api/v1/startups
// @access Public
exports.getStartups = async (req, res, next) => {
  try {
    const { industry, stage, search } = req.query;

    if (getIsConnected()) {
      let query = { privacy: { $ne: 'Private' } };
      if (industry) query.industry = industry;
      if (stage) query.stage = stage;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { tagline: { $regex: search, $options: 'i' } },
          { problemStatement: { $regex: search, $options: 'i' } }
        ];
      }
      const startups = await StartupProfile.find(query).sort({ createdAt: -1 });
      return res.json({ success: true, count: startups.length, startups });
    } else {
      const mockDb = getMockDb();
      let startups = mockDb.startupProfiles.filter(s => s.privacy !== 'Private');
      if (industry) startups = startups.filter(s => s.industry.toLowerCase() === industry.toLowerCase());
      if (stage) startups = startups.filter(s => s.stage.toLowerCase() === stage.toLowerCase());
      if (search) {
        const q = search.toLowerCase();
        startups = startups.filter(s =>
          s.name.toLowerCase().includes(q) ||
          s.tagline.toLowerCase().includes(q) ||
          s.problemStatement.toLowerCase().includes(q)
        );
      }
      return res.json({ success: true, count: startups.length, startups });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get Single Startup Details
// @route GET /api/v1/startups/:id
// @access Public
exports.getStartupById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getIsConnected()) {
      const startup = await StartupProfile.findById(id);
      if (!startup) return res.status(404).json({ success: false, message: 'Startup not found' });
      return res.json({ success: true, startup });
    } else {
      const mockDb = getMockDb();
      const startup = mockDb.startupProfiles.find(s => s._id === id || s.id === id);
      if (!startup) return res.status(404).json({ success: false, message: 'Startup not found' });
      return res.json({ success: true, startup });
    }
  } catch (error) {
    next(error);
  }
};
