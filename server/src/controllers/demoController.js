const { seedDemoData } = require('../utils/demoSeeder');

exports.loadDemoData = async (req, res, next) => {
  try {
    seedDemoData();
    return res.json({
      success: true,
      message: 'Demo dataset loaded successfully! 5 Startups, 5 Investors, 5 Mandates, 10 Notifications, AI Reports & Applications ready for judge walkthrough.'
    });
  } catch (error) {
    next(error);
  }
};
