import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle, Loader2 } from 'lucide-react';

const DEFAULT_STEPS = [
  'Initializing ForgeAI Engine',
  'Reading Startup Proposal & Pitch Deck',
  'Analyzing Market Potential & Traction',
  'Evaluating Business Model & Unit Economics',
  'Calculating 10-Dimension Funding Readiness',
  'Matching Investor Criteria & Mandates',
  'Preparing Actionable Growth Roadmap',
  'Generating Explainable Insights',
  'Evaluation Completed'
];

export const ProgressSequence = ({
  steps = DEFAULT_STEPS,
  speedMs = 1200,
  onComplete,
  className = ''
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, speedMs);
      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, steps.length, speedMs, onComplete]);

  const progressPercent = Math.round(((currentIndex + 1) / steps.length) * 100);

  return (
    <div className={`flex flex-col items-center justify-center p-8 bg-[#0B1220]/90 border border-purple-500/20 rounded-[20px] shadow-2xl backdrop-blur-xl max-w-md mx-auto text-center ${className}`}>
      {/* Animated AI Icon Halo */}
      <div className="relative mb-6">
        <div className="absolute -inset-4 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] rounded-full blur-lg opacity-40 animate-pulse-glow" />
        <div className="relative w-16 h-16 bg-[#020617] border border-purple-500/40 rounded-2xl flex items-center justify-center text-[#8B5CF6] shadow-xl">
          {progressPercent === 100 ? (
            <CheckCircle className="w-8 h-8 text-[#10B981]" />
          ) : (
            <Sparkles className="w-8 h-8 animate-spin" style={{ animationDuration: '3s' }} />
          )}
        </div>
      </div>

      {/* Title */}
      <h4 className="text-lg font-bold text-[#F8FAFC] mb-1">ForgeAI Processing</h4>
      <p className="text-xs text-[#CBD5E1] mb-6">Explainable AI Analysis in Progress</p>

      {/* Progress Bar */}
      <div className="w-full bg-[#1E293B] h-2 rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899]"
          initial={{ width: '0%' }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Animated Contextual Text Step */}
      <div className="h-10 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2 text-sm font-medium text-[#F8FAFC]"
          >
            {progressPercent < 100 && <Loader2 className="w-4 h-4 text-[#8B5CF6] animate-spin" />}
            <span>{steps[currentIndex]}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      <span className="text-xs font-mono text-[#64748B] mt-4">{progressPercent}%</span>
    </div>
  );
};
