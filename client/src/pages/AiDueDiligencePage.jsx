import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import {
  Sparkles,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

export const AiDueDiligencePage = () => {
  const { applicationId } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await axios.get(`/api/v1/ai/due-diligence/${applicationId || 'app_starlight_horizon_01'}`);
        if (res.data.success) {
          setReport(res.data.report);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [applicationId]);

  if (loading) return <div className="pt-32 max-w-5xl mx-auto px-4"><SkeletonLoader count={3} /></div>;

  const data = report || {
    businessSummary: "Starlight Health AI is an oncology co-pilot automating cancer diagnostics in PACS workstations.",
    market: "Addressing an $18.4 Billion medical imaging AI market with strong B2B clinical pilot validation.",
    strengths: ["98.4% clinical sensitivity accuracy", "Experienced co-founders (Ex-Stanford AI + board radiologist CMO)"],
    weaknesses: ["FDA 510(k) clearance process timeline risks", "Early stage SaaS enterprise cycle friction"],
    risks: ["Regulatory submission extensions", "Hardware interoperability hurdles"],
    financialReadiness: "Satisfactory initial runway; recommendation to secure 18-month burn rate buffer.",
    investmentPotential: "High. Strongly aligned with MedTech mandate targets.",
    recommendation: "Shortlist & invite founder to partner briefing.",
    suggestedQuestions: [
      "What is your target FDA clearance submission schedule?",
      "Can you detail your PACS integration pipeline constraints?"
    ]
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-5xl mx-auto space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="ai">ForgeAI Due Diligence Engine</Badge>
            <span className="text-xs text-[#CBD5E1]">Executive Summary Report</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Pre-Screening Audit Summary</h1>
          <p className="text-xs text-[#CBD5E1]">Scannable risk assessment and diagnostic analysis for incoming deal-flow</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Executive Summary */}
          <Card>
            <h3 className="text-sm font-bold text-white mb-3 border-b border-white/10 pb-3">Business Summary</h3>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">{data.businessSummary}</p>
          </Card>

          {/* Market Analysis */}
          <Card>
            <h3 className="text-sm font-bold text-white mb-3 border-b border-white/10 pb-3">Market Potential</h3>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">{data.market}</p>
          </Card>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="border-emerald-500/20">
              <h4 className="text-xs font-bold text-[#10B981] mb-3 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Core Strengths</h4>
              <ul className="space-y-2 text-xs text-[#CBD5E1]">
                {data.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-[#020617]/40 p-2.5 rounded-lg border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="border-amber-500/20">
              <h4 className="text-xs font-bold text-[#F59E0B] mb-3 flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> Key Concerns</h4>
              <ul className="space-y-2 text-xs text-[#CBD5E1]">
                {data.weaknesses.map((weak, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-[#020617]/40 p-2.5 rounded-lg border border-white/5">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span>{weak}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* Investment Details Sidebar */}
        <div className="space-y-6">
          <Card className="border-purple-500/20">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-[#8B5CF6]" /> ForgeAI Summary</h3>
            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[10px] text-[#64748B] uppercase tracking-wider block">Investment Potential</span>
                <span className="font-bold text-white">{data.investmentPotential}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#64748B] uppercase tracking-wider block">Recommendation</span>
                <span className="font-bold text-[#10B981]">{data.recommendation}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#64748B] uppercase tracking-wider block">Financial Audit</span>
                <p className="text-[#CBD5E1] mt-1 text-[11px] leading-relaxed">{data.financialReadiness}</p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5"><HelpCircle className="w-4 h-4 text-[#3B82F6]" /> Suggested Partner Questions</h3>
            <ul className="space-y-2.5 text-xs text-[#CBD5E1]">
              {data.suggestedQuestions.map((q, idx) => (
                <li key={idx} className="bg-[#020617]/60 p-3 rounded-xl border border-white/5 leading-relaxed">{q}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};
