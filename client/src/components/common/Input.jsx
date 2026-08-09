import React from 'react';

export const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  icon: Icon,
  required = false,
  className = '',
  disabled = false,
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label htmlFor={name} className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]">
          {label} {required && <span className="text-[#EF4444]">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3.5 text-[#64748B] pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`
            w-full bg-[#0B1220] text-[#F8FAFC] placeholder-[#64748B] text-sm
            border ${error ? 'border-[#EF4444]' : 'border-white/10 hover:border-white/20 focus:border-[#3B82F6]'}
            rounded-[14px] py-2.5 ${Icon ? 'pl-10' : 'pl-4'} pr-4
            focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20 transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          {...props}
        />
      </div>
      {error && <span className="text-xs text-[#EF4444] mt-0.5">{error}</span>}
    </div>
  );
};
