import React from 'react';

export const SkeletonLoader = ({
  type = 'card', // card | list | text | avatar
  count = 1,
  className = ''
}) => {
  const items = Array.from({ length: count });

  if (type === 'card') {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
        {items.map((_, i) => (
          <div key={i} className="bg-[#0B1220] border border-white/5 rounded-[18px] p-6 animate-pulse space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#1E293B] rounded-xl" />
              <div className="space-y-2 flex-1">
                <div className="h-4 bg-[#1E293B] rounded w-3/4" />
                <div className="h-3 bg-[#1E293B]/60 rounded w-1/2" />
              </div>
            </div>
            <div className="h-3 bg-[#1E293B]/60 rounded w-full" />
            <div className="h-3 bg-[#1E293B]/60 rounded w-5/6" />
            <div className="pt-4 flex items-center justify-between border-t border-white/5">
              <div className="h-6 w-20 bg-[#1E293B] rounded-full" />
              <div className="h-8 w-24 bg-[#1E293B] rounded-[14px]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((_, i) => (
        <div key={i} className="h-4 bg-[#1E293B] rounded animate-pulse w-full" />
      ))}
    </div>
  );
};
