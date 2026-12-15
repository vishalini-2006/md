import React from "react";

interface LogoProps {
  variant?: "icon" | "full" | "stacked";
  size?: "sm" | "md" | "lg";
  className?: string;
  iconClassName?: string;
}

export default function Logo({
  variant = "full",
  size = "sm",
  className = "",
  iconClassName = "text-white"
}: LogoProps) {
  // SVG of the custom modern MD emblem matching the uploaded logo
  const renderIcon = () => (
    <svg
      viewBox="0 0 900 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-auto select-none ${iconClassName}`}
    >
      {/* Outer Outline Letter M */}
      <path
        d="M 150,470 L 150,130 L 225,130 L 225,290 L 315,190 L 490,365 L 540,315 L 440,215 L 540,115 L 465,115 L 315,265 L 225,175 L 225,130"
        stroke="currentColor"
        strokeWidth="16"
        // strokeLinecap="miter"
        strokeLinejoin="miter"
      />
      {/* Outer Outline Letter D */}
      <path
        d="M 425,470 L 610,470 C 725,470 770,390 770,300 C 770,210 725,130 610,130 L 535,130 L 425,240 L 425,470 Z"
        stroke="currentColor"
        strokeWidth="16"
        // strokeLinecap="miter"
        strokeLinejoin="miter"
      />
      {/* Inner D cutout */}
      <path
        d="M 505,395 L 595,395 C 670,395 700,350 700,300 C 700,250 670,205 595,205 L 505,205 Z"
        stroke="currentColor"
        strokeWidth="16"
        // strokeLinecap="miter"
        strokeLinejoin="miter"
      />
    </svg>
  );

  if (variant === "icon") {
    const iconHeights = {
      sm: "h-5",
      md: "h-7",
      lg: "h-10"
    };
    return (
      <div className={`flex items-center justify-center ${iconHeights[size]} ${className}`}>
        {renderIcon()}
      </div>
    );
  }

  if (variant === "stacked") {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {/* Large icon segment */}
        <div className="h-12 mb-2 flex items-center justify-center">
          {renderIcon()}
        </div>
        
        {/* Main Brand Title */}
        <div className="font-display font-black text-sm tracking-[0.15em] text-white leading-tight uppercase">
          Merydian Data
        </div>
        
        {/* Subtitle / Slogan segment */}
        <div className="font-mono text-[8px] font-bold tracking-[0.3em] text-neutral-400 mt-0.5 uppercase">
          Solution
        </div>
      </div>
    );
  }

  // Size configurations for "full" horizontal lockup
  const config = {
    sm: {
      height: "h-5",
      dividerHeight: "h-3.5",
      spacing: "space-x-2.5",
      titleSize: "text-xs tracking-[0.06em]",
      subSize: "text-[7.5px] tracking-[0.18em] mt-0.5"
    },
    md: {
      height: "h-7",
      dividerHeight: "h-5",
      spacing: "space-x-3.5",
      titleSize: "text-sm tracking-[0.08em]",
      subSize: "text-[9px] tracking-[0.25em] mt-1"
    },
    lg: {
      height: "h-9",
      dividerHeight: "h-6.5",
      spacing: "space-x-4",
      titleSize: "text-base tracking-[0.1em]",
      subSize: "text-[10px] tracking-[0.3em] mt-1"
    }
  };

  const current = config[size];

  // Default "full" horizontal lockup
  return (
    <div className={`flex items-center ${current.spacing} ${className}`}>
      {/* Icon frame */}
      <div className={`${current.height} flex items-center justify-center`}>
        {renderIcon()}
      </div>

      {/* Typography Divider */}
      <div className={`${current.dividerHeight} w-[1px] bg-neutral-800`} />

      {/* Text lockup */}
      <div className="flex flex-col justify-center">
        <span className={`font-display font-extrabold ${current.titleSize} text-white leading-none uppercase`}>
          Merydian
        </span>
        <span className={`${current.subSize} block text-neutral-400 font-mono uppercase leading-none`}>
          Data Solution
        </span>
      </div>
    </div>
  );
}
