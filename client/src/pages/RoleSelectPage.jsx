import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Rocket, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export const RoleSelectPage = () => {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden bg-[#020412]">
      {/* Dynamic background highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <Card className="w-full max-w-2xl p-8 sm:p-10 text-center relative z-10 border-white/10 bg-[#0B0A1C]/60 backdrop-blur-xl">
        <Badge variant="ai" className="mb-4">Portal Gateway</Badge>
        
        <h2 className="text-3xl font-black text-white tracking-tight mb-2">
          Select Your Portal
        </h2>
        <p className="text-xs text-[#CBD5E1] max-w-md mx-auto mb-8 leading-relaxed">
          Access the specialized ForgeFund AI workspace matching your operational role.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-left">
          {/* Founder Option Card */}
          <div
            onClick={() => handleSelect('founder')}
            className="p-6 bg-[#0E0F24] border border-purple-500/20 hover:border-purple-500/50 rounded-2xl cursor-pointer group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/10"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-[#8B5CF6]">
                <Rocket className="w-6 h-6 animate-pulse" />
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:translate-x-1 transition-transform" />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5 flex items-center gap-1.5">
              Founder Portal <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
            </h3>
            <p className="text-[11px] text-[#CBD5E1] leading-relaxed">
              Build your venture profile, check funding readiness metrics, complete roadmaps, and practice partner pitching.
            </p>
          </div>

          {/* Investor Option Card */}
          <div
            onClick={() => handleSelect('investor')}
            className="p-6 bg-[#070B14] border border-emerald-500/25 hover:border-[#10B981] rounded-2xl cursor-pointer group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#10B981]/10"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-[#10B981]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:translate-x-1 transition-transform" />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">
              Investor Intelligence
            </h3>
            <p className="text-[11px] text-[#CBD5E1] leading-relaxed">
              Submit credentials for verification, review pre-screened startup DNA summaries, analyze due diligence logs, and save deals.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
