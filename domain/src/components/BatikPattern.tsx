// Subtle songket / batik-inspired SVG pattern used as a decorative overlay.
// Renders as a tileable background at low opacity so it adds visual texture
// without competing with content.

import { useId } from "react";

type Props = {
  className?: string;
  color?: string; // any CSS color
  opacity?: number;
  size?: number; // tile size in px
};

export function BatikPattern({ className = "", color = "currentColor", opacity = 0.08, size = 56 }: Props) {
  const reactId = useId();
  const id = `batik-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          {/* pucuk rebung — bamboo shoot motif */}
          <path
            d={`M${size / 2} 4 L${size - 6} ${size - 6} L6 ${size - 6} Z`}
            fill="none"
            stroke={color}
            strokeWidth="1.2"
          />
          <circle cx={size / 2} cy={size / 2} r="3" fill={color} />
          <circle cx="6" cy="6" r="1.5" fill={color} />
          <circle cx={size - 6} cy="6" r="1.5" fill={color} />
          <path
            d={`M${size / 2} ${size / 2 + 6} q6 6 0 ${size / 2 - 8} q-6 -${size / 2 - 14} 0 -${size / 2 - 8}`}
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
