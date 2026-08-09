import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Input } from '../components/common/Input';
import { Rocket, ShieldCheck, ArrowRight, Sparkles, CheckCircle2, ChevronRight, Check } from 'lucide-react';

export const OnboardingPage = () => {
  const { user, updateOnboarding } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState(user?.role || 'founder');
  const [loading, setLoading] = useState(false);

  // Form states
  const [founderData, setFounderData] = useState({
    vision: '',
    mission: '',
    story: ''
  });

  const [investorData, setInvestorData] = useState({
    companyName: '',
    investmentFirm: '',
    officialEmail: '',
    website: '',
    linkedin: '',
    panGst: 'DUMMY_PAN_GST_1234',
    investmentRangeMin: 100000,
    investmentRangeMax: 1000000,
    preferredIndustries: 'MedTech, FinTech, AI/ML',
    preferredStages: 'Seed, Early Stage',
    yearsExperience: 5
  });

  const handleNextStep = () => {
    setStep(2);
  };

  const handleCompleteOnboarding = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        role: selectedRole,
        onboardingCompleted: true
      };

      if (selectedRole === 'founder') {
        Object.assign(payload, founderData);
      } else {
        // Parse comma-separated strings to arrays
        const cleanInvestorData = {
          ...investorData,
          preferredIndustries: investorData.preferredIndustries.split(',').map(s => s.trim()),
          preferredStages: investorData.preferredStages.split(',').map(s => s.trim())
        };
        Object.assign(payload, cleanInvestorData);
      }

      await updateOnboarding(payload);
      // Wait for session sync
      setTimeout(() => {
        setLoading(false);
        navigate(selectedRole === 'founder' ? '/startups/new' : '/dashboard');
      }, 500);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden bg-[#020617]">
      <Card className="w-full max-w-2xl p-8 sm:p-10 relative z-10">
        
        {step === 1 ? (
          <div className="text-center space-y-6">
            <Badge variant="ai" className="mb-2">Step 1 of 2: Setup Workspace</Badge>
            <h2 className="text-3xl font-extrabold text-white">Welcome to ForgeFund AI</h2>
            <p className="text-sm text-[#CBD5E1] max-w-lg mx-auto">
              Select how you plan to use the platform. This configures your personalized dashboard workspace.
            </p>

            {/* Role Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left pt-4">
              <div
                onClick={() => setSelectedRole('founder')}
                className={`p-6 border rounded-[18px] cursor-pointer transition-all duration-200 ${
                  selectedRole === 'founder'
                    ? 'bg-purple-500/10 border-[#8B5CF6] shadow-lg shadow-purple-500/15'
                    : 'bg-[#0B1220] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-[#8B5CF6]">
                    <Rocket className="w-6 h-6" />
                  </div>
                  {selectedRole === 'founder' && <CheckCircle2 className="w-5 h-5 text-[#8B5CF6]" />}
                </div>
                <h3 className="text-base font-bold text-white mb-1">Founder</h3>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  Evaluate startup readiness, generate actionable growth roadmaps, practice investor pitch Q&As, and apply to investment programs.
                </p>
              </div>

              <div
                onClick={() => setSelectedRole('investor')}
                className={`p-6 border rounded-[18px] cursor-pointer transition-all duration-200 ${
                  selectedRole === 'investor'
                    ? 'bg-blue-500/10 border-[#3B82F6] shadow-lg shadow-blue-500/15'
                    : 'bg-[#0B1220] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-[#3B82F6]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  {selectedRole === 'investor' && <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />}
                </div>
                <h3 className="text-base font-bold text-white mb-1">Investor</h3>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  Post requirements, access pre-screened startup analysis, and manage your pipeline with dynamic indicators.
                </p>
              </div>
            </div>

            <div className="pt-4 flex justify-center">
              <Button variant="primary" size="lg" icon={ChevronRight} iconPosition="right" onClick={handleNextStep}>
                Configure Workspace
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <Badge variant="ai" className="mb-2">Step 2 of 2: Profile Registration</Badge>
              <h2 className="text-2xl font-bold text-white">
                {selectedRole === 'founder' ? 'Founder Profile Setup' : 'Investor Verification Profile'}
              </h2>
              <p className="text-xs text-[#CBD5E1] mt-1">Provide background parameters for customized evaluations</p>
            </div>

            <form onSubmit={handleCompleteOnboarding} className="space-y-4 text-left">
              {selectedRole === 'founder' ? (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#CBD5E1]">Startup Vision</label>
                    <textarea
                      value={founderData.vision}
                      onChange={(e) => setFounderData({ ...founderData, vision: e.target.value })}
                      placeholder="e.g. Accelerate oncology treatments globally using autonomous ML."
                      className="w-full bg-[#0B1220] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#CBD5E1]">Startup Mission</label>
                    <textarea
                      value={founderData.mission}
                      onChange={(e) => setFounderData({ ...founderData, mission: e.target.value })}
                      placeholder="e.g. Deploy highly accurate tumor segmentations directly to hospital workstations."
                      className="w-full bg-[#0B1220] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                      rows={3}
                      required
                    />
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Investment Firm Name"
                    value={investorData.investmentFirm}
                    onChange={(e) => setInvestorData({ ...investorData, investmentFirm: e.target.value })}
                    placeholder="e.g. Apex Ventures Seed Fund"
                    required
                  />

                  <Input
                    label="Official Business Email"
                    type="email"
                    value={investorData.officialEmail}
                    onChange={(e) => setInvestorData({ ...investorData, officialEmail: e.target.value })}
                    placeholder="e.g. partner@apexventures.com"
                    required
                  />

                  <Input
                    label="Firm Website"
                    value={investorData.website}
                    onChange={(e) => setInvestorData({ ...investorData, website: e.target.value })}
                    placeholder="e.g. https://apexventures.com"
                    required
                  />

                  <Input
                    label="LinkedIn Profile URL"
                    value={investorData.linkedin}
                    onChange={(e) => setInvestorData({ ...investorData, linkedin: e.target.value })}
                    placeholder="e.g. https://linkedin.com/in/meera-vc"
                    required
                  />

                  <Input
                    label="Preferred Industries (Comma separated)"
                    value={investorData.preferredIndustries}
                    onChange={(e) => setInvestorData({ ...investorData, preferredIndustries: e.target.value })}
                    placeholder="e.g. MedTech, FinTech, AI/ML"
                    required
                  />

                  <Input
                    label="Preferred Stages (Comma separated)"
                    value={investorData.preferredStages}
                    onChange={(e) => setInvestorData({ ...investorData, preferredStages: e.target.value })}
                    placeholder="e.g. Seed, Series A"
                    required
                  />

                  <Input
                    label="Minimum Ticket Size (USD)"
                    type="number"
                    value={investorData.investmentRangeMin}
                    onChange={(e) => setInvestorData({ ...investorData, investmentRangeMin: Number(e.target.value) })}
                    placeholder="100000"
                    required
                  />

                  <Input
                    label="Maximum Ticket Size (USD)"
                    type="number"
                    value={investorData.investmentRangeMax}
                    onChange={(e) => setInvestorData({ ...investorData, investmentRangeMax: Number(e.target.value) })}
                    placeholder="1000000"
                    required
                  />
                </div>
              )}

              <div className="pt-4 flex items-center justify-between gap-4">
                <Button variant="secondary" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button variant="primary" type="submit" icon={Check} isLoading={loading}>
                  Complete Setup
                </Button>
              </div>
            </form>
          </div>
        )}

      </Card>
    </div>
  );
};
