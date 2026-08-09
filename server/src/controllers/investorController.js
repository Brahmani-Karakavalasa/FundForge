const InvestorProfile = require('../models/InvestorProfile');
const { getIsConnected, getMockDb } = require('../config/db');

// @desc Get all Investors (Marketplace Directory)
// @route GET /api/v1/investors
// @access Public
exports.getInvestors = async (req, res, next) => {
  try {
    const { industry, type, search } = req.query;

    if (getIsConnected()) {
      let query = { verificationBadge: true };
      if (type) query.investorType = type;
      if (industry) query.preferredIndustries = { $in: [industry] };
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { organization: { $regex: search, $options: 'i' } }
        ];
      }
      const investors = await InvestorProfile.find(query).sort({ createdAt: -1 });
      return res.json({ success: true, count: investors.length, investors });
    } else {
      const mockDb = getMockDb();
      let investors = mockDb.investorProfiles;
      if (type) investors = investors.filter(i => i.investorType.toLowerCase() === type.toLowerCase());
      if (industry) investors = investors.filter(i => i.preferredIndustries.some(ind => ind.toLowerCase() === industry.toLowerCase()));
      if (search) {
        const q = search.toLowerCase();
        investors = investors.filter(i =>
          i.name.toLowerCase().includes(q) ||
          i.organization.toLowerCase().includes(q)
        );
      }
      return res.json({ success: true, count: investors.length, investors });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get Single Investor Profile
// @route GET /api/v1/investors/:id
// @access Public
exports.getInvestorById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getIsConnected()) {
      const investor = await InvestorProfile.findById(id);
      if (!investor) return res.status(404).json({ success: false, message: 'Investor profile not found' });
      return res.json({ success: true, investor });
    } else {
      const mockDb = getMockDb();
      const investor = mockDb.investorProfiles.find(i => i._id === id || i.id === id);
      if (!investor) return res.status(404).json({ success: false, message: 'Investor profile not found' });
      return res.json({ success: true, investor });
    }
  } catch (error) {
    next(error);
  }
};
