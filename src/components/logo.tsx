import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function Logo({ size = "md", showText = true }: LogoProps) {
  const dimensions = {
    sm: { width: 32, height: 32, mark: "h-6 w-6" },
    md: { width: 48, height: 48, mark: "h-8 w-8" },
    lg: { width: 64, height: 64, mark: "h-10 w-10" },
  };

  const dim = dimensions[size];

  return (
    <div className="flex items-center gap-2">
      <svg
        width={dim.width}
        height={dim.height}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* T mark */}
        <rect x="8" y="6" width="20" height="4" rx="2" fill="#1a1a1a" />
        <rect x="14" y="10" width="8" height="28" rx="4" fill="#1a1a1a" />

        {/* P mark */}
        <rect x="32" y="10" width="8" height="28" rx="4" fill="#1a1a1a" />
        <path
          d="M 40 10 Q 50 10 50 20 Q 50 30 40 30"
          stroke="#1a1a1a"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Circle accent */}
        <circle cx="46" cy="20" r="5" fill="#1a1a1a" />
      </svg>

      {showText && (
        <span
          className={`font-semibold tracking-wider text-neutral-900 ${
            size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base"
          }`}
        >
          THRYFT
        </span>
      )}
    </div>
  );
}
