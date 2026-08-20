import React from 'react';

/**
 * KS Monogram SVG — Kashish's brand mark.
 * K + S lockup with a diamond focal dot in the negative space.
 * Thin shirorekha (horizontal rule) underneath.
 */
const KSMonogram = ({ color = '#000000', size = 28, showRule = true, accentColor = '#E9532C' }) => {
  const aspectRatio = 2.2;
  const width = size * aspectRatio;
  
  return (
    <svg
      width={width}
      height={size + (showRule ? 4 : 0)}
      viewBox="0 0 88 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kashish Oswal monogram"
      role="img"
    >
      {/* Shirorekha — flat top horizontal stroke */}
      <rect x="0" y="0" width="72" height="1.5" fill={color} />
      
      {/* Letter K */}
      <path
        d="M4 2L4 28M4 15L18 2M4 15L18 28"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Diamond focal dot */}
      <rect
        x="28"
        y="11"
        width="6"
        height="6"
        rx="0.5"
        transform="rotate(45 31 14)"
        fill={accentColor}
      />

      {/* Letter S */}
      <path
        d="M52 7C52 4.5 49.5 2.5 46 2.5C42.5 2.5 40 4.5 40 7C40 12 52 10 52 18C52 21 49.5 23.5 46 23.5C42.5 23.5 40 21.5 40 18"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Thin rule underneath (shirorekha echo) */}
      {showRule && (
        <rect x="0" y="32" width="56" height="0.75" fill={color} opacity="0.3" />
      )}
    </svg>
  );
};

export default KSMonogram;
