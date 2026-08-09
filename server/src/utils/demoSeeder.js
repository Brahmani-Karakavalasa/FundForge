const { getMockDb, getIsConnected } = require('../config/db');
const User = require('../models/User');
const StartupProfile = require('../models/StartupProfile');
const InvestorProfile = require('../models/InvestorProfile');
const InvestorRequirement = require('../models/InvestorRequirement');
const AIReport = require('../models/AIReport');
const AIRoadmap = require('../models/AIRoadmap');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const bcrypt = require('bcryptjs');

const seedDemoData = async (forceReset = true) => {
  const isDbConnected = getIsConnected();

  if (isDbConnected) {
    try {
      await User.deleteMany({});
      await StartupProfile.deleteMany({});
      await InvestorProfile.deleteMany({});
      await InvestorRequirement.deleteMany({});
      await AIReport.deleteMany({});
      await AIRoadmap.deleteMany({});
      await Application.deleteMany({});
      await Notification.deleteMany({});
    } catch (err) {
      console.error('[DemoSeeder] MongoDB cleaning failed:', err.message);
    }
  } else {
    const mockDb = getMockDb();
    mockDb.users = [];
    mockDb.startupProfiles = [];
    mockDb.investorProfiles = [];
    mockDb.investorRequirements = [];
    mockDb.applications = [];
    mockDb.aiReports = [];
    mockDb.aiRoadmaps = [];
    mockDb.notifications = [];
  }

  // Pre-hash default demo password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('securepass123', salt);

  const industries = ['MedTech', 'FinTech', 'CleanTech', 'Cybersecurity', 'EdTech', 'AI/ML', 'SaaS', 'ECommerce', 'PropTech', 'BioTech'];
  const locations = ['San Francisco, CA', 'New York, NY', 'Boston, MA', 'Austin, TX', 'London, UK', 'Mumbai, India', 'Singapore', 'Berlin, Germany', 'Toronto, Canada', 'Tokyo, Japan'];

  // Seed 10 Founders
  const seededFounders = [];
  const seededStartups = [];

  for (let i = 0; i < 10; i++) {
    const fId = `user_founder_0${i + 1}`;
    const sId = `startup_profile_0${i + 1}`;
    const name = `Founder ${i + 1}`;
    const email = `demo.founder${i + 1}@forgefund.ai`;
    
    const userObj = {
      _id: isDbConnected ? undefined : fId,
      id: fId,
      name,
      email,
      password: hashedPassword,
      role: 'founder',
      location: locations[i],
      verificationStatus: 'verified',
      onboardingCompleted: true
    };

    let savedUser;
    if (isDbConnected) {
      savedUser = await User.create(userObj);
    } else {
      savedUser = { ...userObj, createdAt: new Date().toISOString() };
      getMockDb().users.push(savedUser);
    }
    seededFounders.push(savedUser);

    // Associated Startup Profile
    const industry = industries[i];
    const startupObj = {
      _id: isDbConnected ? undefined : sId,
      id: sId,
      founderId: savedUser._id || savedUser.id,
      name: `${industry} Innovations`,
      logo: `https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=120`,
      tagline: `Leading edge solutions in ${industry}`,
      problemStatement: `Legacy platforms face high transaction limits, compute delays, or inefficiency in ${industry}.`,
      solution: `AI-optimized real-time automation frameworks specialized for ${industry}.`,
      industry: industry,
      techStack: ['React', 'Node.js', 'PyTorch', 'AWS'],
      stage: i % 2 === 0 ? 'MVP' : 'Revenue',
      fundingRequired: 500000 + (i * 100000),
      currency: 'USD',
      revenueModel: 'Annual subscription licensing model.',
      businessModel: 'B2B Enterprise',
      targetMarket: `Enterprise clients across global ${industry} centers.`,
      marketSize: '$15 Billion Addressable TAM',
      achievements: ['Completed alpha pilot integration test.', 'Obtained initial LOI clearance.'],
      teamMembers: [
        { name: `${name} CEO`, role: 'Co-Founder & CEO', linkedin: 'https://linkedin.com' },
        { name: 'Dr. Marcus CMO', role: 'Partner & CTO', linkedin: 'https://linkedin.com' }
      ],
      website: `https://${industry.toLowerCase()}innovations.ai`,
      privacy: 'Public',
      status: 'Looking for Funding',
      fundingReadiness: 70 + (i * 2)
    };

    let savedStartup;
    if (isDbConnected) {
      savedStartup = await StartupProfile.create(startupObj);
    } else {
      savedStartup = { ...startupObj, createdAt: new Date().toISOString() };
      getMockDb().startupProfiles.push(savedStartup);
    }
    seededStartups.push(savedStartup);
  }

  // Seed 10 Verified Investors
  const seededInvestors = [];
  const seededInvestorProfiles = [];

  for (let i = 0; i < 10; i++) {
    const invId = `user_investor_0${i + 1}`;
    const pId = `investor_profile_0${i + 1}`;
    const name = `Investor ${i + 1}`;
    const email = `demo.investor${i + 1}@forgefund.ai`;

    const userObj = {
      _id: isDbConnected ? undefined : invId,
      id: invId,
      name,
      email,
      password: hashedPassword,
      role: 'investor',
      location: locations[(i + 3) % 10],
      verificationStatus: 'verified',
      onboardingCompleted: true
    };

    let savedUser;
    if (isDbConnected) {
      savedUser = await User.create(userObj);
    } else {
      savedUser = { ...userObj, createdAt: new Date().toISOString() };
      getMockDb().users.push(savedUser);
    }
    seededInvestors.push(savedUser); // Add to local memory pool

    const profileObj = {
      _id: isDbConnected ? undefined : pId,
      id: pId,
      userId: savedUser._id || savedUser.id,
      name,
      organization: `VC Fund ${i + 1}`,
      investorType: 'VC',
      investmentRange: { min: 250000, max: 2000000, currency: 'USD' },
      preferredIndustries: [industries[i], industries[(i + 1) % 10], 'AI/ML'],
      preferredStages: ['Seed', 'Early Stage', 'Series A'],
      yearsExperience: 8 + i,
      numberOfInvestments: 12 + (i * 3),
      website: `https://vcfund${i + 1}.vc`,
      linkedin: 'https://linkedin.com',
      companyDescription: `Leading seed investment funds focused on growth operations.`,
      verificationBadge: true
    };

    let savedProfile;
    if (isDbConnected) {
      savedProfile = await InvestorProfile.create(profileObj);
    } else {
      savedProfile = { ...profileObj, createdAt: new Date().toISOString() };
      getMockDb().investorProfiles.push(savedProfile);
    }
    seededInvestorProfiles.push(savedProfile);
  }

  // Seed 15-20 Investor Opportunities (Mandates)
  const seededOpportunities = [];
  for (let i = 0; i < 18; i++) {
    const oppId = `req_opportunity_0${i + 1}`;
    const investor = seededInvestorProfiles[i % 10];
    const ind = industries[i % 10];
    
    const oppObj = {
      _id: isDbConnected ? undefined : oppId,
      id: oppId,
      investorId: investor._id || investor.id,
      investorName: investor.name,
      organization: investor.organization,
      title: `${ind} Scaling Opportunity Fund`,
      description: `Looking to lead Seed rounds for innovative ${ind} startups building high efficiency solutions.`,
      industry: ind,
      budget: { min: 300000, max: 1500000, currency: 'USD' },
      preferredStage: ['MVP', 'Revenue'],
      requiredTechnologies: ['React', 'Node.js', 'Cloud Infrastructure'],
      preferredRegion: 'North America & Europe',
      deadline: new Date(Date.now() + (30 + i) * 24 * 60 * 60 * 1000),
      status: 'Published'
    };

    let savedOpportunity;
    if (isDbConnected) {
      savedOpportunity = await InvestorRequirement.create(oppObj);
    } else {
      savedOpportunity = { ...oppObj, createdAt: new Date().toISOString() };
      getMockDb().investorRequirements.push(savedOpportunity);
    }
    seededOpportunities.push(savedOpportunity);
  }

  // Seed Applications & Notifications
  const appObj = {
    _id: isDbConnected ? undefined : 'app_dynamic_01',
    id: 'app_dynamic_01',
    founderId: seededFounders[0]._id || seededFounders[0].id,
    startupId: seededStartups[0]._id || seededStartups[0].id,
    investorId: seededInvestorProfiles[0]._id || seededInvestorProfiles[0].id,
    requirementId: seededOpportunities[0]._id || seededOpportunities[0].id,
    status: 'Shortlisted',
    aiCompatibilityScore: 92,
    matchReasoning: {
      reason: 'Perfect industry alignment and requested funding size matches parameters.',
      matchingFactors: ['Preferred industry match', 'Required technology matches active stack'],
      potentialConcerns: ['Early-stage deployment risks']
    }
  };

  if (isDbConnected) {
    await Application.create(appObj);
  } else {
    getMockDb().applications.push({ ...appObj, createdAt: new Date().toISOString() });
  }

  const notifications = [
    {
      _id: isDbConnected ? undefined : 'notif_01',
      userId: seededFounders[0]._id || seededFounders[0].id,
      title: 'Application Shortlisted! 🎉',
      description: `Horizon Capital VC shortlisted your startup for the ${industries[0]} Mandate.`,
      type: 'application',
      link: '/applications',
      read: false
    },
    {
      _id: isDbConnected ? undefined : 'notif_02',
      userId: seededFounders[0]._id || seededFounders[0].id,
      title: 'Funding Readiness Updated',
      description: 'Your dynamic score updated based on latest profile additions.',
      type: 'evaluation',
      link: '/dashboard',
      read: true
    }
  ];

  if (isDbConnected) {
    await Notification.create(notifications);
  } else {
    const seededNotifs = notifications.map((n, idx) => ({
      ...n,
      _id: n._id || `notif_mock_${idx}`,
      id: n._id || `notif_mock_${idx}`,
      createdAt: new Date().toISOString()
    }));
    getMockDb().notifications.push(...seededNotifs);
  }

  console.log('[DemoSeeder] Successfully seeded data across current environment!');
};

module.exports = { seedDemoData };
