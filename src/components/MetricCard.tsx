"use client";

import React, { useState } from "react";

export interface MetricCardProps {
  title: string;
  value: string;
  change: {
    percentage: number;
    timeframe: string;
    isPositive: boolean;
  };
  gradient: "blue" | "emerald" | "violet" | "amber";
  icon: React.ReactNode;
}

const gradientStyles = {
  blue: {
    bg: "from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-500/20 hover:border-blue-500/40 dark:border-blue-500/30 dark:hover:border-blue-500/50",
    glow: "shadow-blue-500/5 dark:shadow-blue-500/10",
    badge: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
    accent: "bg-gradient-to-r from-blue-500 to-cyan-500",
  },
  emerald: {
    bg: "from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/20 dark:to-teal-500/20",
    text: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-500/20 hover:border-emerald-500/40 dark:border-emerald-500/30 dark:hover:border-emerald-500/50",
    glow: "shadow-emerald-500/5 dark:shadow-emerald-500/10",
    badge: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    accent: "bg-gradient-to-r from-emerald-500 to-teal-500",
  },
  violet: {
    bg: "from-violet-500/10 to-fuchsia-500/10 dark:from-violet-500/20 dark:to-fuchsia-500/20",
    text: "text-violet-600 dark:text-violet-400",
    border: "border-violet-500/20 hover:border-violet-500/40 dark:border-violet-500/30 dark:hover:border-violet-500/50",
    glow: "shadow-violet-500/5 dark:shadow-violet-500/10",
    badge: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
    accent: "bg-gradient-to-r from-violet-500 to-fuchsia-500",
  },
  amber: {
    bg: "from-amber-500/10 to-orange-500/10 dark:from-amber-500/20 dark:to-orange-500/20",
    text: "text-amber-600 dark:text-amber-400",
    border: "border-amber-500/20 hover:border-amber-500/40 dark:border-amber-500/30 dark:hover:border-amber-500/50",
    glow: "shadow-amber-500/5 dark:shadow-amber-500/10",
    badge: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
    accent: "bg-gradient-to-r from-amber-500 to-orange-500",
  },
};

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  gradient,
  icon,
}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const styles = gradientStyles[gradient];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border bg-white/70 p-6 backdrop-blur-xl transition-all duration-300 ease-out dark:bg-zinc-900/70 ${styles.border} ${styles.glow} hover:-translate-y-1 hover:shadow-lg`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Decorative Gradient Background overlay on hover */}
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-br opacity-0 transition-opacity duration-500 ease-out ${styles.bg} ${
          isHovered ? "opacity-100" : ""
        }`}
      />

      {/* Top Border Glow Accent Line */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-500 ease-out ${styles.accent} ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
          {title}
        </span>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 ${styles.badge} ${
            isHovered ? "scale-110 rotate-3" : ""
          }`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white transition-colors duration-300">
          {value}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
              change.isPositive
                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "bg-rose-500/10 text-rose-700 dark:text-rose-300"
            }`}
          >
            <svg
              className={`h-3 w-3 transition-transform duration-300 ${
                change.isPositive
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              } ${isHovered && change.isPositive ? "-translate-y-0.5" : ""} ${
                isHovered && !change.isPositive ? "translate-y-0.5" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {change.isPositive ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6"
                />
              )}
            </svg>
            {change.percentage}%
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {change.timeframe}
          </span>
        </div>

        {/* Mini Sparkline Visualization (CSS Micro-Animation) */}
        <div className="flex items-end gap-0.5 h-6">
          {[35, 45, 30, 50, 40, 60, 55].map((val, idx) => (
            <div
              key={idx}
              className={`w-1 rounded-t-sm transition-all duration-500 ${
                change.isPositive ? "bg-emerald-500/40" : "bg-rose-500/40"
              } ${isHovered ? "h-full" : "h-[40%]"}`}
              style={{
                height: isHovered ? `${val}%` : `${(idx % 3) * 15 + 20}%`,
                transitionDelay: `${idx * 40}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
