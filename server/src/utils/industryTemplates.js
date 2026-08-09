// Tailored templates for different startup industries to avoid hardcoded oncology/FDA parameters
const getIndustryTemplate = (startup) => {
  const name = startup.name || 'Your Startup';
  const industry = startup.industry || 'AI/ML';
  const stage = startup.stage || 'MVP';
  const problem = startup.problemStatement || 'Market inefficiencies';
  const solution = startup.solution || 'Our specialized software solution';

  // Fallbacks if industry is not matched
  const templates = {
    MedTech: {
      swot: {
        strengths: ["Highly defensible medical diagnostic precision", "Strong clinical research alignment"],
        weaknesses: ["FDA clearance process buffer gaps", "Small early marketing footprint"],
        opportunities: ["Explosion in oncology workflow automation", "State grants for non-dilutive seed capital"],
        threats: ["Hyperscaler healthcare cloud security changes", "Intellectual property copycat risk"]
      },
      objections: [
        { objection: "B2B Hospital procurement cycles average 9-14 months, leading to high capital burn rates.", mitigation: "Bypass direct hospital queues by bundling/co-selling with medical device OEMs.", probability: 78 },
        { objection: "Lack of commercial pipeline scaling experience within the technical leadership team.", mitigation: "Onboard a dedicated VP of Healthcare Enterprise Sales with local network experience.", probability: 65 }
      ],
      strengths: [
        { title: "Proprietary Diagnostic AI Accuracy", reason: "Advanced computer vision algorithms built on local medical data.", evidence: "Active clinical validation pilots." },
        { title: "Validated Clinical Need", reason: "Addresses high staff burnout and diagnostic backlogs.", evidence: startup.problemStatement }
      ],
      weaknesses: [
        { title: "Regulatory Pathway Sensitivity", reason: "Timeline depends on FDA clearance approval cycles.", evidence: "Early clinical review stage.", improvementAdvice: "Add a 3-year scenario buffer table in pitch deck." }
      ],
      nextSteps: [
        { step: "Prepare FDA pre-submission review documents", timeframe: "Week 1" },
        { step: "Secure clinical research test agreement extension", timeframe: "Week 2" }
      ],
      strategy: "Targeting non-dilutive government MedTech grants alongside seed VC rounds to preserve equity.",
      summary: `${name} is a high-conviction MedTech venture. The underlying technology shows extreme defensibility, with clear pilot validation. FDA approval pathways remain the primary execution checkpoint.`,
      questions: [
        "Why should investors trust your diagnostic accuracy parameters today?",
        "How do you plan to bypass long hospital procurement cycles?",
        "What is your target FDA clearance submission schedule?"
      ],
      dueDiligence: {
        market: "Addressing an $18.4 Billion medical imaging AI market with strong B2B clinical pilot validation.",
        risks: ["Regulatory submission extensions", "Hardware interoperability hurdles"],
        financialReadiness: "Satisfactory initial runway; recommendation to secure 18-month burn rate buffer.",
        investmentPotential: "High. Strongly aligned with MedTech mandate targets."
      },
      schemes: [
        { id: 'gov_01', title: 'National Innovation MedTech Grant', provider: 'Department of Science & Tech', amount: '$250,000 (Non-dilutive)', eligibility: 'Early-stage medical diagnostic software with hospital pilot partnerships.', deadline: '2026-11-15', source: 'Official Govt Portal', confidence: 95, whyRecommended: 'Matches MedTech industry classification, MVP stage, and active clinical pilots.' },
        { id: 'gov_02', title: 'DeepTech Startup Scaleup Scheme', provider: 'Innovation Agency India', amount: '$150,000', eligibility: 'Incorporated companies working on proprietary ML/AI diagnostics.', deadline: '2026-10-05', source: 'National Startup Hub', confidence: 91, whyRecommended: 'Aligned with deep learning medical segment and active IP patenting roadmap.' }
      ]
    },
    FinTech: {
      swot: {
        strengths: ["Highly secure ledger auditing protocols", "Instant transactional clearing speed"],
        weaknesses: ["Capital adequacy requirements", "High client acquisition cost"],
        opportunities: ["Expansion in cross-border trade settlements", "Integration with state API systems"],
        threats: ["Rapid banking regulation amendments", "Alternative platform competition"]
      },
      objections: [
        { objection: "Financial licensing requirements can stall deployment schedules.", mitigation: "Form licensing partnerships with established sponsor banks.", probability: 82 },
        { objection: "Cybersecurity attack exposure on real-time transaction nodes.", mitigation: "Implement end-to-end zero-trust encryption and continuous auditing.", probability: 74 }
      ],
      strengths: [
        { title: "Proprietary Transaction Audit Moat", reason: "Advanced ledger validation matching enterprise throughput.", evidence: "Transaction logs match latency targets." },
        { title: "Low Fees Advantage", reason: "Bypasses legacy clearinghouses to lower merchant expense.", evidence: startup.problemStatement }
      ],
      weaknesses: [
        { title: "Customer Acquisition Friction", reason: "Requires high initial credibility to secure corporate pilots.", evidence: "Early stage pipeline.", improvementAdvice: "Form reseller alliances with regional merchant aggregators." }
      ],
      nextSteps: [
        { step: "Finalize banking partnership contract draft", timeframe: "Week 1" },
        { step: "Complete state regulatory sandbox application", timeframe: "Week 2" }
      ],
      strategy: "Leveraging transactional partnerships with sponsor banks to launch early sandbox operations.",
      summary: `${name} is a high-speed FinTech venture. The underlying ledger system solves clearing latency, with clear corporate pilots. Licensing and compliance checks remain the primary path.`,
      questions: [
        "How will you navigate local financial licensing requirements?",
        "What is your strategy to lower customer acquisition costs?",
        "Which sponsor banks have you signed letters of intent with?"
      ],
      dueDiligence: {
        market: "Addressing a $310 Billion transaction clearing and infrastructure market.",
        risks: ["Regulatory policy changes", "Security vulnerability updates"],
        financialReadiness: "High transactional margin potential; recommended to secure compliance capital buffer.",
        investmentPotential: "Excellent. Strong product-market fit indications."
      },
      schemes: [
        { id: 'gov_03', title: 'National FinTech Acceleration Fund', provider: 'Ministry of Finance', amount: '$200,000 (Grant)', eligibility: 'Early-stage fintech sandboxes utilizing state payments networks.', deadline: '2026-12-01', source: 'Ministry Portal', confidence: 94, whyRecommended: 'Matches FinTech industry classification and sandbox registration.' },
        { id: 'gov_04', title: 'Digital Payment Innovation Initiative', provider: 'Central Bank Union', amount: '$100,000', eligibility: 'Incorporated businesses improving cross-border settlement rails.', deadline: '2026-10-30', source: 'Central Bank Hub', confidence: 89, whyRecommended: 'Aligned with clearing latency reduction goals.' }
      ]
    },
    AI_ML: {
      swot: {
        strengths: ["Proprietary training data sets", "Low inference cost infrastructure design"],
        weaknesses: ["GPU supply chain constraints", "Fierce talent recruitment competition"],
        opportunities: ["Enterprise workflow automation integrations", "Niche sector fine-tuning services"],
        threats: ["Open source model advancements", "Evolving copyright compliance rules"]
      },
      objections: [
        { objection: "High compute and GPU infrastructure scaling burn rates.", mitigation: "Optimize model size and leverage custom fine-tuned local models rather than general APIs.", probability: 75 },
        { objection: "Risk of hyperscalers launching similar native tool upgrades.", mitigation: "Build deep workflow integrations directly inside client database silos.", probability: 68 }
      ],
      strengths: [
        { title: "Proprietary Dataset Advantage", reason: "Uses unique domain-specific historical logs.", evidence: "Custom model training scripts validated." },
        { title: "High Defensive Moat", reason: "Low inference cost architecture prevents quick copycats.", evidence: startup.problemStatement }
      ],
      weaknesses: [
        { title: "Compute Expense Risk", reason: "Early revenue margins are impacted by API usage fees.", evidence: "Initial server billing records.", improvementAdvice: "Transition to quantized small models deployed locally." }
      ],
      nextSteps: [
        { step: "Audit model inference overhead metrics", timeframe: "Week 1" },
        { step: "Complete enterprise workflow integration tests", timeframe: "Week 2" }
      ],
      strategy: "Leveraging custom dataset fine-tuning to deliver high margins and workflow defensive moats.",
      summary: `${name} is an advanced AI/ML platform. The technology uses quantized models to lower inference overhead, with high pilot retention. Defensibility relies on proprietary domain data.`,
      questions: [
        "What is your proprietary dataset acquisition strategy?",
        "How do you plan to manage GPU server compute costs at scale?",
        "Why won't a hyperscaler replicate your core features next month?"
      ],
      dueDiligence: {
        market: "Addressing a $190 Billion enterprise workflow automation and analytics market.",
        risks: ["GPU server shortages", "Hyperscaler pricing model updates"],
        financialReadiness: "Satisfactory early revenue potential; recommended to monitor token pricing models.",
        investmentPotential: "Very High. Scalable technology stack with unique data access."
      },
      schemes: [
        { id: 'gov_05', title: 'National Artificial Intelligence Mission', provider: 'Ministry of Electronics & IT', amount: '$300,000 (Non-dilutive)', eligibility: 'Startups developing proprietary AI algorithms and model training pipelines.', deadline: '2026-11-20', source: 'Govt Tech Hub', confidence: 96, whyRecommended: 'Matches AI/ML industry classification and custom quantized model roadmap.' },
        { id: 'gov_06', title: 'DeepTech Innovation Grant', provider: 'State Science Center', amount: '$150,000', eligibility: 'Incorporated businesses with local proprietary IP in AI automation.', deadline: '2026-10-15', source: 'State Portal', confidence: 92, whyRecommended: 'Aligned with workflow automation pipeline.' }
      ]
    }
  };

  // Safe fallback to general Tech template if the industry is not specifically defined
  const selectedTemplate = templates[industry] || templates.AI_ML;
  
  // Custom replacements to inject actual name
  return {
    ...selectedTemplate,
    summary: selectedTemplate.summary.replace('Target Startup', name),
    dueDiligence: {
      ...selectedTemplate.dueDiligence,
      businessSummary: `${name} is an early-stage ${industry} platform solving: ${problem.slice(0, 100)}...`,
      market: selectedTemplate.dueDiligence.market,
      strengths: selectedTemplate.strengths.map(s => s.title),
      weaknesses: selectedTemplate.weaknesses.map(w => w.title),
    }
  };
};

module.exports = { getIndustryTemplate };
