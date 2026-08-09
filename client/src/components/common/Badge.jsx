import React from 'react';
import { CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';

export const Badge = ({
  children,
  variant = 'default', // default | verified | ai | success | warning | danger | role
  size = 'md', // sm | md
  className = '',
  showIcon = true
}) => {
  const base = 'inline-flex items-center gap-1.5 font-medium rounded-full border transition-all duration-200';
  
  const variants = {
    default: 'bg-white/5 text-[#CBD5E1] border-white/10',
    verified: 'bg-emerald-500/10 text-[#10B981] border-emerald-500/30 shadow-sm shadow-emerald-500/10',
    ai: 'bg-purple-500/10 text-[#8B5CF6] border-purple-500/30 shadow-sm shadow-purple-500/10',
    success: 'bg-emerald-500/10 text-[#10B981] border-emerald-500/20',
    warning: 'bg-amber-500/10 text-[#F59E0B] border-amber-500/20',
    danger: 'bg-rose-500/10 text-[#EF4444] border-rose-500/20',
    role: 'bg-blue-500/10 text-[#3B82F6] border-blue-500/20 capitalize'
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs font-semibold'
  };

  return (
    <span className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {showIcon && variant === 'verified' && <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />}
      {showIcon && variant === 'ai' && <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />}
      {showIcon && variant === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />}
      <span>{children}</span>
    </span>
  );
};
