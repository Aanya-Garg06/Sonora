import React from "react";

interface SonoraLogoProps {
  className?: string;
  color?: string;
}

export const SonoraLogo: React.FC<SonoraLogoProps> = ({
  className = "h-6 w-7",
  color = "currentColor",
}) => (
  <svg
    viewBox="0 0 36 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M18 14C13 8 5 4 3 9C1 14 7 19 18 14Z"
      fill={color}
      fillOpacity="0.45"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M18 14C23 8 31 4 33 9C35 14 29 19 18 14Z"
      fill={color}
      fillOpacity="0.45"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M16 15L11 26M20 15L25 26"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <circle cx="18" cy="14" r="3.4" fill={color} />
  </svg>
);
