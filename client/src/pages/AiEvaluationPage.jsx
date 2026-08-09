import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ProgressSequence } from '../components/common/ProgressSequence';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Award,
  ShieldCheck,
  Zap,
  BarChart3,
  HelpCircle,
  TrendingUp as TrendIcon,
  Compass,
  ArrowRight
} from 'lucide-react';

export const AiEvaluationPage = () => {
  const { startupId } = useParams();
  const navigate = useNavigate();
  const [analyzing, setAnalyzing] = useState(true);
  const [report, setReport] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await axios.get(`/api/v1/ai/evaluation/${startupId || 'startup_starlight_01'}`);
        if (res.data.success) {
          setReport(res.data.report);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchReport();
  }, [startupId]);

  if (analyzing) {
    return (
      <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 flex items-center justify-center">
        <ProgressSequence onComplete={() => setAnalyzing(false)} />
      </div>
    );
  }

  const data = report || {
    overallFundingReadiness: 88,
    dimensionScores: {
      innovation: 92,
      marketValidation: 86,
      revenueModel: 84,
      businessModel: 85,
      scalability: 90,
      team: 95,
      technology: 94,
      competitiveAdvantage: 89,
      documentationQuality: 82,
      investorReadiness: 83
    },
    summary: 'Starlight Health AI demonstrates exceptional technological innovation (94%) and a high-caliber leadership team (95%). The business model exhibits strong clinical pull across 3 hospital pilot sites. Improving 3-year cash flow projections will elevate overall investor readiness to >92%.',
    startupDna: "94% Tech Dominance, 86% Product-Market Traction, 83% Go-To-Market Execution. Highly structured, developer-focused, low initial GTM agility.",
    objectionPredictor: [
      {
        objection: "B2B Hospital procurement cycles average 9-14 months, leading to high capital burn rates.",
        mitigation: "Bypass direct hospital queues by bundling/co-selling with medical device OEMs.",
        probability: 78
      },
      {
        objection: "Lack of commercial pipeline scaling experience within the technical leadership team.",
        mitigation: "Onboard a dedicated VP of Healthcare Enterprise Sales with 10+ years of local network experience.",
        probability: 65
      }
    ],
    swotAnalysis: {
      strengths: ["Highly defensible IP diagnostic precision", "Strong Radiologist Founder alignment"],
      weaknesses: ["FDA clearance process buffer gaps", "Small early developer marketing presence"],
      opportunities: ["Explosion in oncology workflow automation", "State grants for non-dilutive seed capital"],
      threats: ["Hyperscaler healthcare cloud security changes", "Intellectual property copycat risk"]
    },
    coFounderComment: "We must finalize our HIPAA SOC-2 audit certification in the next 14 days or we run the risk of losing the Horizon Capital allocation slot.",
    aiExecutiveSummary: "Starlight Health AI is a high-conviction MedTech venture. The underlying technology shows extreme defensibility, with clear pilot confirmation. FDA 510(k) pathway remains the primary execution risk.",
    aiFundingStrategy: "Targeting $750k non-dilutive government schemes in parallel with seed VC mandates to preserve equity.",
    strengths: [
      {
        title: 'Proprietary Diagnostic AI Accuracy',
        reason: '98.4% clinical sensitivity in tumor segmentation validated on 1,200+ patient MRI scans.',
        evidence: '3 hospital research pilot letters of intent signed.',
        confidence: 0.96
      },
      {
        title: 'Strong Founder-Market Fit',
        reason: 'Co-founders combine Stanford AI Lab research experience with a practicing Board-Certified Radiologist CMO.',
        evidence: 'Dual leadership covers technical execution and clinical compliance.',
        confidence: 0.98
      }
    ],
    weaknesses: [
      {
        title: 'Financial Model Projections Lack Multi-Year Sensitivity',
        reason: 'Projections do not fully model FDA regulatory submission buffer times.',
        evidence: '510(k) clearance process may extend cash runway requirement by 4 months.',
        improvementAdvice: 'Include conservative 18-month cash burn runway buffer in pitch deck appendix.',
        confidence: 0.89
      }
    ]
  };

  const dimensions = [
    { label: 'Innovation', score: data.dimensionScores?.innovation || 92 },
    { label: 'Market Validation', score: data.dimensionScores?.marketValidation || 86 },
    { label: 'Revenue Model', score: data.dimensionScores?.revenueModel || 84 },
    { label: 'Business Model', score: data.dimensionScores?.businessModel || 85 },
    { label: 'Scalability', score: data.dimensionScores?.scalability || 90 },
    { label: 'Team Quality', score: data.dimensionScores?.team || 95 },
    { label: 'Technology Stack', score: data.dimensionScores?.technology || 94 },
    { label: 'Competitive Advantage', score: data.dimensionScores?.competitiveAdvantage || 89 },
    { label: 'Documentation', score: data.dimensionScores?.documentationQuality || 82 },
    { label: 'Investor Readiness', score: data.dimensionScores?.investorReadiness || 83 }
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="ai">ForgeAI Audit Report</Badge>
            <span className="text-xs text-[#CBD5E1]">Explainable AI Engine v3.0</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Startup Readiness Evaluation</h1>
          <p className="text-xs text-[#CBD5E1]">10-Dimension Analysis with Evidence & Actionable Growth Pathways</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="primary" size="sm" icon={TrendingUp} onClick={() => navigate(`/ai/roadmap/${startupId || 'startup_starlight_01'}`)}>
            Open Action Roadmap
          </Button>
        </div>
      </div>

      {/* Startup DNA Indicator Banner (§8) */}
      <Card className="p-6 border-purple-500/25 bg-purple-950/10">
        <h3 className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-bold mb-2 flex items-center gap-1.5">
          <Zap className="w-4 h-4" /> Startup DNA Matrix
        </h3>
        <p className="text-xs text-white leading-relaxed font-mono">
          {data.startupDna || 'DNA matrices analysis loading...'}
        </p>
      </Card>

      {/* Grid: Scores & AI Executive Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Readiness Score Gauge */}
        <Card className="text-center bg-[#0B1220] border-white/10 flex flex-col justify-center py-8">
          <span className="text-xs font-bold text-[#8B5CF6] uppercase tracking-wider block mb-4">Overall Readiness Score</span>
          <div className="relative inline-flex items-center justify-center">
            <div className="w-32 h-32 rounded-full border-4 border-purple-500/20 flex items-center justify-center">
              <span className="text-4xl font-black text-[#10B981]">{data.overallFundingReadiness}</span>
              <span className="text-xs text-[#64748B] font-bold">/100</span>
            </div>
          </div>
          <p className="text-xs text-[#10B981] font-semibold mt-4 flex items-center justify-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Strong Investment Potential
          </p>
        </Card>

        {/* Right Column: AI Executive Summary & SWOT */}
        <Card className="lg:col-span-2 p-6 space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#8B5CF6]" /> Executive Triage Summary
          </h3>
          <p className="text-xs text-[#CBD5E1] leading-relaxed bg-[#020617]/50 p-4 rounded-xl border border-white/5">
            {data.aiExecutiveSummary || data.summary}
          </p>
          <div className="flex justify-between items-center text-xs pt-2">
            <div>
              <span className="text-[10px] text-[#64748B] block font-mono">Recommended Strategy</span>
              <span className="font-bold text-white">{data.aiFundingStrategy || 'Blend seed VCs with State grants.'}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* SWOT Analysis Grid Component (§8) */}
      <Card>
        <h3 className="text-sm font-bold text-white mb-6 border-b border-white/5 pb-3">AI SWOT Analysis Matrix</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
            <span className="text-xs font-black text-[#10B981] uppercase block mb-2">Strengths</span>
            <ul className="space-y-1.5 text-[11px] text-[#CBD5E1] list-disc pl-4">
              {data.swotAnalysis?.strengths.map((str, idx) => <li key={idx}>{str}</li>)}
            </ul>
          </div>
          <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
            <span className="text-xs font-black text-[#F59E0B] uppercase block mb-2">Weaknesses</span>
            <ul className="space-y-1.5 text-[11px] text-[#CBD5E1] list-disc pl-4">
              {data.swotAnalysis?.weaknesses.map((w, idx) => <li key={idx}>{w}</li>)}
            </ul>
          </div>
          <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
            <span className="text-xs font-black text-[#3B82F6] uppercase block mb-2">Opportunities</span>
            <ul className="space-y-1.5 text-[11px] text-[#CBD5E1] list-disc pl-4">
              {data.swotAnalysis?.opportunities.map((o, idx) => <li key={idx}>{o}</li>)}
            </ul>
          </div>
          <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl">
            <span className="text-xs font-black text-[#EF4444] uppercase block mb-2">Threats</span>
            <ul className="space-y-1.5 text-[11px] text-[#CBD5E1] list-disc pl-4">
              {data.swotAnalysis?.threats.map((t, idx) => <li key={idx}>{t}</li>)}
            </ul>
          </div>
        </div>
      </Card>

      {/* Investor Objection Predictor ("Why NOT Invest?") Panel (§8) */}
      <Card className="border-rose-500/10">
        <h3 className="text-sm font-bold text-white mb-4 border-b border-white/5 pb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#EF4444]" /> Investor Objection Predictor ("Why NOT Invest?")
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.objectionPredictor?.map((item, idx) => (
            <div key={idx} className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-3">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-[10px] font-mono text-[#EF4444] uppercase font-bold">Objection {idx + 1}</span>
                <span className="px-2 py-0.5 bg-rose-500/15 text-[#EF4444] rounded text-[9px] font-bold">
                  {item.probability}% Probability
                </span>
              </div>
              <p className="text-xs font-bold text-white">"{item.objection}"</p>
              <p className="text-[11px] text-[#CBD5E1] leading-relaxed">
                <strong>Mitigation Strategy:</strong> {item.mitigation}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* 10-Dimension Score Audit */}
      <Card>
        <h3 className="text-base font-bold text-white mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-[#3B82F6]" /> 10-Dimension Score Audit
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dimensions.map((dim, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-[#CBD5E1]">{dim.label}</span>
                <span className="font-bold text-white">{dim.score}%</span>
              </div>
              <div className="w-full bg-[#1E293B] h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]"
                  style={{ width: `${dim.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Co-Founder Assistant Comment Bubble */}
      <div className="flex items-start gap-4 p-5 bg-purple-500/5 border border-purple-500/10 rounded-2xl">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] flex items-center justify-center font-bold text-white text-xs shrink-0 shadow-lg">
          AI
        </div>
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-[#8B5CF6] uppercase block">AI Co-Founder Assistant</span>
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            "{data.coFounderComment}"
          </p>
        </div>
      </div>
    </div>
  );
};
