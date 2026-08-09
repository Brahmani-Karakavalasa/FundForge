import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import {
  TrendingUp,
  CheckCircle2,
  Clock,
  Sparkles,
  Calendar,
  Zap,
  Target,
  ArrowUpRight
} from 'lucide-react';

export const AiRoadmapPage = () => {
  const { startupId } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const res = await axios.get(`/api/v1/ai/roadmap/${startupId || 'startup_starlight_01'}`);
        if (res.data.success) {
          setRoadmap(res.data.roadmap);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, [startupId]);

  const toggleTask = async (taskId, currentStatus) => {
    try {
      // Optimistic update
      setRoadmap(prev => {
        if (!prev) return prev;
        const updatedTasks = prev.tasks.map(t =>
          t.id === taskId ? { ...t, completed: !currentStatus } : t
        );
        return { ...prev, tasks: updatedTasks };
      });

      await axios.put(`/api/v1/ai/roadmap/${startupId || 'startup_starlight_01'}/task`, {
        taskId,
        completed: !currentStatus
      });
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="pt-32 max-w-5xl mx-auto px-4"><SkeletonLoader count={3} /></div>;

  const data = roadmap || {
    currentReadinessScore: 88,
    targetReadinessScore: 94,
    tasks: [
      {
        id: 'task_01',
        title: 'Refine 3-Year Financial Model & FDA Regulatory Buffer',
        description: 'Add sensitivity analysis showing 18-month cash runway under 510(k) clearance scenarios.',
        timeframe: 'Weekly',
        weekOrMonthLabel: 'Week 1',
        priority: 'High',
        estimatedUplift: 4,
        category: 'Financials',
        completed: true
      },
      {
        id: 'task_02',
        title: 'Obtain SOC-2 Type II Compliance Attestation',
        description: 'Upload third-party cloud security audit verification letter to pitch deck appendix.',
        timeframe: 'Weekly',
        weekOrMonthLabel: 'Week 2',
        priority: 'High',
        estimatedUplift: 3,
        category: 'Security',
        completed: false
      },
      {
        id: 'task_03',
        title: 'Expand Clinical Pilot Data to 2,000 Patient Scans',
        description: 'Publish aggregated accuracy whitepaper with Chief Medical Officer.',
        timeframe: 'Monthly',
        weekOrMonthLabel: 'Month 1',
        priority: 'Medium',
        estimatedUplift: 5,
        category: 'Market Validation',
        completed: false
      },
      {
        id: 'task_04',
        title: 'Simulate Investor Pitch Interview with ForgeAI',
        description: 'Practice mock interview focusing on enterprise SaaS hospital sales cycles.',
        timeframe: 'Weekly',
        weekOrMonthLabel: 'Week 3',
        priority: 'Medium',
        estimatedUplift: 2,
        category: 'Pitch Readiness',
        completed: false
      }
    ]
  };

  const completedCount = data.tasks.filter(t => t.completed).length;
  const totalCount = data.tasks.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-5xl mx-auto space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="ai">ForgeAI Growth Engine</Badge>
            <span className="text-xs text-[#CBD5E1]">Personalized Action Checklist</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Startup Readiness Roadmap</h1>
          <p className="text-xs text-[#CBD5E1]">Turn Evaluation Gaps into Structured Growth Milestones</p>
        </div>

        <div className="p-3 bg-[#0B1220] border border-white/10 rounded-2xl text-right">
          <span className="text-[10px] text-[#CBD5E1] uppercase tracking-wider block">Target Readiness Score</span>
          <span className="text-xl font-extrabold text-[#3B82F6]">{data.currentReadinessScore} → {data.targetReadinessScore}%</span>
        </div>
      </div>

      {/* Roadmap Completion Bar */}
      <Card className="bg-gradient-to-r from-blue-950/30 via-[#0B1220] to-purple-950/30 border-blue-500/20 p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
            <span className="text-sm font-bold text-white">Roadmap Completion Progress</span>
          </div>
          <span className="text-xs font-mono font-bold text-[#10B981]">{completedCount} of {totalCount} Tasks Done ({progressPercent}%)</span>
        </div>

        <div className="w-full bg-[#1E293B] h-3 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#3B82F6] to-[#10B981] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </Card>

      {/* Task Checklist */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-[#8B5CF6]" /> Weekly & Monthly Priority Action Items
        </h3>

        {data.tasks.map((task) => (
          <Card
            key={task.id}
            className={`p-6 border transition-all ${
              task.completed
                ? 'bg-[#0B1220]/50 border-emerald-500/20 opacity-80'
                : 'bg-[#0B1220] border-white/10 hover:border-purple-500/30'
            }`}
          >
            <div className="flex items-start gap-4">
              <button
                onClick={() => toggleTask(task.id, task.completed)}
                className={`mt-1 w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                  task.completed
                    ? 'bg-[#10B981] text-white shadow-md'
                    : 'border-2 border-white/20 hover:border-[#8B5CF6]'
                }`}
              >
                {task.completed && <CheckCircle2 className="w-4 h-4" />}
              </button>

              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${task.completed ? 'line-through text-[#64748B]' : 'text-white'}`}>
                      {task.title}
                    </span>
                    <Badge variant={task.priority === 'High' ? 'danger' : 'warning'}>
                      {task.priority} Priority
                    </Badge>
                  </div>
                  <Badge variant="ai" showIcon={false}>
                    <Zap className="w-3 h-3 text-[#8B5CF6] mr-1 inline" />
                    +{task.estimatedUplift}% Uplift
                  </Badge>
                </div>

                <p className="text-xs text-[#CBD5E1] leading-relaxed">{task.description}</p>

                <div className="flex items-center gap-4 text-[11px] text-[#64748B] pt-1">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {task.weekOrMonthLabel}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {task.timeframe} Task</span>
                  <span className="px-2 py-0.5 bg-white/5 rounded text-[#CBD5E1]">{task.category}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
