import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  onClick,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`
        bg-[#0B1220]/80 backdrop-blur-md border border-white/10 rounded-[18px] p-6
        ${hoverEffect ? 'hover:border-white/20 hover:bg-[#1E293B]/70 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300' : ''}
        ${glow ? 'shadow-glow-purple border-[#8B5CF6]/30' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
};
