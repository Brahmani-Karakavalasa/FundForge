import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import {
  Sparkles,
  Rocket,
  ShieldCheck,
  Globe,
  Github,
  Linkedin,
  FileText,
  Building2,
  TrendingUp,
  Target,
  CheckCircle2,
  Award
} from 'lucide-react';

export const StartupDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [startup, setStartup] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStartup = async () => {
      try {
        const res = await axios.get(`/api/v1/startups/${id}`);
        if (res.data.success) {
          setStartup(res.data.startup);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStartup();
  }, [id]);

  if (loading) return <div className="pt-32 max-w-5xl mx-auto px-4"><SkeletonLoader count={3} /></div>;

  const data = startup || {
    name: 'Starlight Health AI',
    tagline: 'Autonomous AI Diagnostic Copilot for Oncology Clinics',
    industry: 'MedTech',
    stage: 'MVP',
    fundingRequired: 750000,
    problemStatement: 'Oncologists spend 40% of their daily shift manually sifting through patient MRI scans, pathology slides, and genomic data, causing critical treatment delays.',
    solution: 'Starlight AI integrates directly into hospital PACS systems, providing real-time tumor segmentation, rapid progression risk scoring, and treatment response recommendations.',
    techStack: ['PyTorch', 'React', 'Node.js', 'DICOM Web API', 'PostgreSQL', 'Docker'],
    revenueModel: 'Annual B2B SaaS license ($25k per clinical site) plus per-scan diagnostic API volume tier.',
    businessModel: 'B2B Enterprise Healthcare Sales',
    targetMarket: 'Tiers 1 & 2 Cancer Research Hospitals across US and EU',
    achievements: [
      'Completed clinical pilot with 3 research hospitals (1,200+ patient scans analyzed)',
      'HIPAA compliant cloud infrastructure validated by third-party audit',
      'Winner of HealthTech Innovators Cup 2025'
    ],
    fundingReadiness: 88,
    website: 'https://starlighthealth.ai',
    github: 'https://github.com/starlight-health',
    linkedin: 'https://linkedin.com/company/starlight-health-ai'
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-6xl mx-auto space-y-8">
      {/* Top Banner Portfolio Card */}
      <Card className="p-8 relative overflow-hidden bg-gradient-to-r from-[#0B1220] via-[#1E293B]/40 to-[#0B1220]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shadow-xl shadow-purple-500/20">
              {data.name[0]}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{data.name}</h1>
                <Badge variant="verified">Public Portfolio</Badge>
              </div>
              <p className="text-xs text-[#CBD5E1] max-w-xl">{data.tagline}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#CBD5E1] mt-3">
                <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5 text-[#3B82F6]" /> {data.industry}</span>
                <span className="flex items-center gap-1"><Rocket className="w-3.5 h-3.5 text-[#8B5CF6]" /> {data.stage} Stage</span>
                <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-[#10B981]" /> {data.website}</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col items-end gap-3 w-full md:w-auto">
            <div className="p-3 bg-[#020617] border border-purple-500/30 rounded-2xl text-right w-full md:w-auto">
              <span className="text-[10px] text-[#CBD5E1] uppercase tracking-wider block">ForgeAI Funding Readiness</span>
              <span className="text-2xl font-black text-[#10B981]">{data.fundingReadiness} / 100</span>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Button variant="ai" size="sm" icon={Sparkles} onClick={() => navigate(`/ai/evaluation/${id || 'startup_starlight_01'}`)}>
                View AI Evaluation
              </Button>
              <Button variant="secondary" size="sm" icon={TrendingUp} onClick={() => navigate(`/ai/roadmap/${id || 'startup_starlight_01'}`)}>
                Action Roadmap
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Problem & Solution Card */}
          <Card>
            <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2 border-b border-white/10 pb-3">
              <Target className="w-5 h-5 text-[#8B5CF6]" /> Problem & Solution Mechanics
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1">Problem Statement</h4>
                <p className="text-xs text-[#F8FAFC] leading-relaxed bg-[#020617]/50 p-3 rounded-xl border border-white/5">
                  {data.problemStatement}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1">Proposed Solution</h4>
                <p className="text-xs text-[#F8FAFC] leading-relaxed bg-[#020617]/50 p-3 rounded-xl border border-white/5">
                  {data.solution}
                </p>
              </div>
            </div>
          </Card>

          {/* Key Achievements & Validation */}
          <Card>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
              <Award className="w-5 h-5 text-[#10B981]" /> Achievements & Market Validation
            </h3>
            <ul className="space-y-2.5">
              {data.achievements && data.achievements.map((ach, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#F8FAFC] bg-[#1E293B]/40 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Sidebar Mechanics */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-base font-bold text-white mb-4 border-b border-white/10 pb-3">Funding Mandate Overview</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-[#CBD5E1]">Funding Required</span>
                <span className="font-bold text-[#10B981]">${data.fundingRequired?.toLocaleString()} USD</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-[#CBD5E1]">Target Market</span>
                <span className="font-medium text-white">{data.targetMarket}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-[#CBD5E1]">Revenue Model</span>
                <span className="font-medium text-white">{data.revenueModel}</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-bold text-white mb-3 border-b border-white/10 pb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {data.techStack && data.techStack.map((tech, i) => (
                <span key={i} className="px-2.5 py-1 bg-purple-500/10 border border-purple-500/30 text-[#8B5CF6] text-xs font-mono rounded-lg">
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
