import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({
  variant = 'primary',
  size = 'md',
  to,
  href,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2';

  const variants = {
    primary: 'bg-gold text-navy hover:bg-gold-hover',
    outline: 'border-2 border-navy text-navy hover:bg-navy hover:text-white',
    ghost: 'text-text-muted hover:text-navy',
    'outline-dark': 'border-2 border-white text-white hover:bg-white hover:text-navy',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const combinedStyles = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedStyles} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedStyles} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  );
};

export default Button;