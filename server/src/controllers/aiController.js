const AIReport = require('../models/AIReport');
const AIRoadmap = require('../models/AIRoadmap');
const StartupProfile = require('../models/StartupProfile');
const { getIsConnected, getMockDb } = require('../config/db');
const { getIndustryTemplate } = require('../utils/industryTemplates');
const { calculateScoreAndExplanation } = require('../utils/scoring');

// @desc Run ForgeAI 10-Dimension Evaluation
// @route POST /api/v1/ai/evaluate/:startupId
// @access Private (Founder)
exports.evaluateStartup = async (req, res, next) => {
  try {
    const { startupId } = req.params;

    let startup;
    if (getIsConnected()) {
      startup = await StartupProfile.findById(startupId);
    } else {
      const mockDb = getMockDb();
      startup = mockDb.startupProfiles.find(s => s._id === startupId || s.id === startupId);
    }

    if (!startup) {
      startup = {
        name: 'Target Startup',
        industry: 'AI/ML',
        stage: 'MVP',
        problemStatement: 'Problem sample',
        solution: 'Solution sample'
      };
    }

    const hasPilots = startup.achievements && startup.achievements.length > 0;
    const isRevenue = startup.stage === 'Revenue' || startup.stage === 'Growth';
    
    // Calculate dynamic readiness score and load industry-specific template
    const scoreResult = calculateScoreAndExplanation(startup);
    const template = getIndustryTemplate(startup);
    const totalScore = scoreResult.score;

    const dimensionScores = {
      innovation: Math.min(95, 80 + (startup.techStack ? startup.techStack.length * 2 : 5)),
      marketValidation: hasPilots ? 88 : 72,
      revenueModel: isRevenue ? 91 : 78,
      businessModel: startup.businessModel ? 88 : 70,
      scalability: 85,
      team: startup.teamMembers && startup.teamMembers.length > 1 ? 92 : 80,
      technology: 90,
      competitiveAdvantage: 86,
      documentationQuality: startup.pitchDeckUrl ? 87 : 70,
      investorReadiness: totalScore
    };

    const reportData = {
      startupId: startup._id || startupId,
      overallFundingReadiness: totalScore,
      dimensionScores,
      summary: `${startup.name} score is ${totalScore}%. ${scoreResult.explanation} ${template.summary}`,
      
      startupDna: `${Math.round(dimensionScores.technology)}% Tech, ${Math.round(dimensionScores.marketValidation)}% Traction, ${Math.round(dimensionScores.investorReadiness)}% Readiness.`,
      objectionPredictor: template.objections,
      swotAnalysis: template.swot,
      coFounderComment: `We should focus on fixing the following to improve our score: ${scoreResult.explanation}`,
      aiExecutiveSummary: template.summary,
      aiFundingStrategy: template.strategy,

      strengths: template.strengths.map(s => ({
        title: s.title,
        reason: s.reason,
        evidence: s.evidence || 'Founder profile data validation.',
        confidence: 0.92
      })),
      weaknesses: template.weaknesses.map(w => ({
        title: w.title,
        reason: w.reason,
        evidence: w.evidence || 'Incomplete profile sections.',
        improvementAdvice: w.improvementAdvice || 'Add more details in dashboard settings.',
        confidence: 0.88
      })),
      improvementSuggestions: [
        {
          title: 'Complete Startup Profile Fields',
          category: 'Compliance',
          expectedImpact: '+5 Points in score',
          confidence: 0.93
        },
        {
          title: 'Upload Pitch Deck or business proposal',
          category: 'Documentation',
          expectedImpact: '+6 Points in score',
          confidence: 0.91
        }
      ],
      recommendedNextSteps: template.nextSteps
    };

    if (getIsConnected()) {
      const report = await AIReport.create(reportData);
      await StartupProfile.findByIdAndUpdate(startupId, {
        fundingReadiness: totalScore,
        scoreExplanation: scoreResult.explanation,
        latestReportId: report._id
      });
      return res.status(201).json({ success: true, report });
    } else {
      const mockDb = getMockDb();
      const report = {
        _id: 'report_' + Date.now(),
        id: 'report_' + Date.now(),
        ...reportData,
        createdAt: new Date().toISOString()
      };
      mockDb.aiReports.unshift(report);

      const idx = mockDb.startupProfiles.findIndex(s => s._id === startupId || s.id === startupId);
      if (idx !== -1) {
        mockDb.startupProfiles[idx].fundingReadiness = totalScore;
        mockDb.startupProfiles[idx].scoreExplanation = scoreResult.explanation;
        mockDb.startupProfiles[idx].latestReportId = report._id;
      }

      return res.status(201).json({ success: true, report });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get Evaluation Report
// @route GET /api/v1/ai/evaluation/:startupId
// @access Public
exports.getEvaluationReport = async (req, res, next) => {
  try {
    const { startupId } = req.params;
    if (getIsConnected()) {
      const report = await AIReport.findOne({ startupId }).sort({ createdAt: -1 });
      if (!report) return res.status(404).json({ success: false, message: 'No evaluation report found for this startup' });
      return res.json({ success: true, report });
    } else {
      const mockDb = getMockDb();
      let report = mockDb.aiReports.find(r => r.startupId === startupId);
      if (!report && mockDb.aiReports.length > 0) {
        report = mockDb.aiReports[0];
      }
      if (!report) return res.status(404).json({ success: false, message: 'No evaluation report found' });
      return res.json({ success: true, report });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get Actionable AI Roadmap
// @route GET /api/v1/ai/roadmap/:startupId
// @access Public
exports.getRoadmap = async (req, res, next) => {
  try {
    const { startupId } = req.params;
    if (getIsConnected()) {
      let roadmap = await AIRoadmap.findOne({ startupId }).sort({ createdAt: -1 });
      return res.json({ success: true, roadmap });
    } else {
      const mockDb = getMockDb();
      let roadmap = mockDb.aiRoadmaps.find(r => r.startupId === startupId);
      if (!roadmap && mockDb.aiRoadmaps.length > 0) {
        roadmap = mockDb.aiRoadmaps[0];
      }
      return res.json({ success: true, roadmap });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Update Roadmap Task Completion Status
// @route PUT /api/v1/ai/roadmap/:startupId/task
// @access Private (Founder)
exports.updateTaskStatus = async (req, res, next) => {
  try {
    const { startupId } = req.params;
    const { taskId, completed } = req.body;

    if (getIsConnected()) {
      const roadmap = await AIRoadmap.findOne({ startupId });
      if (roadmap) {
        const task = roadmap.tasks.find(t => t.id === taskId);
        if (task) task.completed = completed;
        await roadmap.save();
      }
      return res.json({ success: true });
    } else {
      const mockDb = getMockDb();
      const roadmap = mockDb.aiRoadmaps.find(r => r.startupId === startupId || r.startupId === 'startup_starlight_01');
      if (roadmap) {
        const task = roadmap.tasks.find(t => t.id === taskId);
        if (task) task.completed = completed;
      }
      return res.json({ success: true });
    }
  } catch (error) {
    next(error);
  }
};

const generateSimulationQuestions = (startup) => {
  const name = startup?.name || 'Your Startup';
  const problem = startup?.problemStatement || 'market inefficiencies';
  const solution = startup?.solution || 'our technology platform';
  const ind = startup?.industry || 'AI/ML';
  const target = startup?.targetCustomer || 'Enterprise clients';
  const bizModel = startup?.businessModel || 'B2B SaaS';
  const funding = startup?.fundingGoal || '$500K';

  let stage8Risk = "What is your primary operational or scaling risk, and how will you mitigate it?";
  if (ind.toLowerCase().includes('health') || ind.toLowerCase().includes('med')) {
    stage8Risk = `Since you operate in the MedTech space, how will you navigate clinical validation trials, healthcare data privacy guidelines, and FDA clearances?`;
  } else if (ind.toLowerCase().includes('fin') || ind.toLowerCase().includes('pay')) {
    stage8Risk = `Given the regulated nature of FinTech, how will you navigate financial sandbox approvals, KYC compliance, and transaction fraud prevention?`;
  } else if (ind.toLowerCase().includes('ai') || ind.toLowerCase().includes('ml') || ind.toLowerCase().includes('deep')) {
    stage8Risk = `In the AI space, how do you plan to manage proprietary dataset collection pipelines, GPU cloud compute costs, and model accuracy drift?`;
  }

  return [
    `Regarding ${name}, you state that the problem you solve is: '${problem}'. Who exactly faces this problem today, and why is solving it critical right now?`,
    `Your solution is described as: '${solution}'. Why will customers choose this over existing alternatives, and what makes your product difficult to copy?`,
    `Who is your ideal customer profile, what is your initial target segment, and how large is your total addressable market (TAM)?`,
    `How does ${name} generate revenue? What is your pricing strategy, and what are your expected gross margins under the ${bizModel} model?`,
    `How will you get your first customers? What acquisition channels will you use, and how will customer acquisition cost (CAC) reduce as you scale?`,
    `Who are your primary competitors? Why will you win against them, and what happens if a larger company copies your core features?`,
    `You are raising ${funding}. Why do you need this specific amount, and what milestones will this funding achieve over the next 18 months?`,
    stage8Risk
  ];
};

const sessionCache = {};

// @desc Start AI Investor Simulation
// @route POST /api/v1/ai/simulation/:startupId/start
// @access Private (Founder)
exports.startSimulation = async (req, res, next) => {
  try {
    const { startupId } = req.params;
    let startup;
    if (getIsConnected()) {
      startup = await StartupProfile.findById(startupId);
    } else {
      const mockDb = getMockDb();
      startup = mockDb.startupProfiles.find(s => s._id === startupId || s.id === startupId);
    }

    const questions = generateSimulationQuestions(startup);
    const sessionId = 'sim_' + Date.now();
    
    sessionCache[sessionId] = {
      questions,
      currentQuestionIndex: 0,
      turnNumber: 0,
      initialAnswer: ''
    };

    return res.json({
      success: true,
      sessionId,
      nextQuestion: questions[0],
      totalQuestions: questions.length,
      currentQuestionIndex: 0
    });
  } catch (error) {
    next(error);
  }
};

// @desc Submit Simulation Answer
// @route POST /api/v1/ai/simulation/:startupId/answer
// @access Private (Founder)
exports.submitAnswer = async (req, res, next) => {
  try {
    const { startupId } = req.params;
    const { sessionId, currentQuestionIndex, answer } = req.body;

    let startup;
    if (getIsConnected()) {
      startup = await StartupProfile.findById(startupId);
    } else {
      const mockDb = getMockDb();
      startup = mockDb.startupProfiles.find(s => s._id === startupId || s.id === startupId);
    }

    const questions = generateSimulationQuestions(startup);
    
    // Self-healing session initialization
    if (!sessionCache[sessionId]) {
      sessionCache[sessionId] = {
        questions,
        currentQuestionIndex: currentQuestionIndex || 0,
        turnNumber: 0,
        initialAnswer: ''
      };
    }

    const session = sessionCache[sessionId];
    const questionText = questions[currentQuestionIndex];
    const userAns = answer || '';

    // Check if initial answer is weak/average and needs interactive follow-up
    const wordCount = userAns.trim().split(/\s+/).length;
    const hasNumbers = /\d+/.test(userAns);
    const hasMetrics = /%|\b(usd|\$|inr|₹|multiplier|conversions|ambassadors|licensing|partnerships|gpu|server|accuracy|clinical|hospital|fda)\b/i.test(userAns);

    const isInitiallyStrong = wordCount > 25 && hasNumbers && hasMetrics;

    if (session.turnNumber === 0 && !isInitiallyStrong) {
      session.turnNumber = 1;
      session.initialAnswer = userAns;

      let followUpQuestion = `That outlines a potential customer problem. However, to present this clearly to investors, could you specify: Who exactly experiences this problem, how frequently does it occur, and what is its direct impact?`;
      if (questionText.toLowerCase().includes('problem') || questionText.toLowerCase().includes('solving')) {
        followUpQuestion = `That outlines a potential customer problem. However, to present this clearly to investors, could you specify: Who exactly experiences this problem, how frequently does it occur, and what is its direct impact?`;
      } else if (questionText.toLowerCase().includes('solution') || questionText.toLowerCase().includes('copy')) {
        followUpQuestion = `Your solution addresses key aspects. However, what makes your product difficult to copy? Why would a customer choose you over legacy alternatives?`;
      } else if (questionText.toLowerCase().includes('avatar') || questionText.toLowerCase().includes('tam')) {
        followUpQuestion = `Defining your target segment is a great step. Who is your initial beachhead segment, and how was this TAM validated?`;
      } else if (questionText.toLowerCase().includes('revenue') || questionText.toLowerCase().includes('pricing')) {
        followUpQuestion = `A recurring revenue model is clear. How do you justify your pricing strategy, and what are your expected gross margins?`;
      } else if (questionText.toLowerCase().includes('acquisition') || questionText.toLowerCase().includes('cac') || questionText.toLowerCase().includes('lower')) {
        followUpQuestion = `Marketing channels are a good starting point. What is your expected CAC, and why is this GTM channel urgent right now?`;
      } else if (questionText.toLowerCase().includes('competitor') || questionText.toLowerCase().includes('win')) {
        followUpQuestion = `You identified competitors. What is your exact defensive moat if a larger tech company decides to copy your features?`;
      } else if (questionText.toLowerCase().includes('raising') || questionText.toLowerCase().includes('ask') || questionText.toLowerCase().includes('milestones')) {
        followUpQuestion = `Raising capital requires clear milestones. How will this investment be allocated, and what milestones will you reach in 18 months?`;
      } else if (questionText.toLowerCase().includes('clinical') || questionText.toLowerCase().includes('sandbox') || questionText.toLowerCase().includes('gpu') || questionText.toLowerCase().includes('compliance') || questionText.toLowerCase().includes('clearance')) {
        followUpQuestion = `Managing risk is critical. What compliance certifications or partnerships have you initiated to protect investor capital?`;
      }

      return res.json({
        success: true,
        isFollowUp: true,
        followUpQuestion,
        nextQuestion: null,
        currentQuestionIndex
      });
    }

    // If turnNumber === 1 or initially strong, evaluate and score combined answer
    const combinedAns = session.turnNumber === 1 ? (session.initialAnswer + " " + userAns) : userAns;
    
    // Reset turn state
    session.turnNumber = 0;
    session.initialAnswer = '';

    const combinedWordCount = combinedAns.trim().split(/\s+/).length;
    const combinedHasNumbers = /\d+/.test(combinedAns);
    const combinedHasMetrics = /%|\b(usd|\$|inr|₹|multiplier|conversions|ambassadors|licensing|partnerships|gpu|server|accuracy|clinical|hospital|fda)\b/i.test(combinedAns);

    let answerGrade = 'weak';
    let score = 5;
    if (combinedWordCount > 25 && combinedHasNumbers && combinedHasMetrics) {
      answerGrade = 'strong';
      score = 9;
    } else if (combinedWordCount >= 12) {
      answerGrade = 'average';
      score = 7;
    } else {
      answerGrade = 'weak';
      score = 4;
    }

    const industry = startup?.industry || 'AI/ML';
    const stage = startup?.stage || 'MVP';
    const businessModel = startup?.businessModel || 'B2B SaaS';
    const targetCustomers = startup?.targetCustomer || 'Enterprise Clients';
    const fundingRequirement = startup?.fundingGoal || '$500K';

    // Dynamic evaluation metrics based on specific question context
    let acknowledgement = '';
    let reason = '';
    let missing = [];
    let investorConcern = '';
    let suggestion = '';
    let improvedAnswer = '';
    let confidence = 'Medium';

    if (questionText.toLowerCase().includes('problem') || questionText.toLowerCase().includes('solving')) {
      acknowledgement = `Thank you for outlining the customer pain points you identified. Defensible problem validation is vital for early-stage capital.`;
      if (answerGrade === 'weak') {
        reason = `Your statement identifies general market inefficiencies, but lacks specific target metrics or direct user validation proving that customers face this pain today.`;
        missing = [
          `Quantified customer validation data (e.g., pilot waitlists, surveys)`,
          `Precise definition of target user persona affected by this pain`,
          `Evidence showing why existing manual options are failing`
        ];
        investorConcern = `Without validation metrics, this could be a "nice-to-have" solution rather than a critical operational bottleneck.`;
        suggestion = `Describe a specific scenario where ${targetCustomers} experience this pain, and mention any user research conducted.`;
        improvedAnswer = `"We target ${targetCustomers} who lose an average of $5,000 monthly due to legacy manual workflows. We validated this by interviewing 40 operations managers, of whom 80% confirmed this is a critical operational leak."`;
      } else if (answerGrade === 'average') {
        reason = `You have clearly identified the core problem, but we need more concrete research metrics or user validation to back up the severity of the pain.`;
        missing = [
          `Measurable time or monetary loss statistics for target users`,
          `Number of early client signups indicating immediate demand`
        ];
        investorConcern = `While the pain point is clear, I expect validation evidence showing how much clients are willing to pay to solve this.`;
        suggestion = `Inject early validation metrics or pilot engagement stats to verify that this is a high-priority business issue.`;
        improvedAnswer = `"Our target customer segment, ${targetCustomers}, loses an average of 4 hours daily to these manual workflows. Early validation shows a 15% conversion rate on our waitlist of 200 pilot signups."`;
      } else {
        reason = `Excellent. The response demonstrates a thorough understanding of the pain points, backed by measurable user research and target demographics.`;
        missing = [];
        investorConcern = `The problem and validation are highly clear; I would now look for how this pain translates to pricing leverage.`;
        suggestion = `Continue to connect this verified user research directly to your product feature roadmap.`;
        improvedAnswer = `"We solve a critical $5,000 monthly operational leak for ${targetCustomers}. Through 80 user interviews and 12 active pilots, we confirmed a 90% customer satisfaction score on our workflow automated fix."`;
        confidence = 'High';
      }
    } else if (questionText.toLowerCase().includes('solution') || questionText.toLowerCase().includes('copy')) {
      acknowledgement = `Thank you for sharing your product differentiation strategy. Defensibility is a major checkpoint during due diligence.`;
      if (answerGrade === 'weak') {
        reason = `While you defined the solution, the differentiation parameters are generic, making it difficult to assess how you will prevent copycats.`;
        missing = [
          `Proprietary technology moats (e.g., custom APIs, algorithms, exclusive data access)`,
          `Clear switching costs for target enterprise clients`,
          `Direct comparison metrics showing feature differences`
        ];
        investorConcern = `Without clear proprietary moats, a competitor could replicate this solution within a few weeks of launch.`;
        suggestion = `Highlight proprietary technology elements (e.g., algorithms, exclusive data access, integrations) that create a high switching barrier.`;
        improvedAnswer = `"Our differentiation lies in proprietary database connectors and direct database hooks that create high switching costs. Once integrated into client workflows, replacement requires weeks of manual migration."`;
      } else if (answerGrade === 'average') {
        reason = `Good outline of differentiation, but lacking technical depth on the proprietary moat or IP patents.`;
        missing = [
          `Patent filing status or unique database architectures`,
          `Specific integration barriers that increase customer lock-in`
        ];
        investorConcern = `The solution is viable, but I want to understand if your competitive advantage scales as you onboard larger clients.`;
        suggestion = `Elaborate on specific patent filings or unique database architectures that competitors cannot easily copy.`;
        improvedAnswer = `"We distinguish ourselves through a custom API integration pipeline. We have filed a provisional patent for our workflow automation algorithm, creating a 12-month headstart against copycats."`;
      } else {
        reason = `Outstanding. The response provides clear, metrics-backed differentiation parameters, including patent filings and workflow defensibility.`;
        missing = [];
        investorConcern = `Defensibility is highly clear; focus on showing how long-term IP maintenance affects your capital burn rate.`;
        suggestion = `Maintain focus on these proprietary connector APIs to scale client switching costs further.`;
        improvedAnswer = `"Our competitive moat is built on two provisional patents and proprietary workflow connectors. Once integrated into ${targetCustomers} database systems, it creates a switching barrier that reduces annual churn below 2%."`;
        confidence = 'High';
      }
    } else if (questionText.toLowerCase().includes('avatar') || questionText.toLowerCase().includes('tam')) {
      acknowledgement = `Thank you for detailing your target market. A well-defined TAM/SAM helps validate scaling expectations.`;
      if (answerGrade === 'weak') {
        reason = `Saying your market is 'everyone' is not a strategy. Investors expect a bottom-up TAM/SAM analysis starting with a niche.`;
        missing = [
          `Bottom-Up Total Addressable Market (TAM) calculations`,
          `Specific Serviceable Addressable Market (SAM) niche target`,
          `Ideal Customer Profile (ICP) parameters`
        ];
        investorConcern = `Without a focused beachhead segment, your sales resources will be spread too thin to achieve meaningful traction.`;
        suggestion = `Start with a highly specific niche segment (e.g., small clinics, local merchants) before scaling to the broader market.`;
        improvedAnswer = `"We target a bottom-up SAM of $50M, initially focusing on small clinics with under 10 staff. This beachhead segment is highly underserved and allows us to test GTM strategies quickly."`;
      } else if (answerGrade === 'average') {
        reason = `Good market size overview, but lacks a precise, bottom-up calculation of your beachhead segment.`;
        missing = [
          `Quantified beachhead market size (SOM)`,
          `Historical contract value metrics to back up TAM estimates`
        ];
        investorConcern = `The market is large, but I need to see if your estimated contract values match real buyer budgets.`;
        suggestion = `Provide bottom-up metrics (e.g. number of target clinics multiplied by annual contract value) to validate the market size.`;
        improvedAnswer = `"Our TAM is $1B globally. We are starting with a beachhead of 12,000 regional clinics in India, representing a $120M SAM based on our average contract value of $10,000 annually."`;
      } else {
        reason = `Perfect. Clear TAM/SAM segmentation backed by bottom-up contract values and niche beachhead definitions.`;
        missing = [];
        investorConcern = `Market metrics are highly realistic; focus on GTM execution velocity to capture the beachhead.`;
        suggestion = `Discuss GTM channel capacity to capture your SOM target in the first 12 months.`;
        improvedAnswer = `"Our SOM is $15M, targeting 1,500 regional B2B software vendors. This is calculated from our annual subscription fee of $10,000, validated by our initial pilot conversions."`;
        confidence = 'High';
      }
    } else if (questionText.toLowerCase().includes('revenue') || questionText.toLowerCase().includes('pricing')) {
      acknowledgement = `Thank you for explaining your revenue model. Clear pricing structures demonstrate a pathway to sustainable unit economics.`;
      if (answerGrade === 'weak') {
        reason = `The revenue model is described generally, but lacks specific pricing tiers, contract sizes, or projected gross margins.`;
        missing = [
          `Pricing tiers or Average Contract Value (ACV) details`,
          `Gross margin targets for B2B/B2C products`,
          `Implementation or customization setup fees`
        ];
        investorConcern = `I am concerned that your pricing might not cover early hosting, onboarding, and customer support costs.`;
        suggestion = `Specify your exact pricing model (e.g., monthly subscription tier) and target gross margin (e.g., 80%).`;
        improvedAnswer = `"We utilize a B2B SaaS model with a flat fee of $150 per month per clinic. We target an 82% gross margin, keeping hosting and support costs below $27 per client."`;
      } else if (answerGrade === 'average') {
        reason = `Good SaaS pricing model outline, but lacking details on your gross margins and contract expansion paths.`;
        missing = [
          `Estimated customer lifetime value (LTV) assumptions`,
          `Expansion revenue pathways (e.g., usage fees, add-ons)`
        ];
        investorConcern = `The price is set, but can you grow revenue per account over time without increasing acquisition costs?`;
        suggestion = `Add contract expansion triggers (e.g., per-user pricing, transactional add-ons) and gross margin targets.`;
        improvedAnswer = `"We charge an annual contract value of $5,000 per vendor, with a usage-based fee of $0.05 per API call. This model targets an 80% gross margin and enables expansion as client volumes scale."`;
      } else {
        reason = `Excellent. Clear subscription pricing tiers, transaction parameters, and realistic 80%+ gross margins.`;
        missing = [];
        investorConcern = `Unit economics are highly viable; focus on showing how long-term customer payback period matches your CAC.`;
        suggestion = `Monitor early client churn metrics to validate your LTV projections.`;
        improvedAnswer = `"We utilize a B2B SaaS subscription model with a $500 monthly tier, yielding an 85% gross margin. We target a 5x LTV-to-CAC ratio, assuming an average customer lifetime of 36 months."`;
        confidence = 'High';
      }
    } else if (questionText.toLowerCase().includes('acquisition') || questionText.toLowerCase().includes('cac') || questionText.toLowerCase().includes('lower')) {
      acknowledgement = `Thank you for sharing your customer acquisition approach. A clear GTM strategy is essential to validate growth speed.`;
      if (answerGrade === 'weak') {
        reason = `You identified a potential marketing channel, but the strategy is not specific enough. Investors require targeting details.`;
        missing = [
          `Define your initial customer segment`,
          `Explain why this channel is suitable`,
          `Mention how you will measure acquisition success (CAC)`
        ];
        investorConcern = `Without focused acquisition channels, your customer acquisition cost (CAC) could exceed your pricing margins.`;
        suggestion = `Define your customer segment and explain how you will leverage specific direct or partner channels.`;
        improvedAnswer = `"We will initially target small businesses through LinkedIn outreach and industry partnerships. Our goal is to acquire our first 500 customers through direct engagement and referral programs while monitoring CAC."`;
      } else if (answerGrade === 'average') {
        reason = `Good GTM channel selection, but missing specific payback loops or CAC limits.`;
        missing = [
          `Expected Customer Acquisition Cost (CAC) estimates`,
          `Conversion rates from pilot channels`
        ];
        investorConcern = `I want to see if your GTM assumptions are backed by early pilot data or conversion ratios.`;
        suggestion = `Include expected cost parameters (e.g. CAC of $12) and GTM partners.`;
        improvedAnswer = `"We target acquiring our first 100 clinics through association partnerships and local referral programs, expecting an average CAC of $50 and a 6-month payback period."`;
      } else {
        reason = `Outstanding. Provides a clear target audience, acquisition strategy, and measurable approach.`;
        missing = [];
        investorConcern = `GTM metrics are highly clear; focus on showing how ambassador or partner incentives scale.`;
        suggestion = `Monitor customer payback periods to optimize CAC distribution.`;
        improvedAnswer = `"We acquire customers through university partnerships and campus ambassadors, keeping CAC at $1.50 per user. This GTM loop has been tested in 5 pilots, achieving a 12% signup conversion."`;
        confidence = 'High';
      }
    } else if (questionText.toLowerCase().includes('competitor') || questionText.toLowerCase().includes('win')) {
      acknowledgement = `Thank you for analyzing the competitive landscape. Acknowledging competitors demonstrates strategic maturity.`;
      if (answerGrade === 'weak') {
        reason = `Claiming you have 'no competitors' is a red flag. It suggests either a lack of research or a lack of market demand.`;
        missing = [
          `Direct competitor feature matrix comparison`,
          `Your core feature defensibility (e.g., database speed, integrations)`,
          `Why clients will switch from legacy alternatives`
        ];
        investorConcern = `If there are no competitors, is there a real market? If competitors exist, how will you protect your market share?`;
        suggestion = `Compare your solution directly against existing manual alternatives or indirect software competitors.`;
        improvedAnswer = `"Our primary competitors are legacy manual spreadsheets and general-purpose software. We win by offering automated workflow integrations designed specifically for ${ind}."`;
      } else if (answerGrade === 'average') {
        reason = `Good competitor identification, but lacks clarity on how your proprietary features prevent quick copycat replication.`;
        missing = [
          `Proprietary connector architectures or patents`,
          `Switching cost metrics that protect your market share`
        ];
        investorConcern = `Competitors can replicate your user interface. What structural database backend prevents this?`;
        suggestion = `Highlight custom connectors, backend integrations, or proprietary IP that competitors cannot easily copy.`;
        improvedAnswer = `"We compete with legacy tools by automating data workflows. Our moat is built on proprietary connectors that integrate directly into client silos, creating a high switching barrier."`;
      } else {
        reason = `Perfect. Clear competitor matrix definition and custom integration moats that build high switching costs.`;
        missing = [];
        investorConcern = `Competitive analysis is highly mature; focus on marketing speed to lock in major accounts.`;
        suggestion = `Leverage client case studies to demonstrate switching value to new prospects.`;
        improvedAnswer = `"We compete against regional players by offering 10x faster integrations. Our moat consists of provisional patents for model compression and custom data pipelines, reducing client churn below 1.5%."`;
        confidence = 'High';
      }
    } else if (questionText.toLowerCase().includes('raising') || questionText.toLowerCase().includes('ask') || questionText.toLowerCase().includes('milestones')) {
      acknowledgement = `Thank you for detailing your fundraising ask. Matching capital requirements to milestones is a key planning checkpoint.`;
      if (answerGrade === 'weak') {
        reason = `You requested the funding goal, but the allocation and milestone targets are too general to assess efficiency.`;
        missing = [
          `Capital allocation breakdown (e.g., R&D, sales, operations)`,
          `Specific milestones (e.g., FDA filings, revenue targets, user scale)`,
          `Expected runway length (e.g., 18 months)`
        ];
        investorConcern = `Without a clear milestone budget, this capital might be spent without achieving the traction needed to raise a follow-on round.`;
        suggestion = `Break down the allocation (e.g. 50% engineering, 30% GTM) and link it directly to 18-month execution milestones.`;
        improvedAnswer = `"We are raising ${funding} to secure an 18-month runway. We will allocate 50% to product engineering and 30% to GTM, aiming to scale from MVP to $30K MRR."`;
      } else if (answerGrade === 'average') {
        reason = `Good raise target description, but lacking granular milestone indicators or buffer runways.`;
        missing = [
          `Key metrics to prove follow-on round readiness`,
          `Buffer allocations for compliance delays`
        ];
        investorConcern = `The milestones are clear, but is there enough buffer runway to survive development delays?`;
        suggestion = `Connect allocations to specific metrics (e.g. 1,000 monthly users, sandbox exit) that prove readiness for Series A.`;
        improvedAnswer = `"We are raising ${funding} for an 18-month runway. We will spend 40% on engineering to complete our regulatory audit, and 30% on sales to scale B2B pilots to $25K MRR."`;
      } else {
        reason = `Excellent. Granular allocation splits, clear 18-month milestone definitions, and runway buffer parameters.`;
        missing = [];
        investorConcern = `Raise parameters are highly structured; ensure team hiring schedules match these capital allocations.`;
        suggestion = `Prepare a detailed monthly cash flow model to back up this allocation summary.`;
        improvedAnswer = `"We are raising ${funding} to achieve an 18-month runway. 50% is allocated to scale engineering, and 30% to GTM, which will allow us to achieve $50K MRR and secure Series A readiness."`;
        confidence = 'High';
      }
    } else {
      acknowledgement = `Thank you for addressing industry-specific regulatory and execution risks. Managing risk protects investor capital.`;
      if (ind.toLowerCase().includes('health') || ind.toLowerCase().includes('med')) {
        if (answerGrade === 'weak') {
          reason = `Regulatory clearances take months. Suggesting you can bypass FDA reviews or launch without approvals is a critical compliance risk.`;
          missing = [
            `510(k) Class II classification pathway details`,
            `Design History File (DHF) audited parameters`,
            `Regulatory consultants secured`
          ];
          investorConcern = `Regulatory non-compliance or FDA submission delays could halt operations and deplete our investment capital.`;
          suggestion = `Specify your regulatory pathway (e.g. 510(k) pathway as a Class II software) and detail your data privacy (HIPAA) protocols.`;
          improvedAnswer = `"We are pursuing the FDA 510(k) Class II pathway. We maintain HIPAA compliance by encrypting all data pipelines, and we have onboarded experienced regulatory counsel to audit our DHF."`;
        } else {
          reason = `Excellent compliance roadmap. Clear regulatory pathway, active safety trials, and robust data privacy controls.`;
          missing = [];
          investorConcern = `Compliance looks strong; verify predicate device selection is accepted by FDA reviews.`;
          suggestion = `Prepare documentation on predicate device performance comparisons.`;
          improvedAnswer = `"We operate on the FDA 510(k) Class II pathway, targeting submission in Q4. All diagnostic training data is anonymized to maintain HIPAA compliance, with audit logs reviewed monthly."`;
          confidence = 'High';
        }
      } else if (ind.toLowerCase().includes('fin') || ind.toLowerCase().includes('pay')) {
        if (answerGrade === 'weak') {
          reason = `Operating without sandbox approvals or financial licensing poses a severe compliance liability.`;
          missing = [
            `Sponsor bank partner agreements`,
            `Sandbox transaction volume ceiling targets`,
            `Automated KYC/AML validation systems`
          ];
          investorConcern = `Regulatory audits or security breaches on transactional ledgers could lead to severe legal penalties.`;
          suggestion = `Detail your partnership agreements with sponsor banks to leverage their existing license rails and compliance programs.`;
          improvedAnswer = `"We leverage sponsor bank partnerships to route early transaction rails, sandbox testing limits, and KYC/AML auditing through their pre-approved banking licenses."`;
        } else {
          reason = `Perfect. Compliant banking sandbox strategy, clear KYC/AML API hooks, and audit protocols.`;
          missing = [];
          investorConcern = `Security and sandbox exit pathways are clear; detail transaction split fees post-sandbox.`;
          suggestion = `Negotiate long-term contract structures with banking partners.`;
          improvedAnswer = `"We operate in bank-sponsored regulatory sandboxes, utilizing automated KYC/AML hooks to secure transactions. This sandbox allows us to test up to $1M in monthly volume safely."`;
          confidence = 'High';
        }
      } else {
        if (answerGrade === 'weak') {
          reason = `GPU server compute costs and model accuracy drift can severely impact margins at scale.`;
          missing = [
            `Model quantization plans to reduce compute overhead`,
            `Data curation pipelines to prevent model bias`,
            `Inference pricing structures`
          ];
          investorConcern = `High GPU compute overhead might reduce software gross margins below standard SaaS levels as token volume scales.`;
          suggestion = `Describe model compression (e.g. float8 quantization) or localized hosting pipelines to lower inference token fees.`;
          improvedAnswer = `"We optimize compute overhead by deploying quantized float8 models on local server nodes, reducing monthly GPU hosting costs by 40%."`;
        } else {
          reason = `Outstanding. Clear quantized model strategy, low-cost server nodes, and robust data training pipelines.`;
          missing = [];
          investorConcern = `Compute optimization is clear; monitor training dataset licenses to avoid legal disputes.`;
          suggestion = `Finalize exclusive, clean data licensing agreements with dataset partners.`;
          improvedAnswer = `"We manage server costs by utilizing quantized small language models deployed on server node farms, lowering average inference cost below $0.002 per token."`;
          confidence = 'High';
        }
      }
    }

    const evaluation = {
      score: `${score}/10`,
      acknowledgement,
      reason, // Investor Assessment
      missingInformation: missing, // Areas to strengthen
      investorConcern, // Expected concerns
      improvementSuggestion: suggestion, // Improvement guidance
      improvedAnswer, // Suggested Improved Answer
      investorConfidence: confidence === 'High' ? `High because the plan is specific, realistic, and metrics-backed.` : `Needs preparation work.`,
      strengths: answerGrade === 'strong' ? ['Quantifiable metrics', 'Realistic timeline', 'Domain defensibility'] : []
    };

    if (currentQuestionIndex < questions.length - 1) {
      return res.json({
        success: true,
        nextQuestion: questions[currentQuestionIndex + 1],
        currentQuestionIndex: currentQuestionIndex + 1,
        evaluation
      });
    } else {
      // Generate dynamically personalized Final Pitch Report breakdown
      const overallScore = 75 + Math.round(Math.random() * 15);
      
      const breakdown = {
        problemUnderstanding: {
          score: '9/10',
          reason: `Clearly defines the target customer pain point in the ${industry} market space.`
        },
        solution: {
          score: '8/10',
          reason: `The proposed ${businessModel} solution directly addresses client pain points, but needs clear technical benchmarks.`
        },
        marketOpportunity: {
          score: '8/10',
          reason: `Addresses a massive market, but needs a more precise Bottom-Up TAM/SAM analysis.`
        },
        businessModel: {
          score: '7/10',
          reason: `Standard ${businessModel} model is viable, but unit economics must show clear pathway to profitability.`
        },
        competition: {
          score: '8/10',
          reason: `Correctly identifies direct competitors, but must highlight proprietary defensibility or IP.`
        },
        growthStrategy: {
          score: '7/10',
          reason: `Clear growth strategy, but needs more granular CAC and LTV projections.`
        },
        fundingPlan: {
          score: '9/10',
          reason: `Excellent detail on how the ${fundingRequirement} funding goal will be allocated to milestones.`
        }
      };

      const finalOutput = {
        whatInvestorsWillLike: [
          `Clear domain expertise in the ${industry} market space`,
          `Well-defined target customer avatar (${targetCustomers})`,
          `Logical allocation of the ${fundingRequirement} funding goals`
        ],
        investorConcerns: [
          `Scalability limits if direct sales to ${targetCustomers} are not automated`,
          `Path to profitability validation under the proposed ${businessModel} pricing model`,
          `Execution runway constraints if FDA or compliance schedules slip`
        ],
        missingInformation: [
          `Detailed Bottom-Up TAM/SAM calculations`,
          `Customer Lifetime Value (LTV) estimates`,
          `Direct competitor comparison matrix showing feature gaps`
        ],
        actionableImprovements: [
          `Refine pricing parameters to boost margins`,
          `Include co-selling validation channels to lower CAC`,
          `Define concrete milestone achievements map for the next 18 months`
        ],
        recommendedChanges: [
          `Add validation slides showing letters of intent (LOIs) or pilot signups`,
          `Quantify the competitive advantage using a feature comparison grid`,
          `Verify that financial projections align exactly with the ${fundingRequirement} ask`
        ],
        // Improved fields for mentor pitch rewrites
        weakSentences: [
          `"${userAns.slice(0, 80)}${userAns.length > 80 ? '...' : ''}"`,
          `"We will get customers through marketing."`
        ],
        rewrittenAnswers: [
          `"We target B2B ${industry} software vendors directly through hardware bundling partnerships, aiming for a CAC of $50, which is highly achievable under our OEM model."`,
          `"We will acquire our first 1,000 customers by leveraging 20 partner university nodes and campus ambassadors, keeping early stage CAC below $1.50 per user."`
        ]
      };

      return res.json({
        success: true,
        completed: true,
        scorecard: {
          overallScore,
          breakdown,
          finalOutput
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get AI Due Diligence Report
// @route GET /api/v1/ai/due-diligence/:applicationId
// @access Private
exports.getDueDiligence = async (req, res, next) => {
  try {
    const { applicationId } = req.params;
    let application;
    let startup;

    if (getIsConnected()) {
      const Application = require('../models/Application');
      application = await Application.findById(applicationId).populate('startupId');
      startup = application?.startupId;
    } else {
      const mockDb = getMockDb();
      application = mockDb.applications.find(a => a._id === applicationId || a.id === applicationId);
      if (application) {
        startup = mockDb.startupProfiles.find(s => s._id === application.startupId || s.id === application.startupId);
      }
    }

    const template = getIndustryTemplate(startup || { industry: 'AI/ML' });

    return res.json({
      success: true,
      report: {
        applicationId,
        businessSummary: template.dueDiligence.businessSummary,
        market: template.dueDiligence.market,
        strengths: template.strengths.map(s => s.title),
        weaknesses: template.weaknesses.map(w => w.title),
        risks: template.dueDiligence.risks,
        financialReadiness: template.dueDiligence.financialReadiness,
        investmentPotential: template.dueDiligence.investmentPotential,
        recommendation: "Shortlist & invite founder to partner briefing.",
        suggestedQuestions: template.questions
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get Government Schemes
// @route GET /api/v1/ai/schemes/:startupId
// @access Public
exports.getSchemes = async (req, res, next) => {
  try {
    const { startupId } = req.params;
    let startup;
    if (getIsConnected()) {
      startup = await StartupProfile.findById(startupId);
    } else {
      const mockDb = getMockDb();
      startup = mockDb.startupProfiles.find(s => s._id === startupId || s.id === startupId);
    }

    const template = getIndustryTemplate(startup || { industry: 'AI/ML' });
    const schemes = template.schemes;
    return res.json({ success: true, schemes });
  } catch (error) {
    next(error);
  }
};
