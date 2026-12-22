import React from 'react';

const SlashDivider = ({ className = '', ...props }) => {
  return (
    <div className={`flex justify-center items-center my-4 ${className}`} {...props}>
      <svg
        width="80"
        height="12"
        viewBox="0 0 80 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-60 text-gold"
      >
        <line
          x1="10"
          y1="11"
          x2="70"
          y2="1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default SlashDivider;