import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Github, Linkedin, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#020617] border-t border-white/5 pt-16 pb-12 text-[#CBD5E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-tr from-[#2563EB] to-[#8B5CF6] rounded-xl flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">ForgeFund AI</span>
            </Link>
            <p className="text-xs text-[#CBD5E1] leading-relaxed max-w-sm">
              ForgeFund AI is the active funding marketplace powered by explainable AI. We prepare startup founders with readiness scores & roadmaps while streamlining deal-flow triage for verified investors.
            </p>
            <div className="flex items-center gap-3 pt-2 text-[#64748B]">
              <span className="p-2 bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </span>
              <span className="p-2 bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </span>
              <span className="p-2 bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Core Modules Links */}
          <div>
            <h5 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">ForgeAI Suite</h5>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/ai/evaluation/demo" className="hover:text-[#8B5CF6] transition-colors">ForgeAI Evaluation</Link></li>
              <li><Link to="/ai/roadmap/demo" className="hover:text-[#8B5CF6] transition-colors">ForgeAI Roadmap</Link></li>
              <li><Link to="/ai/simulation/demo" className="hover:text-[#8B5CF6] transition-colors">ForgeAI Simulation</Link></li>
              <li><Link to="/marketplace/opportunities" className="hover:text-[#8B5CF6] transition-colors">ForgeAI Match</Link></li>
              <li><Link to="/schemes" className="hover:text-[#8B5CF6] transition-colors">Government Schemes</Link></li>
            </ul>
          </div>

          {/* Marketplace Links */}
          <div>
            <h5 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">Marketplace</h5>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/marketplace/opportunities" className="hover:text-white transition-colors">Investor Mandates</Link></li>
              <li><Link to="/marketplace/startups" className="hover:text-white transition-colors">Startup Directory</Link></li>
              <li><Link to="/marketplace/investors" className="hover:text-white transition-colors">Verified Investors</Link></li>
              <li><Link to="/applications" className="hover:text-white transition-colors">Application Tracker</Link></li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div>
            <h5 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">Trust & Legal</h5>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/legal/trust" className="hover:text-white transition-colors flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" /> Verification Protocol</Link></li>
              <li><Link to="/legal/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/legal/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/help" className="hover:text-white transition-colors">Help & FAQ</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© {new Date().getFullYear()} ForgeFund AI. Built with precision for startup founders and investors.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#10B981]" /> System Status: Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
