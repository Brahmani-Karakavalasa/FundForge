const InvestorRequirement = require('../models/InvestorRequirement');
const { getIsConnected, getMockDb } = require('../config/db');

// @desc Get all Investor Mandates/Requirements
// @route GET /api/v1/requirements
// @access Public
exports.getRequirements = async (req, res, next) => {
  try {
    const { industry, stage, search } = req.query;

    if (getIsConnected()) {
      let query = { status: 'Published' };
      if (industry) query.industry = industry;
      if (stage) query.preferredStage = { $in: [stage] };
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { organization: { $regex: search, $options: 'i' } }
        ];
      }
      const requirements = await InvestorRequirement.find(query).sort({ createdAt: -1 });
      return res.json({ success: true, count: requirements.length, requirements });
    } else {
      const mockDb = getMockDb();
      let requirements = mockDb.investorRequirements.filter(r => r.status === 'Published');
      if (industry) requirements = requirements.filter(r => r.industry.toLowerCase() === industry.toLowerCase());
      if (stage) requirements = requirements.filter(r => r.preferredStage.some(s => s.toLowerCase() === stage.toLowerCase()));
      if (search) {
        const q = search.toLowerCase();
        requirements = requirements.filter(r =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.organization.toLowerCase().includes(q)
        );
      }
      return res.json({ success: true, count: requirements.length, requirements });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Create new Investor Requirement
// @route POST /api/v1/requirements
// @access Private (Investor)
exports.createRequirement = async (req, res, next) => {
  try {
    const requirementData = {
      ...req.body,
      investorName: req.user.name,
      organization: req.user.organization || 'Verified Investor Fund'
    };

    if (getIsConnected()) {
      const requirement = await InvestorRequirement.create(requirementData);
      return res.status(201).json({ success: true, requirement });
    } else {
      const mockDb = getMockDb();
      const newReq = {
        _id: 'req_' + Date.now(),
        id: 'req_' + Date.now(),
        ...requirementData,
        createdAt: new Date().toISOString()
      };
      mockDb.investorRequirements.unshift(newReq);
      return res.status(201).json({ success: true, requirement: newReq });
    }
  } catch (error) {
    next(error);
  }
};
