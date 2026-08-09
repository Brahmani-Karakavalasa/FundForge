import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { Modal } from '../components/common/Modal';
import {
  Sparkles,
  Rocket,
  TrendingUp,
  Target,
  Users,
  Compass,
  PlusCircle,
  FileCheck,
  CheckCircle2,
  X,
  ArrowRight,
  ShieldCheck,
  Zap,
  Award,
  AlertTriangle,
  FolderOpen,
  Layers,
  HelpCircle,
  FileText
} from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Platform wide data
  const [startups, setStartups] = useState([]);
  const [requirements, setRequirements] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // AI report & roadmap dynamic states
  const [report, setReport] = useState(null);
  const [roadmap, setRoadmap] = useState(null);

  // Founder Dashboard specific state
  const [activeDnaBase, setActiveDnaBase] = useState(null);

  // Investor Dashboard specific state
  const [investorLensTab, setInvestorLensTab] = useState('red-flags');
  const [compareStartupsOpen, setCompareStartupsOpen] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState([]);
  const [activePipelineCategory, setActivePipelineCategory] = useState('Shortlisted');

  // Load platform-wide data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [startupsRes, reqsRes, appsRes] = await Promise.all([
          axios.get('/api/v1/startups'),
          axios.get('/api/v1/requirements'),
          axios.get('/api/v1/applications')
        ]);
        if (startupsRes.data.success) {
          setStartups(startupsRes.data.startups);
        }
        if (reqsRes.data.success) {
          setRequirements(reqsRes.data.requirements);
        }
        if (appsRes.data.success) {
          setApplications(appsRes.data.applications);
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const isFounder = user?.role === 'founder';

  // Select target startup belonging to logged in founder
  const myStartup = startups.find(s => s.founderId === user?._id || s.founderId === user?.id) || startups[0];

  // Fetch AI Evaluation and Roadmap for this startup
  useEffect(() => {
    if (myStartup) {
      const fetchAiData = async () => {
        try {
          const [reportRes, roadmapRes] = await Promise.all([
            axios.get(`/api/v1/ai/evaluation/${myStartup._id || myStartup.id}`),
            axios.get(`/api/v1/ai/roadmap/${myStartup._id || myStartup.id}`)
          ]);
          if (reportRes.data.success) setReport(reportRes.data.report);
          if (roadmapRes.data.success) setRoadmap(roadmapRes.data.roadmap);
        } catch (err) {
          console.log('No evaluation report generated yet for this startup.');
        }
      };
      fetchAiData();
    }
  }, [myStartup]);

  // Toggle startup selection for comparison
  const handleToggleCompare = (startupId) => {
    if (selectedForCompare.includes(startupId)) {
      setSelectedForCompare(prev => prev.filter(id => id !== startupId));
    } else {
      if (selectedForCompare.length >= 3) return; // Cap at 3
      setSelectedForCompare(prev => [...prev, startupId]);
    }
  };

  // Update application status from Investor CRM pipeline
  const handleUpdateAppStatus = async (appId, newStatus) => {
    try {
      const res = await axios.put(`/api/v1/applications/${appId}`, { status: newStatus });
      if (res.data.success) {
        setApplications(prev => prev.map(a => a._id === appId ? { ...a, status: newStatus } : a));
      }
    } catch (err) {
      console.error('Failed to update application status:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] pt-32 px-6 max-w-7xl mx-auto">
        <SkeletonLoader count={3} />
      </div>
    );
  }

  // ========================================================
  // RENDER FOUNDER COMMAND CENTER (Dashboard - Light Mode)
  // ========================================================
  if (isFounder) {
    if (!myStartup) {
      // Empty state when no startup has been created yet
      return (
        <div className="theme-founder min-h-screen pt-28 pb-20 px-6 max-w-4xl mx-auto flex items-center justify-center">
          <Card className="founder-panel p-12 text-center space-y-6 max-w-md mx-auto">
            <div className="w-16 h-16 bg-[#3B82F6]/10 border border-[#3B82F6]/20 rounded-2xl flex items-center justify-center text-[#3B82F6] mx-auto">
              <Rocket className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#0F172A]">No Startup Registered</h3>
            <p className="text-xs text-[#334155] leading-relaxed">
              Create your startup profile to unlock our dynamic readiness evaluation scoring, AIObjections simulations, and matching investor mandates.
            </p>
            <Button variant="primary" size="lg" icon={PlusCircle} onClick={() => navigate('/startups/new')}>
              Create Startup
            </Button>
          </Card>
        </div>
      );
    }

    const readinessScore = myStartup.fundingReadiness || 45;
    const isMedTech = myStartup.industry === 'MedTech';

    // Tailor DNA bases dynamically to startup's industry
    const dnaBases = [
      { name: 'Core Innovation', score: myStartup.techStack ? 70 + myStartup.techStack.length * 4 : 75, details: `Unique positioning in ${myStartup.industry} sector.` },
      { name: 'Market Moat', score: myStartup.achievements ? 65 + myStartup.achievements.length * 8 : 70, details: `Traction verified across target segments.` },
      { name: 'Business Mechanics', score: myStartup.businessModel ? 85 : 50, details: `Validates B2B scale viability.` },
      { name: 'Team Alignment', score: myStartup.teamMembers ? 60 + myStartup.teamMembers.length * 10 : 60, details: 'Technical expertise validation.' }
    ];

    // Filter opportunity matches based on industry
    const matchingOpportunities = requirements.filter(
      r => r.industry?.toLowerCase() === myStartup.industry?.toLowerCase()
    );

    // Filter applications filed by founder
    const myApplications = applications.filter(
      a => a.founderId === user?._id || a.founderId === user?.id
    );

    // Compute XP level
    const currentLevel = Math.floor(readinessScore / 10) || 1;
    const nextLevelXp = (currentLevel + 1) * 10;

    return (
      <div className="theme-founder min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-8 text-left">
        
        {/* Curved Header Welcome Hero - Light SaaS style (§5) */}
        <div className="founder-panel p-8 rounded-[24px] relative overflow-hidden bg-white border border-[#E2E8F0] shadow-sm">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            <div className="text-left space-y-4 max-w-2xl">
              <span className="text-xs font-mono font-bold text-[#3B82F6] uppercase tracking-wider">Dashboard</span>
              <h1 className="text-4xl font-extrabold text-[#0F172A] leading-tight tracking-tight">
                Good Morning, {user?.name || 'Founder'}! 👋 <br />
                <span className="text-gradient">Welcome back to {myStartup.name}.</span>
              </h1>
              <p className="text-xs text-[#334155] leading-relaxed max-w-xl">
                Dynamic score evaluation updated. Fix profile gaps to make your startup highly investable.
              </p>
              
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button variant="primary" size="md" icon={Sparkles} onClick={() => navigate(`/ai/evaluation/${myStartup._id || myStartup.id}`)}>
                  Analyze Startup
                </Button>
                <Button variant="secondary" size="md" icon={PlusCircle} onClick={() => navigate('/startups/new')}>
                  Create Startup
                </Button>
              </div>
            </div>

            {/* Circular Orbit Progress Ring - Dynamic scoring (§2) */}
            <div className="relative flex items-center justify-center w-56 h-56 shrink-0">
              <svg className="w-full h-full transform -rotate-90 overflow-visible" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#F1F5F9" strokeWidth="4" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#3B82F6" strokeWidth="4" strokeDasharray="264" strokeDashoffset={264 - (264 * readinessScore) / 100} className="transition-all duration-1000" />
                <circle cx="50" cy="50" r="34" fill="none" stroke="#E2E8F0" strokeWidth="2" />
                <circle cx="50" cy="50" r="34" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="213" strokeDashoffset={213 - (213 * (readinessScore - 10)) / 100} opacity="0.6" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-[#0F172A]">{readinessScore}%</span>
                <span className="text-[10px] text-[#334155] uppercase tracking-wider font-semibold">Readiness</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic score explanation and Mentor tips (§6) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Dynamic Score explanation */}
          <Card className="founder-panel p-6 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] text-[#334155] uppercase font-mono">Dynamic Score Reason</span>
              <h3 className="text-sm font-bold text-[#0F172A]">Why it changed</h3>
              <p className="text-[11px] text-[#334155] leading-relaxed italic">
                "{myStartup.scoreExplanation || 'Set up core financials and achievements to raise evaluation score.'}"
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex justify-between text-[10px] text-[#334155] font-mono">
              <span>Level {currentLevel} Startup</span>
              <span>Target: {nextLevelXp}%</span>
            </div>
          </Card>

          {/* AI Mentor Tip */}
          <Card className="founder-panel p-6 md:col-span-2 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] font-bold text-base shrink-0 border border-[#3B82F6]/20">
              AI
            </div>
            <div className="space-y-1.5 text-left">
              <h4 className="text-xs font-mono text-[#3B82F6] uppercase font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Mentor Advice
              </h4>
              <h5 className="text-xs font-bold text-[#0F172A]">Today's Goal: Complete Pitch Practice objection handling</h5>
              <p className="text-[11px] text-[#334155] leading-relaxed">
                "Obtaining high scores on simulated objections increases investor confidence metrics. Practice answering key funding requirements today."
              </p>
            </div>
          </Card>
        </div>

        {/* Dashboard Grid of meaningful cards (§4, §8) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            
            {/* Meaningful Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Card 1: Funding Readiness */}
              <Card className="founder-panel p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-[#3B82F6]" />
                    <h4 className="text-xs font-mono uppercase text-[#334155] tracking-wider">Funding Readiness</h4>
                  </div>
                  <span className="text-3xl font-black text-[#0F172A] block">{readinessScore}%</span>
                  <p className="text-[11px] text-[#334155] leading-relaxed">
                    {readinessScore >= 80 
                      ? "Your startup is almost ready for investors. Highlight traction indicators." 
                      : "Complete missing financial fields to increase your funding compatibility."}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#E2E8F0]">
                  <Button variant="ghost" size="sm" className="w-full justify-between" onClick={() => navigate(`/ai/evaluation/${myStartup._id || myStartup.id}`)}>
                    <span>View Report</span>
                    <ArrowRight className="w-4 h-4 text-[#3B82F6]" />
                  </Button>
                </div>
              </Card>

              {/* Card 2: AI Recommendations */}
              <Card className="founder-panel p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#10B981]" />
                    <h4 className="text-xs font-mono uppercase text-[#334155] tracking-wider">AI Recommendation</h4>
                  </div>
                  <span className="text-xs font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/20 inline-block">
                    {report ? `${report.weaknesses?.length || 2} Gaps Found` : 'Evaluation Pending'}
                  </span>
                  <p className="text-[11px] text-[#334155] leading-relaxed">
                    {report ? report.summary : "No AI report has been generated. Run an evaluation audit of your startup details."}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#E2E8F0]">
                  <Button variant="ghost" size="sm" className="w-full justify-between" onClick={() => navigate(`/ai/roadmap/${myStartup._id || myStartup.id}`)}>
                    <span>Growth Roadmap</span>
                    <ArrowRight className="w-4 h-4 text-[#3B82F6]" />
                  </Button>
                </div>
              </Card>
            </div>

            {/* Interactive DNA Strand Card (§8) */}
            <Card className="founder-panel p-6">
              <h3 className="text-base font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#3B82F6]" /> Startup DNA Matrix
              </h3>
              <p className="text-[11px] text-[#334155] mb-6 leading-relaxed">
                Hover over the active nucleotide intersections to isolate readiness metrics and structural moats.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-8 justify-around">
                <div className="w-64 h-24 relative flex items-center justify-center bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] py-2">
                  <svg viewBox="0 0 200 60" className="w-full h-full overflow-visible">
                    <path d="M 10 30 Q 50 10 100 30 T 190 30" fill="none" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="3" />
                    <path d="M 10 30 Q 50 50 100 30 T 190 30" fill="none" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="3" />
                    
                    {[20, 60, 100, 140, 180].map((x, idx) => {
                      const y1 = 30 + Math.sin((x / 180) * Math.PI * 2) * 15;
                      const y2 = 30 - Math.sin((x / 180) * Math.PI * 2) * 15;
                      const isHovered = activeDnaBase === idx;

                      return (
                        <g key={idx} className="cursor-pointer group" onMouseEnter={() => setActiveDnaBase(idx)} onMouseLeave={() => setActiveDnaBase(null)}>
                          <line x1={x} y1={y1} x2={x} y2={y2} stroke={isHovered ? '#3B82F6' : '#CBD5E1'} strokeWidth={isHovered ? 3 : 1.5} />
                          <circle cx={x} cy={y1} r={isHovered ? 5 : 4} fill="#3B82F6" />
                          <circle cx={x} cy={y2} r={isHovered ? 5 : 4} fill="#10B981" />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="flex-1 text-left bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-1.5 min-h-[100px] flex flex-col justify-center">
                  {activeDnaBase !== null ? (
                    <>
                      <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">{dnaBases[activeDnaBase]?.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#10B981]">{dnaBases[activeDnaBase]?.score}% Fit</span>
                      </div>
                      <p className="text-[11px] text-[#334155]">{dnaBases[activeDnaBase]?.details}</p>
                    </>
                  ) : (
                    <p className="text-[11px] text-[#334155] italic">
                      Hover over the DNA node intersections to extract explainable readiness matrices.
                    </p>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Investor Match opportunity & tracker sidebar */}
          <div className="space-y-8">
            
            {/* Investor Opportunity Matches (§5) */}
            <Card className="founder-panel p-6">
              <h3 className="text-sm font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#3B82F6]" /> Investor Matches
              </h3>
              
              {matchingOpportunities.length === 0 ? (
                <div className="text-center py-6 text-xs text-[#334155] italic">
                  No active mandates match your industry yet. Update settings to check matches.
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] text-[#334155] font-mono">
                    <span>MATCHED MANDATES:</span>
                    <span className="font-bold text-[#3B82F6]">{matchingOpportunities.length} opportunities</span>
                  </div>
                  {matchingOpportunities.slice(0, 2).map((opp) => (
                    <div key={opp._id || opp.id} className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-left space-y-2">
                      <h4 className="text-xs font-bold text-[#0F172A] line-clamp-1">{opp.title}</h4>
                      <p className="text-[10px] text-[#334155] line-clamp-2">{opp.description}</p>
                      <div className="flex justify-between items-center text-[9px] text-[#334155] font-mono pt-1">
                        <span className="font-bold text-[#10B981]">USD {opp.budget?.min?.toLocaleString()} Min</span>
                        <Button variant="ghost" size="sm" className="px-1.5 py-0.5 h-6 text-[9px]" onClick={() => navigate('/marketplace/opportunities')}>
                          Find Investors
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Application Tracker Status */}
            <Card className="founder-panel p-6">
              <h3 className="text-sm font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-[#3B82F6]" /> Application Pipeline
              </h3>
              
              {myApplications.length === 0 ? (
                <div className="text-center py-6 text-xs text-[#334155] italic">
                  No active funding applications submitted yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {myApplications.map((app) => (
                    <div key={app._id || app.id} className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#334155] uppercase font-mono block">App ID: {app._id?.slice(-6) || app.id?.slice(-6)}</span>
                        <span className="text-xs font-bold text-[#0F172A]">Horizon Capital VC</span>
                      </div>
                      
                      <Badge variant={app.status === 'Shortlisted' ? 'success' : 'ai'}>
                        {app.status}
                      </Badge>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-[#E2E8F0] mt-2">
                    <Button variant="ghost" size="sm" className="w-full justify-between" onClick={() => navigate('/applications')}>
                      <span>Open Application Tracker</span>
                      <ArrowRight className="w-4 h-4 text-[#3B82F6]" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>

          </div>
        </div>
      </div>
    );
  }

  // ========================================================
  // RENDER INVESTMENT INTELLIGENCE CENTER (Investor - Dark Mode)
  // ========================================================
  const aiPicks = startups.filter(s => s.fundingReadiness >= 80);
  const trending = startups.filter(s => s.fundingReadiness >= 75);

  const activeApplications = applications.filter(a => a.status === activePipelineCategory);

  return (
    <div className="theme-investor min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 text-left">
      
      {/* Bold Welcome Hero - Dark Slate Fintech style (§5) */}
      <div className="investor-panel p-8 rounded-[16px] relative overflow-hidden bg-[#1F2937] border border-[#374151]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-[10px] font-mono text-[#10B981] uppercase tracking-widest font-bold">Encrypted Deal-Flow Stream</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight font-mono">
              Welcome back, {user?.name || 'Partner'} 👋
            </h1>
            <p className="text-xs text-[#9CA3AF] max-w-xl leading-relaxed">
              ForgeAI has analyzed profile details. Sourcing 10 dynamic opportunities matching preferred parameters.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              className="bg-[#1F2937] border-[#374151] hover:bg-[#374151] text-white"
              icon={Compass}
              onClick={() => setCompareStartupsOpen(true)}
            >
              Compare Startups ({selectedForCompare.length})
            </Button>
          </div>
        </div>
      </div>

      {/* Discovery Reels (Netflix-style horizontal scrolls) (§1) */}
      <div className="space-y-8">
        
        {/* Reel 1: AI Recommended Startups */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#10B981] font-bold">⭐ Recommended Investments</h3>
          <div className="flex items-stretch gap-6 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin">
            {aiPicks.map((startup) => {
              const isSelected = selectedForCompare.includes(startup._id || startup.id);
              return (
                <div
                  key={startup._id || startup.id}
                  className="w-80 shrink-0 snap-start bg-[#1F2937] border border-[#374151] hover:border-[#10B981]/50 p-6 flex flex-col justify-between transition-all rounded-xl"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-0.5 bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 rounded text-[9px] font-mono font-bold uppercase">
                        {startup.stage}
                      </span>
                      <span className="text-xs font-mono font-extrabold text-[#10B981]">
                        {startup.fundingReadiness}% Fit
                      </span>
                    </div>

                    <div onClick={() => navigate(`/startups/${startup._id || startup.id}`)} className="cursor-pointer">
                      <h4 className="text-sm font-bold text-white uppercase tracking-tight hover:underline">{startup.name}</h4>
                      <p className="text-[11px] text-[#9CA3AF] line-clamp-3 mt-1.5 leading-relaxed">{startup.tagline}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#374151] mt-6 flex justify-between items-center text-[10px] font-mono">
                    <button
                      onClick={() => handleToggleCompare(startup._id || startup.id)}
                      className={`px-2 py-1 border text-[9px] font-bold rounded ${
                        isSelected 
                          ? 'bg-[#10B981]/20 border-[#10B981] text-white' 
                          : 'border-[#374151] text-[#9CA3AF] hover:border-white/20'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Compare'}
                    </button>
                    <span className="font-bold text-white">${(startup.fundingRequired || 500000).toLocaleString()} USD</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reel 2: Trending Startups */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#9CA3AF] font-bold">🚀 Trending Startups</h3>
          <div className="flex items-stretch gap-6 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin">
            {trending.map((startup) => (
              <div
                key={startup._id || startup.id}
                onClick={() => navigate(`/startups/${startup._id || startup.id}`)}
                className="w-80 shrink-0 snap-start bg-[#1F2937] border border-[#374151] hover:border-[#10B981]/50 p-6 flex flex-col justify-between cursor-pointer rounded-xl transition-all"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="px-2 py-0.5 bg-white/5 text-[#9CA3AF] border border-white/10 rounded text-[9px] font-mono">
                      {startup.stage}
                    </span>
                    <span className="text-xs font-mono font-extrabold text-[#10B981]">
                      {startup.fundingReadiness}% Fit
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-tight">{startup.name}</h4>
                    <p className="text-[11px] text-[#9CA3AF] line-clamp-3 mt-1.5 leading-relaxed">{startup.tagline}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#374151] mt-6 flex justify-between items-center text-[10px] font-mono">
                  <span className="text-[#9CA3AF]">{startup.industry}</span>
                  <span className="font-bold text-white">${(startup.fundingRequired || 500000).toLocaleString()} USD</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Split Grid: Investment Opportunities Radar & CRM Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Funding Pipeline CRM Column (§10) */}
        <div className="lg:col-span-2 bg-[#1F2937] border border-[#374151] p-6 rounded-xl space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#10B981] font-bold pb-2 border-b border-[#374151]">Funding Pipeline</h3>
          
          <div className="flex border-b border-[#374151] text-xs font-mono">
            {['AI Screening', 'Shortlisted', 'Approved', 'Rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActivePipelineCategory(tab)}
                className={`px-4 py-2 border-b-2 -mb-[1px] ${
                  activePipelineCategory === tab 
                    ? 'border-[#10B981] text-[#10B981] font-bold' 
                    : 'border-transparent text-[#9CA3AF] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            {activeApplications.length === 0 ? (
              <div className="text-center py-8 text-xs text-[#9CA3AF] italic">
                No active applications in {activePipelineCategory} stage.
              </div>
            ) : (
              activeApplications.map((app) => {
                const s = startups.find(item => item._id === app.startupId || item.id === app.startupId) || {
                  name: 'Dynamic Startup',
                  industry: 'AI/ML',
                  fundingReadiness: 78
                };
                return (
                  <div
                    key={app._id || app.id}
                    className="p-4 bg-[#111827] border border-[#374151] flex items-center justify-between rounded-xl hover:border-white/20 transition-all"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono text-[#9CA3AF]">{s.industry}</span>
                      <h4 className="text-xs font-bold text-white uppercase">{s.name}</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-[#10B981]">{s.fundingReadiness}% Fit</span>
                      
                      <div className="flex items-center gap-2">
                        {app.status === 'AI Screening' && (
                          <Button variant="secondary" size="sm" className="h-7 text-[10px]" onClick={() => handleUpdateAppStatus(app._id || app.id, 'Shortlisted')}>
                            Shortlist
                          </Button>
                        )}
                        {app.status === 'Shortlisted' && (
                          <>
                            <Button variant="primary" size="sm" className="h-7 text-[10px] bg-[#10B981] hover:bg-[#059669] text-white" onClick={() => handleUpdateAppStatus(app._id || app.id, 'Approved')}>
                              Approve
                            </Button>
                            <Button variant="ghost" size="sm" className="h-7 text-[10px] text-[#EF4444] hover:bg-rose-500/10" onClick={() => handleUpdateAppStatus(app._id || app.id, 'Rejected')}>
                              Reject
                            </Button>
                          </>
                        )}
                        <Button variant="ghost" size="sm" className="h-7 text-[10px] text-white border border-[#374151] hover:bg-[#374151]" onClick={() => navigate(`/startups/${s._id || s.id}`)}>
                          Analyze Startup
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Investment Opportunities Radar sweep panel (§2) */}
        <div className="bg-[#1F2937] border border-[#374151] p-6 rounded-xl space-y-6">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#10B981] font-bold pb-2 border-b border-[#374151]">Investment Opportunities</h3>
          
          <div className="relative flex items-center justify-center py-4 bg-[#111827]/40 border border-[#374151]/50 rounded-xl">
            <div className="w-40 h-40 rounded-full border border-[#10B981]/20 flex items-center justify-center relative">
              <div className="w-28 h-28 rounded-full border border-[#10B981]/15 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-[#10B981]/10 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />
                </div>
              </div>
              <div className="absolute inset-0 rounded-full border border-transparent border-t-[#10B981]/30 animate-spin" style={{ animationDuration: '4s' }} />
              
              {startups.slice(0, 5).map((s, index) => {
                const positions = [
                  { top: '25%', left: '30%' },
                  { top: '65%', left: '75%' },
                  { top: '35%', left: '70%' },
                  { top: '70%', left: '20%' },
                  { top: '15%', left: '60%' }
                ];
                return (
                  <div
                    key={index}
                    onClick={() => navigate(`/startups/${s._id || s.id}`)}
                    className="absolute w-2.5 h-2.5 rounded-full bg-[#10B981] cursor-pointer hover:scale-150 transition-transform"
                    style={positions[index]}
                    title={s.name}
                  />
                );
              })}
            </div>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between py-1 border-b border-[#374151]/50 font-mono">
              <span className="text-[#9CA3AF]">Total Verified Deal-Flow:</span>
              <span className="font-bold text-white">{startups.length} startups</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#374151]/50 font-mono">
              <span className="text-[#9CA3AF]">Matched Opportunities:</span>
              <span className="font-bold text-[#10B981]">{requirements.length} mandates</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Analysis Tab Panel (§4) */}
      <Card className="bg-[#1F2937] border-[#374151]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#374151] p-6 gap-4">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#10B981] font-bold">🔍 AI Analysis Diagnostic Panel</h3>
            <p className="text-[11px] text-[#9CA3AF] mt-0.5">Toggle filters to evaluate Red Flags and compliance gaps instantly.</p>
          </div>
          
          <div className="flex border border-[#374151] rounded bg-[#111827] p-0.5 text-xs font-mono">
            {['red-flags', 'gaps', 'opportunities'].map((tab) => (
              <button
                key={tab}
                onClick={() => setInvestorLensTab(tab)}
                className={`px-3 py-1 uppercase rounded text-[10px] ${
                  investorLensTab === tab 
                    ? 'bg-[#10B981]/20 text-[#10B981] font-bold' 
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {investorLensTab === 'red-flags' && (
            <div className="space-y-4">
              <div className="p-4 bg-rose-500/5 border border-rose-500/10 flex items-start gap-3 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-[#EF4444] shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase">Regulatory Submission Timeline Buffer Gaps</h4>
                  <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                    Startups lacking multi-year cash flow projections modeling regulatory pre-submission buffer scenarios. Recommended cash buffer addition: $250k.
                  </p>
                </div>
              </div>
            </div>
          )}

          {investorLensTab === 'gaps' && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-500/5 border border-amber-500/10 flex items-start gap-3 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase">Security Audit Attestations Pending</h4>
                  <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                    Venture security parameters are unverified. Cloud container logs require attestation before scaling pilot accounts.
                  </p>
                </div>
              </div>
            </div>
          )}

          {investorLensTab === 'opportunities' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 flex items-start gap-3 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase">Strong OEM Integration Co-selling Potential</h4>
                  <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                    Automations bypass direct sales procurement loops when integrated directly via enterprise equipment OEMs.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Compare Startups Modal (§5) */}
      <Modal isOpen={compareStartupsOpen} onClose={() => setCompareStartupsOpen(false)} title="Startup Compare Deck">
        {selectedForCompare.length === 0 ? (
          <div className="text-center py-8 text-xs text-[#9CA3AF]">
            No startups selected. Click "Compare" on the discovery reels to add.
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              {selectedForCompare.map((id) => {
                const s = startups.find(item => item._id === id || item.id === id);
                if (!s) return null;
                return (
                  <div key={id} className="p-4 bg-[#1F2937] border border-[#374151] space-y-4 relative rounded-xl">
                    <button
                      onClick={() => handleToggleCompare(id)}
                      className="absolute top-2 right-2 text-[#9CA3AF] hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase">{s.name}</h4>
                      <span className="text-[10px] text-[#10B981]">{s.stage} Stage</span>
                    </div>

                    <div className="space-y-2 border-t border-[#374151] pt-2">
                      <div className="flex justify-between">
                        <span>Readiness:</span>
                        <span className="font-bold text-[#10B981]">{s.fundingReadiness}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Check Size:</span>
                        <span className="font-bold text-white">${(s.fundingRequired || 500000).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Moat Quality:</span>
                        <span className="font-bold text-white">High Defensibility</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="flex justify-end pt-4 border-t border-[#374151]">
              <Button variant="secondary" onClick={() => setCompareStartupsOpen(false)}>Close Compare Panel</Button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};
