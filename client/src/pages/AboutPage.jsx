import React from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export const AboutPage = () => {
  const team = [
    { name: 'Meera Kapoor', role: 'Head of Investment Strategy', desc: 'Former Partner at Apex Ventures with 14+ years of local VC network experience.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150' },
    { name: 'Ananya Sharma', role: 'Head of Product Innovation', desc: 'Researcher in explainable AI modeling and deep neural networks at Stanford.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' }
  ];

  const technologies = [
    { name: 'MERN Stack', desc: 'MongoDB, Express, React, and Node.js for scalable web infrastructure.' },
    { name: 'PyTorch & Transformers', desc: 'Local models fine-tuned to predict investor match objections.' },
    { name: 'Tailwind CSS', desc: 'Utility-first styling with custom light and dark slate layouts.' }
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-5xl mx-auto space-y-12 text-left">
      <div className="text-center space-y-4">
        <Badge variant="ai">About Platform</Badge>
        <h1 className="text-4xl font-extrabold text-white">Our Mission & Vision</h1>
        <p className="text-sm text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
          Democratizing startup fundraising using explainable AI to bypass cold pitches and establish transparent compatibility metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="p-6 space-y-3">
          <h3 className="text-base font-bold text-white uppercase tracking-wider">🎯 Platform Mission</h3>
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            To prepare early-stage founders to handle core partner-level objections before they meet real funds, ensuring capital allocation reaches high-quality ventures.
          </p>
        </Card>

        <Card className="p-6 space-y-3">
          <h3 className="text-base font-bold text-white uppercase tracking-wider">👁️ Platform Vision</h3>
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            An open marketplace where matching is based on actual stage compatibility, technical documentation validation, and regulatory clarity rather than warm introductions.
          </p>
        </Card>
      </div>

      {/* Why ForgeFund */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white border-b border-white/5 pb-2">Why ForgeFund AI</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h4 className="text-xs font-mono text-[#3B82F6] uppercase font-bold">1. Dynamic Score Evaluation</h4>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">Bypasses fixed benchmarks to calculate funding scores based on the startup's stage, team size, and documents.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-mono text-[#10B981] uppercase font-bold">2. Explainable Matches</h4>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">Provides explicit reasons for matched opportunities rather than black-box algorithms.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-mono text-[#8B5CF6] uppercase font-bold">3. Investor Objections Practice</h4>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">Practice pitching simulated objections on hospital cycles, GPU inference costs, or sandboxes.</p>
          </div>
        </div>
      </div>

      {/* Dummy Team */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white border-b border-white/5 pb-2">Leadership Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {team.map((t, idx) => (
            <Card key={idx} className="p-6 flex items-start gap-4">
              <img src={t.img} alt={t.name} className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0" />
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-white">{t.name}</h4>
                <span className="text-xs font-mono text-[#3B82F6] uppercase font-bold block">{t.role}</span>
                <p className="text-[11px] text-[#CBD5E1] leading-relaxed">{t.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white border-b border-white/5 pb-2">Technologies Used</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {technologies.map((t, idx) => (
            <div key={idx} className="p-4 bg-white/5 border border-white/5 rounded-xl text-left">
              <span className="text-xs font-bold text-white block">{t.name}</span>
              <p className="text-[10px] text-[#CBD5E1] mt-1 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <Card className="p-6 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contact Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-[#CBD5E1]">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#3B82F6]" />
            <span>info@forgefund.ai</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#10B981]" />
            <span>+1 (555) 019-2834</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#8B5CF6]" />
            <span>San Francisco, CA</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
