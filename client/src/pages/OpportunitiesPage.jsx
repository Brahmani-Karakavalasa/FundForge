import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Input } from '../components/common/Input';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { EmptyState } from '../components/common/EmptyState';
import { useAuth } from '../context/AuthContext';
import {
  Compass,
  Search,
  PlusCircle,
  ShieldCheck,
  Award,
  Globe,
  Briefcase,
  FileCheck,
  Building2,
  Calendar,
  Sparkles,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  Send,
  UserCheck,
  ClipboardList,
  MailCheck,
  TrendingUp,
  XCircle
} from 'lucide-react';

export const OpportunitiesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isFounder = user?.role === 'founder';

  // Dynamic default tab based on role
  const [activeTab, setActiveTab] = useState(isFounder ? 'find-investors' : 'discover-startups');

  // Platform datasets
  const [requirements, setRequirements] = useState([]);
  const [investors, setInvestors] = useState([]);
  const [startups, setStartups] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter
  const [search, setSearch] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');

  // Mandate post form state (Investor)
  const [formTitle, setFormTitle] = useState('AI/ML Scale Opportunity Fund');
  const [formDescription, setFormDescription] = useState('Sourcing high efficiency automation platforms.');
  const [formIndustry, setFormIndustry] = useState('AI/ML');
  const [formMinBudget, setFormMinBudget] = useState(250000);
  const [formMaxBudget, setFormMaxBudget] = useState(1500000);
  const [formStage, setFormStage] = useState('Seed, Series A');

  // Selected details modal state
  const [selectedApp, setSelectedApp] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [reqsRes, invsRes, startupsRes, appsRes] = await Promise.all([
        axios.get('/api/v1/requirements'),
        axios.get('/api/v1/investors'),
        axios.get('/api/v1/startups'),
        axios.get('/api/v1/applications')
      ]);

      if (reqsRes.data.success) setRequirements(reqsRes.data.requirements);
      if (invsRes.data.success) setInvestors(invsRes.data.investors || []);
      if (startupsRes.data.success) setStartups(startupsRes.data.startups || []);
      if (appsRes.data.success) {
        setApplications(appsRes.data.applications || []);
        if (appsRes.data.applications.length > 0) {
          setSelectedApp(appsRes.data.applications[0]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/v1/requirements', {
        title: formTitle,
        description: formDescription,
        industry: formIndustry,
        budget: { min: Number(formMinBudget), max: Number(formMaxBudget) },
        preferredStage: formStage.split(',').map(s => s.trim()),
        requiredTechnologies: ['React', 'Node.js'],
        deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString()
      });
      if (res.data.success) {
        setFormDescription('');
        loadData();
        setActiveTab('discover-startups');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePitchSubmit = async (invId, reqId) => {
    try {
      const myStartupRes = await axios.get('/api/v1/startups');
      const myStartup = myStartupRes.data.startups.find(s => s.founderId === user?._id || s.founderId === user?.id);
      
      if (!myStartup) {
        alert('Please create a Startup Profile first before pitching!');
        navigate('/startups/new');
        return;
      }

      const res = await axios.post('/api/v1/applications', {
        startupId: myStartup._id || myStartup.id,
        investorId: invId,
        requirementId: reqId || requirements[0]?._id || requirements[0]?.id
      });

      if (res.data.success) {
        alert('Pitch successfully submitted to Investor review queue! 🎉');
        loadData();
        setActiveTab('my-pitches');
      }
    } catch (err) {
      console.error(err);
      alert('You have already submitted an application to this Investor!');
    }
  };

  const handleStatusUpdate = async (appId, newStatus) => {
    try {
      const res = await axios.put(`/api/v1/applications/${appId}`, { status: newStatus });
      if (res.data.success) {
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filter lists based on Search & Chips
  const filteredInvestors = investors.filter(i => {
    const matchesSearch = i.name.toLowerCase().includes(search.toLowerCase()) ||
                          i.organization.toLowerCase().includes(search.toLowerCase());
    const matchesInd = selectedIndustry === 'All' || 
                       i.preferredIndustries?.some(ind => ind.toLowerCase() === selectedIndustry.toLowerCase());
    return matchesSearch && matchesInd;
  });

  const getAiCompatibility = (inv) => {
    let score = 75;
    const matches = ['Funds early-stage startups', 'Preferred region matches'];
    if (inv.preferredIndustries?.includes('AI/ML') || inv.preferredIndustries?.includes('SaaS')) {
      score += 15;
      matches.unshift('Interested in AI / SaaS innovation');
    } else {
      score += 7;
      matches.unshift(`Aligned with ${inv.preferredIndustries?.[0] || 'DeepTech'} mandate`);
    }
    return { score, matches };
  };

  const stages = ['Submitted', 'AI Screening', 'Investor Review', 'Shortlisted', 'Meeting Requested', 'Approved'];

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-7xl mx-auto space-y-8 text-left animate-in fade-in duration-300">
      
      {/* 1. Header Hero Panel */}
      <div className="investor-panel p-8 rounded-[20px] relative overflow-hidden bg-[#1F2937] border border-[#374151] shadow-2xl">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br from-[#3B82F6]/10 to-[#8B5CF6]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="space-y-3 relative z-10 max-w-3xl">
          <Badge variant="ai">Investor Marketplace</Badge>
          <h1 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
            {isFounder ? "Connect Founders With The Right Investors" : "Investor Workspace & Deal Intelligence"}
          </h1>
          <p className="text-xs text-[#CBD5E1] leading-relaxed max-w-2xl">
            {isFounder 
              ? "Discover active funding programs, check segment match diagnostics, track pitch applications, and connect directly with verified investment firms."
              : "Publish your investment requirement mandates, access pre-screened startup directory pipelines, and review received founder pitches with matching tools."}
          </p>
        </div>
      </div>

      {/* 2. Role-Based Navigation Tabs */}
      <div className="flex border-b border-[#374151] text-xs font-mono">
        {isFounder ? (
          <>
            <button
              onClick={() => setActiveTab('find-investors')}
              className={`px-6 py-2.5 border-b-2 -mb-[1px] transition-all uppercase font-bold ${
                activeTab === 'find-investors' ? 'border-[#3B82F6] text-[#3B82F6]' : 'border-transparent text-[#CBD5E1]'
              }`}
            >
              🔍 Find Investors
            </button>
            <button
              onClick={() => setActiveTab('my-pitches')}
              className={`px-6 py-2.5 border-b-2 -mb-[1px] transition-all uppercase font-bold ${
                activeTab === 'my-pitches' ? 'border-[#8B5CF6] text-[#8B5CF6]' : 'border-transparent text-[#CBD5E1]'
              }`}
            >
              📋 My Pitches & Tracker
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setActiveTab('discover-startups')}
              className={`px-6 py-2.5 border-b-2 -mb-[1px] transition-all uppercase font-bold ${
                activeTab === 'discover-startups' ? 'border-[#10B981] text-[#10B981]' : 'border-transparent text-[#CBD5E1]'
              }`}
            >
              🚀 Discover Startups
            </button>
            <button
              onClick={() => setActiveTab('post-mandate')}
              className={`px-6 py-2.5 border-b-2 -mb-[1px] transition-all uppercase font-bold ${
                activeTab === 'post-mandate' ? 'border-[#10B981] text-[#10B981]' : 'border-transparent text-[#CBD5E1]'
              }`}
            >
              📝 Post Investment Mandate
            </button>
            <button
              onClick={() => setActiveTab('received-pitches')}
              className={`px-6 py-2.5 border-b-2 -mb-[1px] transition-all uppercase font-bold ${
                activeTab === 'received-pitches' ? 'border-[#3B82F6] text-[#3B82F6]' : 'border-transparent text-[#CBD5E1]'
              }`}
            >
              📥 Received Pitches ({applications.length})
            </button>
          </>
        )}
      </div>

      {/* 3. Tab Rendering Context */}
      {isFounder ? (
        /* ========================================================
           FOUNDER VIEW LAYOUTS
           ======================================================== */
        activeTab === 'find-investors' ? (
          <div className="space-y-6">
            {/* Search/Chips Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="w-full sm:w-96">
                <Input
                  placeholder="Search investors, fund parameters..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  icon={Search}
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
                {['All', 'MedTech', 'FinTech', 'CleanTech', 'AI/ML'].map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setSelectedIndustry(ind)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                      selectedIndustry === ind
                        ? 'bg-[#3B82F6] text-white shadow-md'
                        : 'bg-[#0B1220] border border-white/10 text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of Investor Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                {loading ? (
                  <SkeletonLoader count={2} />
                ) : filteredInvestors.length === 0 ? (
                  <EmptyState title="No Investors Found" description="Try broadening search filters." />
                ) : (
                  filteredInvestors.map((inv) => {
                    const aiMatch = getAiCompatibility(inv);
                    return (
                      <Card key={inv._id || inv.id} className="flex flex-col justify-between p-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-0.5 bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20 rounded-md text-[10px] font-bold">
                              {inv.organization || 'VC Fund'}
                            </span>
                            <Badge variant="ai">{aiMatch.score}% Match</Badge>
                          </div>

                          <div>
                            <h3 className="text-base font-bold text-white uppercase tracking-tight">{inv.name}</h3>
                            <span className="text-[10px] text-[#64748B] font-mono block mt-0.5">{inv.investorType || 'Angel Investor'}</span>
                          </div>

                          <div className="space-y-2 text-xs text-[#CBD5E1]">
                            <p><strong>Looking for:</strong> {inv.preferredIndustries?.join(', ') || 'AI/ML, SaaS'}</p>
                            <p><strong>Stage:</strong> {inv.preferredStages?.join(', ') || 'Seed'}</p>
                            <p><strong>Investment Range:</strong> ${inv.investmentRange?.min?.toLocaleString()} - ${inv.investmentRange?.max?.toLocaleString()}</p>
                            <p><strong>Location:</strong> {inv.location || 'Global'}</p>
                          </div>
                        </div>

                        {/* AI Investor Match component */}
                        <div className="mt-4 p-3 bg-white/5 border border-white/5 rounded-xl space-y-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-[#CBD5E1] font-bold block">AI Investor Match Reasons:</span>
                          <ul className="space-y-0.5 text-[10px] text-[#CBD5E1]">
                            {aiMatch.matches.map((m, idx) => (
                              <li key={idx} className="flex items-center gap-1">
                                <span className="text-[#10B981]">✓</span> {m}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-white/5 mt-6 flex justify-between gap-3">
                          <Button variant="secondary" size="sm" className="flex-1" onClick={() => navigate(`/investors/${inv._id || inv.id}`)}>
                            View Profile
                          </Button>
                          <Button variant="primary" size="sm" className="flex-1" icon={Send} onClick={() => handlePitchSubmit(inv.userId || inv.id)}>
                            Send Pitch
                          </Button>
                        </div>
                      </Card>
                    );
                  })
                )}
              </div>

              {/* Sidebar Active requirements */}
              <div className="space-y-6">
                <Card className="p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">
                    Active Investment Opportunities
                  </h3>
                  {loading ? (
                    <SkeletonLoader count={2} />
                  ) : requirements.length === 0 ? (
                    <p className="text-xs text-[#CBD5E1] italic">No active mandates.</p>
                  ) : (
                    <div className="space-y-4">
                      {requirements.slice(0, 3).map((req) => (
                        <div key={req._id || req.id} className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-2 text-xs">
                          <div className="flex justify-between items-start">
                            <span className="font-bold text-white block uppercase text-[10px]">{req.organization || 'Apex Ventures'}</span>
                            <Badge variant="verified">{req.industry}</Badge>
                          </div>
                          <p className="text-[11px] text-[#CBD5E1] line-clamp-2 leading-relaxed">{req.description}</p>
                          <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[10px]">
                            <span className="text-[#10B981] font-bold">${req.budget?.min?.toLocaleString()} USD</span>
                            <button onClick={() => handlePitchSubmit(req.investorId, req._id || req.id)} className="text-[#3B82F6] hover:underline font-bold">
                              Connect With Investor
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            </div>
          </div>
        ) : (
          /* Pitch tracker tab */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">My Submitted Pitches</h3>
              {loading ? (
                <SkeletonLoader count={1} />
              ) : applications.length === 0 ? (
                <EmptyState title="No Pitches Sent" description="Browse the Find Investors tab to submit your venture pitch." />
              ) : (
                applications.map((app) => (
                  <Card
                    key={app._id || app.id}
                    onClick={() => setSelectedApp(app)}
                    className={`p-5 cursor-pointer border transition-all ${
                      selectedApp?._id === app._id || selectedApp?.id === app.id
                        ? 'border-[#8B5CF6] bg-purple-500/5'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-white">Horizon Capital VC</span>
                      <Badge variant={app.status === 'Shortlisted' ? 'success' : 'ai'}>
                        {app.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-[#CBD5E1] mt-3">
                      <span>Compatibility Score: {app.aiCompatibilityScore || 92}%</span>
                      <span>{new Date(app.createdAt).toLocaleDateString()}</span>
                    </div>
                  </Card>
                ))
              )}
            </div>

            {/* Tracker timeline detail */}
            <div className="lg:col-span-2 space-y-6">
              {selectedApp && (
                <Card className="p-6">
                  <h3 className="text-base font-bold text-white mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#8B5CF6]" /> Progress Timeline
                  </h3>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative mb-8">
                    {stages.map((stage, idx) => {
                      const currentStageIdx = stages.indexOf(selectedApp.status);
                      const isCompleted = idx <= currentStageIdx;
                      const isCurrent = idx === currentStageIdx;

                      return (
                        <div key={idx} className="flex flex-col items-center text-center relative z-10">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                              isCompleted
                                ? 'bg-[#10B981] text-white shadow-lg shadow-emerald-500/20'
                                : isCurrent
                                ? 'bg-[#8B5CF6] text-white animate-pulse'
                                : 'bg-[#1E293B] text-[#64748B]'
                            }`}
                          >
                            {isCompleted && idx < currentStageIdx ? '✓' : idx + 1}
                          </div>
                          <span className="text-[10px] text-[#CBD5E1] mt-2 font-semibold max-w-[80px]">
                            {stage}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-2 text-xs">
                    <span className="font-bold text-white block">AI Match Assessment:</span>
                    <p className="text-[#CBD5E1] leading-relaxed">
                      {selectedApp.matchReasoning?.reason || "High compatibility in tech segments and requested funding tickets."}
                    </p>
                  </div>
                </Card>
              )}
            </div>
          </div>
        )
      ) : (
        /* ========================================================
           INVESTOR VIEW LAYOUTS
           ======================================================== */
        activeTab === 'discover-startups' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Startup cards list */}
            <div className="lg:col-span-2 space-y-6">
              {loading ? (
                <SkeletonLoader count={2} />
              ) : startups.length === 0 ? (
                <EmptyState title="No Startups Active" description="Awaiting founder profile configurations." />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {startups.map((s) => (
                    <Card key={s._id || s.id} className="p-6 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Badge variant="ai">Score: {s.fundingReadiness || 78}%</Badge>
                          <span className="text-[10px] text-[#CBD5E1] font-mono">{s.industry}</span>
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white uppercase">{s.name}</h3>
                          <span className="text-[10px] text-[#64748B] font-mono mt-0.5 block">{s.location || 'SF, CA'}</span>
                        </div>
                        <p className="text-xs text-[#CBD5E1] leading-relaxed line-clamp-3">{s.description}</p>
                      </div>

                      <div className="pt-4 border-t border-white/5 mt-6 flex justify-between gap-3">
                        <Button variant="secondary" size="sm" className="w-full" onClick={() => navigate(`/startups/${s._id || s.id}`)}>
                          View Startup Profile
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Create Investment Profile widget sidebar */}
            <div className="space-y-6">
              <Card className="p-6 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">
                  My Investment Profile
                </h3>
                <div className="space-y-3 text-xs text-[#CBD5E1]">
                  <p><strong>Firm Name:</strong> Horizon Capital VC</p>
                  <p><strong>Official Email:</strong> investor@horizon.vc</p>
                  <p><strong>Preferred Sectors:</strong> AI/ML, SaaS, MedTech</p>
                  <Button variant="secondary" size="sm" className="w-full mt-2" onClick={() => navigate('/profile')}>
                    Edit Investment Profile
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        ) : activeTab === 'post-mandate' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="p-8">
                <h3 className="text-base font-bold text-white mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#10B981]" /> Publish Mandate Requirements
                </h3>

                <form onSubmit={handlePostSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Mandate Title"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="e.g. AI/ML Expansion Fund"
                      required
                    />
                    <Input
                      label="Target Industry Focus"
                      value={formIndustry}
                      onChange={(e) => setFormIndustry(e.target.value)}
                      placeholder="e.g. AI/ML"
                      required
                    />
                    <Input
                      label="Min Check Size ($ USD)"
                      type="number"
                      value={formMinBudget}
                      onChange={(e) => setFormMinBudget(Number(e.target.value))}
                      required
                    />
                    <Input
                      label="Max Check Size ($ USD)"
                      type="number"
                      value={formMaxBudget}
                      onChange={(e) => setFormMaxBudget(Number(e.target.value))}
                      required
                    />
                  </div>

                  <Input
                    label="Preferred Stage Focus"
                    value={formStage}
                    onChange={(e) => setFormStage(e.target.value)}
                    placeholder="e.g. Seed, MVP"
                    required
                  />

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]">Mandate Description</label>
                    <textarea
                      rows={4}
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      placeholder="Specify what metrics, traction, or tech stacks your fund looks for."
                      className="w-full bg-[#0B1220] border border-white/10 rounded-[14px] p-3 text-xs text-white focus:outline-none focus:border-[#10B981]"
                      required
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <Button variant="primary" type="submit" className="bg-[#10B981] hover:bg-[#059669] text-white">
                      Publish Investment Requirement
                    </Button>
                  </div>
                </form>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-6 space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#10B981] font-bold">
                  Recently Posted Mandates
                </h3>
                {requirements.slice(-3).reverse().map((req) => (
                  <div key={req._id || req.id} className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1 text-xs">
                    <span className="font-bold text-white block uppercase">{req.title}</span>
                    <p className="text-[11px] text-[#CBD5E1] line-clamp-2">{req.description}</p>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        ) : (
          /* Received Pitches list (pipeline CRM) */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Deal Flow Pipeline</h3>
              {loading ? (
                <SkeletonLoader count={2} />
              ) : applications.length === 0 ? (
                <EmptyState title="No Pitches Received" description="Founders will discover your mandates in the marketplace." />
              ) : (
                <div className="space-y-4">
                  {applications.map((app) => (
                    <Card key={app._id || app.id} className="p-5 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-sm font-bold text-white uppercase">Horizon AI Systems</h4>
                          <span className="text-[10px] text-[#64748B] font-mono mt-0.5 block">Category: {app.requirementName || 'Tech Mandate'}</span>
                        </div>
                        <Badge variant={app.status === 'Shortlisted' ? 'success' : 'ai'}>{app.status}</Badge>
                      </div>

                      <div className="flex items-center gap-3 text-xs pt-3 border-t border-white/5">
                        <Button variant="secondary" size="sm" onClick={() => handleStatusUpdate(app._id || app.id, 'Shortlisted')}>
                          Shortlist
                        </Button>
                        <Button variant="primary" size="sm" onClick={() => handleStatusUpdate(app._id || app.id, 'Approved')}>
                          Approve
                        </Button>
                        <Button variant="danger" size="sm" onClick={() => handleStatusUpdate(app._id || app.id, 'Rejected')}>
                          Reject
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <Card className="p-6 space-y-2 text-xs text-[#CBD5E1]">
                <h4 className="font-bold text-white uppercase border-b border-white/5 pb-2 mb-2">Deal-Flow Summary</h4>
                <p><strong>Total Submissions:</strong> {applications.length}</p>
                <p><strong>Shortlisted:</strong> {applications.filter(a => a.status === 'Shortlisted').length}</p>
                <p><strong>Approved:</strong> {applications.filter(a => a.status === 'Approved').length}</p>
              </Card>
            </div>
          </div>
        )
      )}
    </div>
  );
};
