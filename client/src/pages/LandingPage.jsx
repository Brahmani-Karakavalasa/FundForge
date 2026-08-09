import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import {
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Target,
  Compass,
  ArrowRight,
  BrainCircuit,
  FileCheck,
  Users,
  CheckCircle2,
  Zap,
  BarChart3,
  Award
} from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Startups Evaluated', value: '1,250+', sub: 'Pre-screened with ForgeAI' },
    { label: 'Verified Investors', value: '480+', sub: 'Angels & VC Funds' },
    { label: 'Matching Precision', value: '94.2%', sub: 'Explainable compatibility' },
    { label: 'Avg Uplift in Readiness', value: '+38%', sub: 'Post-roadmap completion' },
  ];

  const features = [
    {
      title: 'ForgeAI Evaluation Engine',
      desc: 'Get an instant, 10-dimension audit of your startup across Innovation, Market Validation, Unit Economics, Scalability, and Team readiness.',
      icon: Target,
      tag: 'Founder Tool'
    },
    {
      title: 'Actionable Readiness Roadmap',
      desc: 'Turn score gaps into weekly milestones. ForgeAI auto-updates your growth checklist after every new evaluation.',
      icon: TrendingUp,
      tag: 'Growth'
    },
    {
      title: 'Explainable AI Matching',
      desc: 'Never pitch blindly. See exact compatibility percentages alongside explicit reasons why an investor or mandate fits your startup.',
      icon: BrainCircuit,
      tag: 'Dual-Sided'
    },
    {
      title: 'Investor Simulation Engine',
      desc: 'Practice mock pitch interviews with an interactive AI investor before meeting real partners face-to-face.',
      icon: Users,
      tag: 'Preparation'
    },
    {
      title: 'Automated AI Due Diligence',
      desc: 'Investors save hours of triage with scannable executive summaries, key risk audits, and recommended evaluation questions.',
      icon: FileCheck,
      tag: 'Investor Tool'
    },
    {
      title: 'Government Schemes Finder',
      desc: 'Discover seed grants, innovation schemes, and eligibility recommendations matching your stage and technology domain.',
      icon: Award,
      tag: 'Funding'
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#020617] overflow-hidden pt-24">
      {/* Background Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#2563EB]/20 to-[#7C3AED]/20 rounded-full blur-[140px] pointer-events-none" />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-xs font-semibold text-[#8B5CF6] mb-8 shadow-lg shadow-purple-500/10"
        >
          <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
          <span>The Next Generation AI Funding Marketplace</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F8FAFC] max-w-5xl mx-auto leading-[1.1]"
        >
          From Idea to Investment. <br />
          <span className="text-gradient">Powered by Explainable AI.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-[#CBD5E1] max-w-3xl mx-auto leading-relaxed"
        >
          ForgeFund AI prepares founders before they approach capital while giving verified investors structured, AI-pre-screened deal flow. No black box scores — every match comes with evidence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg" icon={ArrowRight} iconPosition="right" onClick={() => navigate('/register')}>
            Get Started as Founder
          </Button>
          <Button variant="secondary" size="lg" icon={ShieldCheck} onClick={() => navigate('/register?role=investor')}>
            Join as Verified Investor
          </Button>
        </motion.div>

        {/* Live Animated Dashboard Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 max-w-5xl mx-auto relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-[22px] blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
          <div className="relative bg-[#0B1220] border border-white/10 rounded-[20px] p-6 sm:p-8 shadow-2xl overflow-hidden text-left">
            {/* Header bar mock */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1E293B] rounded-xl flex items-center justify-center text-[#8B5CF6] font-bold">
                  S
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">Starlight Health AI</h3>
                    <Badge variant="ai">ForgeAI Evaluated</Badge>
                  </div>
                  <p className="text-xs text-[#CBD5E1]">Seed Stage • AI MedTech • San Francisco, CA</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#CBD5E1] block">Funding Readiness</span>
                <span className="text-xl font-extrabold text-[#10B981]">87 / 100</span>
              </div>
            </div>

            {/* Content preview grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#1E293B]/50 p-4 rounded-xl border border-white/5 space-y-2">
                <span className="text-xs font-semibold text-[#8B5CF6] uppercase flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" /> Innovation Score
                </span>
                <div className="text-2xl font-bold text-white">92%</div>
                <p className="text-[11px] text-[#CBD5E1]">Proprietary diagnostic model with 98.4% clinical validation accuracy.</p>
              </div>

              <div className="bg-[#1E293B]/50 p-4 rounded-xl border border-white/5 space-y-2">
                <span className="text-xs font-semibold text-[#3B82F6] uppercase flex items-center gap-1">
                  <BarChart3 className="w-3.5 h-3.5" /> Market Compatibility
                </span>
                <div className="text-2xl font-bold text-[#10B981]">94% Fit</div>
                <p className="text-[11px] text-[#CBD5E1]">Matched with Horizon VC: Fits Seed MedTech mandate criteria.</p>
              </div>

              <div className="bg-[#1E293B]/50 p-4 rounded-xl border border-white/5 space-y-2">
                <span className="text-xs font-semibold text-[#F59E0B] uppercase flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> Active Roadmap
                </span>
                <div className="text-2xl font-bold text-white">4 / 6 Tasks</div>
                <p className="text-[11px] text-[#CBD5E1]">Next milestone: Complete HIPAA compliance documentation audit.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trust & Verification Section */}
      <section className="border-y border-white/5 bg-[#0B1220]/40 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-left">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Trusted by Modern Startup Ecosystems</h4>
            <p className="text-xs text-[#CBD5E1] mt-1">Strict investor verification protocol ensures authentic capital connections.</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#CBD5E1] font-semibold">
            <span className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg"><ShieldCheck className="w-4 h-4 text-[#10B981]" /> Verified Angels</span>
            <span className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg"><Sparkles className="w-4 h-4 text-[#8B5CF6]" /> Explainable Scoring</span>
            <span className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg"><Award className="w-4 h-4 text-[#3B82F6]" /> Government Grants</span>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-white text-gradient mb-1">{stat.value}</div>
              <div className="text-sm font-bold text-[#F8FAFC]">{stat.label}</div>
              <div className="text-xs text-[#CBD5E1] mt-1">{stat.sub}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Six ForgeAI Engines. One Platform.</h2>
          <p className="text-sm text-[#CBD5E1] mt-3 max-w-2xl mx-auto">
            Everything you need to turn raw ideas into fundable startups and triage incoming deal flow with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <Card key={i} className="flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center justify-center text-[#8B5CF6] mb-6 shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#3B82F6] block mb-2">{feat.tag}</span>
                  <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">{feat.desc}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-[#2563EB]/20 via-[#7C3AED]/30 to-[#2563EB]/20 border border-purple-500/30 rounded-[24px] p-10 sm:p-16 text-center overflow-hidden shadow-2xl">
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Ready to Forge Your Funding Path?
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto mb-8">
            Create your startup profile today, get an instant ForgeAI evaluation report, and connect with verified investors.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="ai" size="lg" icon={Sparkles} onClick={() => navigate('/register')}>
              Get Started Now — Free
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/marketplace')}>
              Explore Marketplace
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
