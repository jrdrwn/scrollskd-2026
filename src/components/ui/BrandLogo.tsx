import React from "react";

export function BrandLogo({
  size = 36,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rounded warm-charcoal badge */}
      <rect width="64" height="64" rx="16" fill="#1F221F" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        stroke="rgba(230,228,223,0.14)"
        strokeWidth="2"
      />
      {/* Back stacked scroll card */}
      <rect
        x="16"
        y="12"
        width="32"
        height="10"
        rx="5"
        fill="#E6E4DF"
        fillOpacity="0.24"
      />
      {/* Main active scroll card */}
      <rect x="13" y="20" width="38" height="32" rx="10" fill="#6EA383" />
      {/* Upward scroll chevron inside card */}
      <path
        d="M23.5 39L32 30.5L40.5 39"
        stroke="#141815"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle bottom bar cue */}
      <rect x="25" y="43.5" width="14" height="3" rx="1.5" fill="#141815" fillOpacity="0.65" />
      {/* Warm amber spark dot */}
      <circle cx="49" cy="15" r="4.5" fill="#D4A36A" />
    </svg>
  );
}
