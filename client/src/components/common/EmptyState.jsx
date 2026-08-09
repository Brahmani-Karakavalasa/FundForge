import React from 'react';
import { Button } from './Button';
import { FolderOpen } from 'lucide-react';

export const EmptyState = ({
  icon: Icon = FolderOpen,
  title = 'No Items Found',
  description = 'There are no records to display right now.',
  actionLabel,
  onAction,
  actionIcon,
  className = ''
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-10 text-center bg-[#0B1220]/50 border border-dashed border-white/10 rounded-[18px] ${className}`}>
      <div className="w-14 h-14 bg-[#1E293B]/80 rounded-2xl flex items-center justify-center text-[#8B5CF6] mb-4 border border-white/5 shadow-inner">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-base font-bold text-[#F8FAFC] mb-1">{title}</h3>
      <p className="text-xs text-[#CBD5E1] max-w-sm mb-6 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" icon={actionIcon} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
