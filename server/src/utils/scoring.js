const calculateScoreAndExplanation = (startup) => {
  let score = 45; // Base score
  const explanations = ["Base profile validation set to 45."];

  // Stage weight
  const stageScores = { 'Idea': 5, 'Prototype': 15, 'MVP': 25, 'Revenue': 35, 'Growth': 45 };
  const stageVal = stageScores[startup.stage] || 5;
  score += stageVal;
  explanations.push(`Startup stage (${startup.stage}) adds +${stageVal} points.`);

  // Team size
  if (Array.isArray(startup.teamMembers) && startup.teamMembers.length > 0) {
    const teamVal = Math.min(15, startup.teamMembers.length * 5);
    score += teamVal;
    explanations.push(`Team size of ${startup.teamMembers.length} adds +${teamVal} points.`);
  }

  // Business & Revenue Model details
  if (startup.businessModel) {
    score += 5;
    explanations.push("Business model description adds +5 points.");
  }
  if (startup.revenueModel) {
    score += 5;
    explanations.push("Revenue model description adds +5 points.");
  }
  if (startup.targetMarket) {
    score += 5;
    explanations.push("Target market definition adds +5 points.");
  }
  if (startup.marketSize) {
    score += 5;
    explanations.push("Market size estimate adds +5 points.");
  }

  // Achievements
  if (Array.isArray(startup.achievements) && startup.achievements.length > 0) {
    const achVal = Math.min(10, startup.achievements.length * 5);
    score += achVal;
    explanations.push(`Documented achievements add +${achVal} points.`);
  }

  // Socials / URLs
  if (startup.website) {
    score += 3;
    explanations.push("Website URL adds +3 points.");
  }
  if (startup.github) {
    score += 3;
    explanations.push("GitHub link adds +3 points.");
  }
  if (startup.linkedin) {
    score += 3;
    explanations.push("LinkedIn company page adds +3 points.");
  }
  if (startup.pitchDeckUrl || startup.proposalUrl) {
    score += 6;
    explanations.push("Pitch deck / proposal documentation adds +6 points.");
  }

  return {
    score: Math.min(98, score),
    explanation: explanations.join(" ")
  };
};

module.exports = { calculateScoreAndExplanation };
