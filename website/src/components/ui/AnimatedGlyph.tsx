"use client";

import { m } from "motion/react";

export default function AnimatedGlyph({
  className = "h-6 w-6",
  title = "juliandevelops glyph",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={title}
    >
      <rect width="120" height="120" rx="12" fill="#141414" />
      <g
        transform="translate(15,15) scale(0.75)"
        fill="none"
        stroke="#E6A23C"
        strokeWidth="10"
        strokeLinecap="square"
      >
        <m.path
          d="M12 44 V12 H44"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
        <m.path
          d="M76 12 H108 V44"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        />
        <m.path
          d="M12 76 V108 H44"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
        <m.path
          d="M76 108 H108 V76"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        />
        <g transform="translate(7.5,20.5)">
          <m.path
            d="M72 6 V52 A16 16 0 0 1 56 68 H46 A13 13 0 0 1 33 55 V48"
            strokeLinecap="butt"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </g>
      </g>
    </svg>
  );
}
