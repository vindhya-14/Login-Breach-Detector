import React, { useState, useEffect } from "react";
import { ShieldCheckIcon } from "./Icons";

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [pulseActive, setPulseActive] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseActive((prev) => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={`
        sticky top-0 z-50 transition-all duration-500 ease-out
        ${
          scrolled
            ? "bg-brand-secondary/80 backdrop-blur-md shadow-xl border-b border-brand-accent/20"
            : "bg-brand-secondary/50 backdrop-blur-sm"
        }
      `}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-600/10 animate-pulse opacity-30" />

      {/* Subtle top border animation */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-accent to-transparent animate-pulse" />

      <div className="container relative mx-auto px-4 py-4 max-w-4xl">
        <div className="flex items-center justify-between">
          {/* Main logo and title */}
          <div className="flex items-center gap-4 group">
            {/* Enhanced shield icon with multiple effects */}
            <div className="relative">
              <div
                className={`
                absolute inset-0 rounded-full bg-brand-accent/20 blur-md transition-all duration-300
                ${
                  pulseActive ? "scale-110 opacity-100" : "scale-100 opacity-50"
                }
              `}
              />
              <div className="relative bg-brand-secondary/80 p-2 rounded-xl border border-brand-accent/30 group-hover:border-brand-accent/60 transition-all duration-300 group-hover:scale-105 group-hover:rotate-2">
                <ShieldCheckIcon className="w-8 h-8 text-brand-accent group-hover:text-white transition-colors duration-300" />
              </div>
              {/* Security pulse rings */}
              <div className="absolute inset-0 rounded-xl border-2 border-brand-accent/30 animate-ping" />
              <div className="absolute inset-0 rounded-xl border border-brand-accent/20 animate-pulse" />
            </div>

            {/* Enhanced title with gradient text */}
            <div className="flex flex-col">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-gray-100 to-brand-accent bg-clip-text text-transparent group-hover:from-brand-accent group-hover:to-white transition-all duration-500">
                Login Breach Detector
              </h1>
              <p className="text-xs text-gray-400 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Advanced Security Monitoring
              </p>
            </div>
          </div>

          {/* Status indicators */}
          <div className="flex items-center gap-4">
            {/* Live status indicator */}
            <div className="flex items-center gap-2 bg-green-500/10 px-3 py-1.5 rounded-full border border-green-500/20">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
              <span className="text-xs font-medium text-green-400">Live</span>
            </div>

            {/* Scan count badge */}
            <div className="hidden sm:flex items-center gap-2 bg-brand-accent/10 px-3 py-1.5 rounded-full border border-brand-accent/20 hover:bg-brand-accent/20 transition-colors duration-300 cursor-pointer">
              <svg
                className="w-3 h-3 text-brand-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-xs font-medium text-brand-accent">
                24/7 Monitoring
              </span>
            </div>
          </div>
        </div>

        {/* Subtle progress bar (simulated security scan) */}
        <div className="mt-3 h-0.5 bg-brand-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-accent via-blue-400 to-purple-400 rounded-full animate-pulse opacity-60"
            style={{
              width: "100%",
              animation: "scan 4s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      {/* Custom keyframes for scan animation */}
      <style>{`
  @keyframes scan {
    0% { transform: translateX(-100%); }
    50% { transform: translateX(0%); }
    100% { transform: translateX(100%); }
  }
`}</style>
    </header>
  );
};
