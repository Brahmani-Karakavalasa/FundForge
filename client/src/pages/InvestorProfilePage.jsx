import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import {
  ShieldCheck,
  Globe,
  Linkedin,
  Briefcase,
  TrendingUp,
  Mail,
  Award,
  ArrowRight
} from 'lucide-react';

export const InvestorProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [investor, setInvestor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvestor = async () => {
      try {
        const res = await axios.get(`/api/v1/investors/${id}`);
        if (res.data.success) {
          setInvestor(res.data.investor);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInvestor();
  }, [id]);

  if (loading) return <div className="pt-32 max-w-5xl mx-auto px-4"><SkeletonLoader count={2} /></div>;

  const data = investor || {
    name: 'Meera Kapoor',
    organization: 'Horizon Capital VC',
    investorType: 'VC',
    investmentRange: { min: 250000, max: 2000000 },
    preferredIndustries: ['MedTech', 'AI/ML', 'FinTech', 'Enterprise SaaS'],
    preferredStages: ['Seed', 'Early Stage', 'Series A'],
    yearsExperience: 14,
    numberOfInvestments: 34,
    website: 'https://horizoncap.vc',
    linkedin: 'https://linkedin.com/in/meera-kapoor-vc',
    companyDescription: 'Lead investor in early-stage DeepTech and Healthcare AI startups across North America.',
    investmentPhilosophy: 'We back technical founders building defensible IP with clear regulatory pathways and high societal impact.',
    verificationBadge: true
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-5xl mx-auto space-y-8">
      {/* Top Profile Header */}
      <Card className="p-8 relative overflow-hidden bg-gradient-to-r from-[#0B1220] via-[#1E293B]/40 to-[#0B1220]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-gradient-to-tr from-[#2563EB] to-[#8B5CF6] rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shadow-xl shadow-purple-500/20">
              {data.name[0]}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-extrabold text-white">{data.name}</h1>
                {data.verificationBadge && <Badge variant="verified">Verified Investor</Badge>}
              </div>
              <p className="text-xs text-[#CBD5E1] font-semibold">{data.organization} • {data.investorType}</p>
              <div className="flex items-center gap-4 text-xs text-[#CBD5E1] mt-3">
                <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {data.website}</span>
                <span className="flex items-center gap-1"><Linkedin className="w-3.5 h-3.5" /> Profile</span>
              </div>
            </div>
          </div>

          <Button variant="primary" size="sm" icon={Mail} onClick={() => alert('Message channel opening framework requested!')}>
            Contact Fund
          </Button>
        </div>
      </Card>

      {/* Grid details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-sm font-bold text-white mb-3 border-b border-white/10 pb-3">Investment Philosophy</h3>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">{data.investmentPhilosophy}</p>
          </Card>

          <Card>
            <h3 className="text-sm font-bold text-white mb-3 border-b border-white/10 pb-3">Fund Description</h3>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">{data.companyDescription}</p>
          </Card>
        </div>

        {/* Focus parameters */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-sm font-bold text-white mb-4 border-b border-white/10 pb-3">Investment Focus</h3>
            <div className="space-y-3.5 text-xs">
              <div>
                <span className="text-[#64748B] block uppercase tracking-wider text-[9px] mb-1">Preferred Sectors</span>
                <div className="flex flex-wrap gap-1.5">
                  {data.preferredIndustries && data.preferredIndustries.map((ind, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-white/5 rounded text-[#CBD5E1]">{ind}</span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[#64748B] block uppercase tracking-wider text-[9px] mb-1">Preferred Stages</span>
                <div className="flex flex-wrap gap-1.5">
                  {data.preferredStages && data.preferredStages.map((stg, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-white/5 rounded text-[#CBD5E1]">{stg}</span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[#64748B] block uppercase tracking-wider text-[9px] mb-1">Investment Range</span>
                <span className="font-bold text-[#10B981]">${data.investmentRange?.min?.toLocaleString()} - ${data.investmentRange?.max?.toLocaleString()} USD</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
