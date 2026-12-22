import React from 'react';

const Badge = ({ variant = 'default', children, className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center font-medium text-xs px-3 py-1 rounded-full transition-colors duration-200';

  const variants = {
    default: 'bg-navy/8 text-navy',
    dark: 'bg-white/10 text-white/90',
    gold: 'bg-gold/15 text-gold-hover',
  };

  const selectedVariant = variants[variant] || variants.default;

  return (
    <span className={`${baseStyles} ${selectedVariant} ${className}`} {...props}>
      {children}
    </span>
  );
};

export default Badge;