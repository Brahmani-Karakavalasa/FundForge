import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { EmptyState } from '../components/common/EmptyState';
import {
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  Sparkles,
  ArrowRight,
  TrendingUp,
  XCircle,
  HelpCircle
} from 'lucide-react';

export const ApplicationsPage = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await axios.get('/api/v1/applications');
      if (res.data.success) {
        setApps(res.data.applications);
        if (res.data.applications.length > 0) {
          setSelectedApp(res.data.applications[0]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const stages = [
    'Submitted',
    'AI Screening',
    'Investor Review',
    'Shortlisted',
    'Meeting Requested',
    'Approved'
  ];

  const getStageIndex = (status) => {
    if (status === 'Rejected') return -1;
    return stages.indexOf(status);
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-7xl mx-auto space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="verified">Applications</Badge>
            <span className="text-xs text-[#CBD5E1]">Mandate Submissions</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Application Tracking Pipeline</h1>
          <p className="text-xs text-[#CBD5E1]">Track your startup application stages and read ForgeAI due diligence pre-screening summaries</p>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader count={2} />
      ) : apps.length === 0 ? (
        <EmptyState title="No Applications Submitted" description="Browse the marketplace opportunities directory to apply to active funding mandates." />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Applications list */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Submissions</h3>
            {apps.map((app) => (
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
                  <Badge variant={app.status === 'Rejected' ? 'danger' : 'success'}>
                    {app.status}
                  </Badge>
                </div>
                <h4 className="text-xs text-[#CBD5E1] font-semibold mb-3">Series-Seed Healthcare AI Mandate</h4>
                <div className="flex items-center justify-between text-[10px] text-[#64748B]">
                  <span>Compatibility: {app.aiCompatibilityScore}%</span>
                  <span>{new Date(app.createdAt).toLocaleDateString()}</span>
                </div>
              </Card>
            ))}
          </div>

          {/* Pipeline Tracker & Timeline */}
          <div className="lg:col-span-2 space-y-6">
            {selectedApp && (
              <>
                <Card>
                  <h3 className="text-base font-bold text-white mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#8B5CF6]" /> Progress Timeline
                  </h3>

                  {selectedApp.status === 'Rejected' ? (
                    <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-start gap-3 mb-6">
                      <XCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-white block">Application Rejected</span>
                        <p className="text-xs text-[#CBD5E1]"><strong>Reason:</strong> {selectedApp.rejectionFeedback?.reason}</p>
                        <p className="text-xs text-[#10B981]"><strong>ForgeAI Advice:</strong> {selectedApp.rejectionFeedback?.forgeAiAdvice}</p>
                      </div>
                    </div>
                  ) : (
                    /* Timeline Steps */
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative mb-8">
                      {stages.map((stage, idx) => {
                        const currentStageIdx = getStageIndex(selectedApp.status);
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
                  )}

                  {/* Quick Action Links */}
                  <div className="flex items-center gap-2.5 pt-4 border-t border-white/5">
                    <Button variant="ai" size="sm" icon={Sparkles} onClick={() => navigate(`/ai/due-diligence/${selectedApp._id || selectedApp.id}`)}>
                      AI Due Diligence Report
                    </Button>
                    {selectedApp.status === 'Meeting Requested' && (
                      <Button variant="primary" size="sm" icon={Calendar} onClick={() => alert('Opening scheduler framework!')}>
                        Schedule Meeting
                      </Button>
                    )}
                  </div>
                </Card>

                {/* Compatibility reasoning details */}
                <Card>
                  <h3 className="text-sm font-bold text-white mb-3 border-b border-white/10 pb-3">Compatibility Analysis</h3>
                  <div className="space-y-4 text-xs">
                    <div>
                      <span className="text-[#64748B] block uppercase tracking-wider text-[9px] mb-1">Explanation</span>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed bg-[#020617]/40 p-3 rounded-xl border border-white/5">
                        {selectedApp.matchReasoning?.reason || 'Strong segment and funding alignment.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="text-[#10B981] font-bold block mb-1">✓ Matching Factors</span>
                        <ul className="space-y-1 text-[#CBD5E1]">
                          {selectedApp.matchReasoning?.matchingFactors?.map((f, i) => (
                            <li key={i}>• {f}</li>
                          )) || <li>Matches preferred industry segment.</li>}
                        </ul>
                      </div>

                      <div>
                        <span className="text-[#F59E0B] font-bold block mb-1">! Potential Concerns</span>
                        <ul className="space-y-1 text-[#CBD5E1]">
                          {selectedApp.matchReasoning?.potentialConcerns?.map((c, i) => (
                            <li key={i}>• {c}</li>
                          )) || <li>Regulatory cleared buffer validation required.</li>}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Card>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
