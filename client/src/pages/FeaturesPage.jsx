import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import {
  Sparkles,
  Rocket,
  ShieldCheck,
  TrendingUp,
  BrainCircuit,
  FileCheck,
  Users,
  Award,
  Zap,
  BarChart3
} from 'lucide-react';

export const FeaturesPage = () => {
  const navigate = useNavigate();

  const founderFeatures = [
    {
      icon: TrendingUp,
      title: 'Funding Readiness Score',
      desc: 'Calculate your investment feasibility score dynamically based on staging, team metrics, achievements, and documentation uploads.',
      actionText: 'Calculate Score',
      action: () => navigate('/dashboard')
    },
    {
      icon: Rocket,
      title: 'Growth Roadmap',
      desc: 'Translate readiness gaps into weekly target priorities. Watch your venture stability tree grow with every action completed.',
      actionText: 'View Roadmap',
      action: () => navigate('/dashboard')
    },
    {
      icon: Award,
      title: 'Funding Programs',
      desc: 'Discover and match non-dilutive government schemes and grants tailored to your technology and domain.',
      actionText: 'Find Programs',
      action: () => navigate('/schemes')
    }
  ];

  const investorFeatures = [
    {
      icon: ShieldCheck,
      title: 'Verified Opportunities',
      desc: 'Publish mandates specifying sector, ticket size, location, and milestones to draw qualified, pre-screened applications.',
      actionText: 'Find Investors',
      action: () => navigate('/marketplace/opportunities')
    },
    {
      icon: FileCheck,
      title: 'AI Analysis & Due Diligence',
      desc: 'Triage applications instantly with scannable executive summaries, SWOT analysis, and recommended screening questions.',
      actionText: 'View Analysis',
      action: () => navigate('/applications')
    },
    {
      icon: Users,
      title: 'Deal Flow CRM',
      desc: 'Review applications across stages (AI Screening, Shortlisted, Approved, Rejected) and coordinate meetings.',
      actionText: 'Manage Pipeline',
      action: () => navigate('/dashboard')
    }
  ];

  const aiFeatures = [
    {
      icon: BrainCircuit,
      title: 'AI Pitch Practice Room',
      desc: 'Practice pitching to an interactive, simulated VC partner. Receive real-time clarity and confidence feedback.',
      actionText: 'Start Practice',
      action: () => navigate('/dashboard')
    },
    {
      icon: Zap,
      title: 'Explainable AI Matching',
      desc: 'See precise compatibility percentages and evidence maps detailing exactly why an investor fits your profile.',
      actionText: 'Find Matches',
      action: () => navigate('/marketplace/opportunities')
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-7xl mx-auto space-y-12 text-left">
      <div className="text-center space-y-4">
        <Badge variant="ai">Platform Features</Badge>
        <h1 className="text-4xl font-extrabold text-white">How ForgeFund AI Empowers You</h1>
        <p className="text-sm text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
          Comprehensive tools engineered to simplify matching, analyze readiness, and accelerate startup funding rounds.
        </p>
      </div>

      {/* Founder Section */}
      <div className="space-y-6">
        <div className="border-b border-white/5 pb-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            🚀 Founder Workspace Features
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {founderFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <Card key={i} className="p-6 bg-[#0E0F24]/40 border-purple-500/10 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-[#8B5CF6]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{f.title}</h3>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">{f.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/5">
                  <Button variant="ghost" size="sm" className="w-full justify-between" onClick={f.action}>
                    <span>{f.actionText}</span>
                    <ArrowRight className="w-4 h-4 text-[#8B5CF6]" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Investor Section */}
      <div className="space-y-6">
        <div className="border-b border-white/5 pb-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            💼 Investor Workspace Features
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {investorFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <Card key={i} className="p-6 bg-[#090d16] border-[#1e293b] border-t-2 border-t-[#10B981] flex flex-col justify-between rounded-none">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#10B981]/15 flex items-center justify-center text-[#10B981]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{f.title}</h3>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">{f.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#1e293b]/50">
                  <Button variant="ghost" size="sm" className="w-full justify-between text-[#10B981] hover:bg-[#10B981]/10" onClick={f.action}>
                    <span>{f.actionText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* AI Features Section */}
      <div className="space-y-6">
        <div className="border-b border-white/5 pb-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            🧠 Core AI Tool Suite
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <Card key={i} className="p-6 bg-[#0E0F24]/40 border-purple-500/10 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-[#8B5CF6]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{f.title}</h3>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">{f.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/5">
                  <Button variant="primary" size="sm" className="w-full" onClick={f.action}>
                    {f.actionText}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
