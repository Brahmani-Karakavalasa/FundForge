import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Sparkles,
  Briefcase,
  Building2,
  FileCheck,
  Award,
  PlusCircle,
  X,
  Compass,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // Controlled by context
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { id: 'act-eval', title: 'Run ForgeAI Startup Evaluation', icon: Sparkles, cat: 'AI Action', path: '/ai/evaluation/demo' },
    { id: 'act-create-startup', title: 'Create Startup Profile', icon: PlusCircle, cat: 'Founder Action', path: '/startups/new' },
    { id: 'act-post-req', title: 'Post Investment Mandate', icon: Briefcase, cat: 'Investor Action', path: '/marketplace/opportunities' },
    { id: 'act-schemes', title: 'Discover Government Schemes', icon: Award, cat: 'AI Action', path: '/schemes' },
    { id: 'act-market-opps', title: 'Browse Investor Opportunities', icon: Compass, cat: 'Marketplace', path: '/marketplace/opportunities' },
    { id: 'act-startups', title: 'Discover Startups (Investor View)', icon: Building2, cat: 'Marketplace', path: '/marketplace/startups' },
    { id: 'act-apps', title: 'Open Application Tracker', icon: FileCheck, cat: 'Navigation', path: '/applications' },
  ];

  const filtered = actions.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.cat.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#020617]/80 backdrop-blur-md"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-[#0B1220] border border-white/10 rounded-[20px] shadow-2xl overflow-hidden z-10"
        >
          {/* Input Box */}
          <div className="flex items-center px-4 border-b border-white/10">
            <Search className="w-5 h-5 text-[#64748B] mr-3" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command, search startups, investors, or schemes... (ESC to close)"
              className="w-full py-4 bg-transparent text-[#F8FAFC] placeholder-[#64748B] text-sm focus:outline-none"
            />
            <button onClick={onClose} className="p-1 text-[#64748B] hover:text-[#F8FAFC] rounded-lg">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#CBD5E1]">
                No matching commands found for "<span className="text-[#F8FAFC] font-semibold">{query}</span>"
              </div>
            ) : (
              <div className="space-y-1">
                {filtered.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(item.path)}
                      className="flex items-center justify-between px-3.5 py-3 rounded-[12px] hover:bg-[#1E293B] cursor-pointer text-sm group transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/5 rounded-lg text-[#8B5CF6] group-hover:text-white transition-colors">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-medium text-[#F8FAFC] group-hover:text-[#3B82F6] transition-colors">
                            {item.title}
                          </p>
                          <span className="text-[11px] text-[#64748B] uppercase tracking-wider">{item.cat}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#64748B] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer controls */}
          <div className="px-4 py-2.5 bg-[#020617]/60 border-t border-white/5 flex items-center justify-between text-[11px] text-[#64748B]">
            <span>ForgeFund AI Command Palette</span>
            <div className="flex items-center gap-3">
              <span><kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px]">↑↓</kbd> Navigate</span>
              <span><kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px]">↵</kbd> Select</span>
              <span><kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px]">ESC</kbd> Close</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
