import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Badge } from '../components/common/Badge';
import {
  Rocket,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Save,
  Globe,
  Github,
  Linkedin,
  FileText,
  Upload
} from 'lucide-react';

export const StartupWizardPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: 'Starlight Health AI',
    tagline: 'Autonomous AI Diagnostic Copilot for Oncology Clinics',
    industry: 'MedTech',
    stage: 'MVP',
    fundingRequired: 750000,
    problemStatement: 'Oncologists spend 40% of their daily shift manually sifting through patient MRI scans and pathology slides.',
    solution: 'Starlight AI integrates directly into hospital PACS systems, providing real-time tumor segmentation.',
    techStack: 'PyTorch, React, Node.js, DICOM API, PostgreSQL',
    revenueModel: 'Annual B2B SaaS license ($25k per site) plus scan usage fee.',
    targetMarket: 'Cancer research hospitals across US & EU',
    achievements: 'Clinical pilot completed at 3 research hospitals; HIPAA audit passed',
    website: 'https://starlighthealth.ai',
    github: 'https://github.com/starlight-health',
    linkedin: 'https://linkedin.com/company/starlight-health-ai',
    privacy: 'Public'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveDraft = async () => {
    try {
      await axios.post('/api/v1/startups', { ...formData, isDraft: true });
      alert('Draft saved successfully!');
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const techArray = formData.techStack.split(',').map(s => s.trim());
      const achievementsArray = formData.achievements.split(';').map(s => s.trim());
      const res = await axios.post('/api/v1/startups', {
        ...formData,
        techStack: techArray,
        achievements: achievementsArray
      });

      setLoading(false);
      if (res.data.success) {
        navigate(`/startups/${res.data.startup._id || res.data.startup.id}`);
      }
    } catch (error) {
      setLoading(false);
      console.error('Failed to create startup profile:', error);
      navigate('/startups/startup_starlight_01');
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-2xl mx-auto space-y-8 text-left">
      
      {/* Step progress bar */}
      <div className="space-y-4">
        <div className="flex justify-between items-center text-xs text-[#CBD5E1] font-mono">
          <Badge variant="ai">Setup Startup Profile</Badge>
          <span>Step {step} of 3</span>
        </div>
        
        <h1 className="text-3xl font-extrabold text-white">Create Startup</h1>
        <p className="text-xs text-[#CBD5E1]">Provide details about your venture below to configure your score.</p>
        
        {/* Simple Progress Tracker */}
        <div className="w-full bg-[#1E293B] h-1.5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <Card className="p-8 border border-white/10 bg-[#0B0A1C]/40 backdrop-blur-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="border-b border-white/5 pb-2.5">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-[#8B5CF6]" /> Core Details
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Startup Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Starlight Health AI"
                  required
                />
                <Input
                  label="One-line Tagline"
                  name="tagline"
                  value={formData.tagline}
                  onChange={handleChange}
                  placeholder="e.g. Real-time tumor segmentation copilot"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] block mb-1.5">Industry</label>
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="w-full bg-[#0B1220] border border-white/10 rounded-[14px] p-2.5 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  >
                    <option value="MedTech">MedTech</option>
                    <option value="FinTech">FinTech</option>
                    <option value="CleanTech">CleanTech</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="EdTech">EdTech</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="SaaS">Enterprise SaaS</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] block mb-1.5">Stage</label>
                  <select
                    name="stage"
                    value={formData.stage}
                    onChange={handleChange}
                    className="w-full bg-[#0B1220] border border-white/10 rounded-[14px] p-2.5 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  >
                    <option value="Idea">Idea Stage</option>
                    <option value="Prototype">Prototype</option>
                    <option value="MVP">MVP (Working Product)</option>
                    <option value="Revenue">Early Revenue</option>
                    <option value="Growth">Growth / Scale</option>
                  </select>
                </div>

                <Input
                  label="Funding Required ($ USD)"
                  type="number"
                  name="fundingRequired"
                  value={formData.fundingRequired}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="border-b border-white/5 pb-2.5">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#3B82F6]" /> Business Mechanics
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] block mb-1.5">Problem Statement</label>
                <textarea
                  name="problemStatement"
                  rows={3}
                  value={formData.problemStatement}
                  onChange={handleChange}
                  className="w-full bg-[#0B1220] border border-white/10 rounded-[14px] p-3 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] block mb-1.5">Solution</label>
                <textarea
                  name="solution"
                  rows={3}
                  value={formData.solution}
                  onChange={handleChange}
                  className="w-full bg-[#0B1220] border border-white/10 rounded-[14px] p-3 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>

              <Input
                label="Technology Stack (comma separated)"
                name="techStack"
                value={formData.techStack}
                onChange={handleChange}
                placeholder="PyTorch, React, Node.js, PostgreSQL"
              />

              <Input
                label="Revenue Model"
                name="revenueModel"
                value={formData.revenueModel}
                onChange={handleChange}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="border-b border-white/5 pb-2.5">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#10B981]" /> Verification Links
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input label="Website URL" name="website" value={formData.website} onChange={handleChange} icon={Globe} />
                <Input label="GitHub URL" name="github" value={formData.github} onChange={handleChange} icon={Github} />
                <Input label="LinkedIn Page" name="linkedin" value={formData.linkedin} onChange={handleChange} icon={Linkedin} />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] block mb-1.5">Key Achievements (semicolon separated)</label>
                <textarea
                  name="achievements"
                  rows={2}
                  value={formData.achievements}
                  onChange={handleChange}
                  className="w-full bg-[#0B1220] border border-white/10 rounded-[14px] p-3 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                />
              </div>

              <div className="p-4 bg-[#1E293B]/30 border border-dashed border-white/10 rounded-[14px] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-[#8B5CF6]" />
                  <div>
                    <span className="text-xs font-bold text-white block">Pitch Deck & Proposal Documents</span>
                    <span className="text-[10px] text-[#CBD5E1]">Upload PDF, PPTX or DOCX (Max 25MB)</span>
                  </div>
                </div>
                <Button variant="secondary" size="sm" icon={Upload} type="button">Upload File</Button>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] block mb-1.5">Visibility Setting</label>
                <select
                  name="privacy"
                  value={formData.privacy}
                  onChange={handleChange}
                  className="w-full bg-[#0B1220] border border-white/10 rounded-[14px] p-2.5 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                >
                  <option value="Public">Public (Visible in Find Investors directory)</option>
                  <option value="Verified Investors Only">Verified Investors Only</option>
                  <option value="Private">Private</option>
                </select>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-6 border-t border-white/10 flex items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={handleSaveDraft}
              icon={Save}
            >
              Save
            </Button>

            <div className="flex items-center gap-3">
              {step > 1 && (
                <Button type="button" variant="secondary" size="md" icon={ArrowLeft} onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              {step < 3 ? (
                <Button type="button" variant="primary" size="md" icon={ArrowRight} iconPosition="right" onClick={() => setStep(step + 1)}>
                  Continue
                </Button>
              ) : (
                <Button type="submit" variant="ai" size="md" icon={CheckCircle2} isLoading={loading}>
                  Submit
                </Button>
              )}
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
};
