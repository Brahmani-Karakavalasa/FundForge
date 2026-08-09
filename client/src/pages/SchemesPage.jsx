import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { EmptyState } from '../components/common/EmptyState';
import { Award, Sparkles, Calendar, DollarSign, Globe, CheckCircle } from 'lucide-react';

export const SchemesPage = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await axios.get('/api/v1/ai/schemes/startup_starlight_01');
        if (res.data.success) {
          setSchemes(res.data.schemes);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="ai">ForgeAI Government Schemes</Badge>
            <span className="text-xs text-[#CBD5E1]">Grant Eligibility Matcher</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Non-Dilutive Startup Schemes & Grants</h1>
          <p className="text-xs text-[#CBD5E1]">Discover matched government seed funding, state innovation grants, and public accelerator programs</p>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader count={2} />
      ) : schemes.length === 0 ? (
        <EmptyState title="No Schemes Found" description="We couldn't locate any matching government schemes for your startup." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes.map((scheme) => (
            <Card key={scheme.id} className="flex flex-col justify-between border-purple-500/20 bg-gradient-to-tr from-purple-950/10 via-[#0B1220] to-[#0B1220]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="ai">{scheme.confidence}% Eligibility Fit</Badge>
                  <span className="text-xs font-mono font-bold text-[#10B981]">{scheme.amount}</span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white mb-1.5">{scheme.title}</h3>
                  <p className="text-xs text-[#CBD5E1] line-clamp-3 leading-relaxed">{scheme.eligibility}</p>
                </div>

                <div className="p-3 bg-[#020617]/60 border border-white/5 rounded-xl text-xs space-y-2">
                  <div>
                    <span className="text-[#64748B] block uppercase tracking-wider text-[9px] mb-0.5">Why Recommended</span>
                    <p className="text-white text-[11px] leading-relaxed">{scheme.whyRecommended}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Deadline: {new Date(scheme.deadline).toLocaleDateString()}</span>
                  <span className="px-2 py-0.5 bg-white/5 rounded text-[#CBD5E1]">{scheme.provider}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between">
                <span className="text-xs text-[#CBD5E1] font-semibold">{scheme.source}</span>
                <Button variant="secondary" size="sm" icon={Globe} onClick={() => alert('Redirecting to official government portal submission framework.')}>
                  Apply on Portal
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
