import React, { useState, useEffect } from "react";
import { LockClosedIcon, ExclamationTriangleIcon } from "./Icons";
import type { Breach } from "../types";

interface BreachResultsProps {
  breaches: Breach[];
}

const DataClassIcon: React.FC<{ dataClass: string }> = ({ dataClass }) => {
  const iconMap: {
    [key: string]: { icon: React.ReactNode; color: string; severity: number };
  } = {
    Passwords: {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
      color: "text-red-400",
      severity: 5,
    },
    "Email addresses": {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "text-orange-400",
      severity: 4,
    },
    "IP addresses": {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"
          />
        </svg>
      ),
      color: "text-blue-400",
      severity: 3,
    },
    Usernames: {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
      color: "text-green-400",
      severity: 2,
    },
    "Phone numbers": {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      color: "text-purple-400",
      severity: 3,
    },
    "Social security numbers": {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      color: "text-red-500",
      severity: 5,
    },
  };

  const item = iconMap[dataClass] || {
    icon: <LockClosedIcon className="w-4 h-4" />,
    color: "text-slate-400",
    severity: 1,
  };

  return (
    <div className={`${item.color} relative`}>
      {item.icon}
      {item.severity >= 4 && (
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
      )}
    </div>
  );
};

const SeverityBadge: React.FC<{
  severity: "Low" | "Medium" | "High" | "Critical";
}> = ({ severity }) => {
  const config = {
    Low: {
      bg: "bg-green-500/20",
      text: "text-green-400",
      border: "border-green-500/30",
      icon: "🟢",
    },
    Medium: {
      bg: "bg-yellow-500/20",
      text: "text-yellow-400",
      border: "border-yellow-500/30",
      icon: "🟡",
    },
    High: {
      bg: "bg-orange-500/20",
      text: "text-orange-400",
      border: "border-orange-500/30",
      icon: "🟠",
    },
    Critical: {
      bg: "bg-red-500/20",
      text: "text-red-400",
      border: "border-red-500/30",
      icon: "🔴",
    },
  };

  const style = config[severity];

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border}`}
    >
      <span>{style.icon}</span>
      {severity}
    </div>
  );
};

const getSeverity = (
  pwnCount: number,
  hasPasswords: boolean
): "Low" | "Medium" | "High" | "Critical" => {
  if (hasPasswords && pwnCount > 1000000) return "Critical";
  if (hasPasswords || pwnCount > 5000000) return "High";
  if (pwnCount > 100000) return "Medium";
  return "Low";
};

export const BreachResults: React.FC<BreachResultsProps> = ({ breaches }) => {
  const [expandedBreach, setExpandedBreach] = useState<string | null>(null);
  const [visibleBreaches, setVisibleBreaches] = useState(3);
  const [animatedCounts, setAnimatedCounts] = useState<{
    [key: string]: number;
  }>({});

  // Animate numbers counting up
  useEffect(() => {
    breaches.forEach((breach, index) => {
      const timer = setTimeout(() => {
        let current = 0;
        const target = breach.PwnCount;
        const increment = target / 50;
        const counter = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(counter);
          }
          setAnimatedCounts((prev) => ({
            ...prev,
            [breach.Name]: Math.floor(current),
          }));
        }, 30);
      }, index * 200);

      return () => clearTimeout(timer);
    });
  }, [breaches]);

  const totalAffected = breaches.reduce(
    (sum, breach) => sum + breach.PwnCount,
    0
  );
  const criticalBreaches = breaches.filter(
    (breach) =>
      getSeverity(breach.PwnCount, breach.DataClasses.includes("Passwords")) ===
      "Critical"
  ).length;

  const toggleExpand = (breachName: string) => {
    setExpandedBreach(expandedBreach === breachName ? null : breachName);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 30) return `${diffDays} days ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  if (breaches.length === 0) {
    return (
      <div className="mt-8 text-center py-12">
        <div className="w-24 h-24 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center">
          <svg
            className="w-12 h-12 text-green-400"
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
        </div>
        <h3 className="text-2xl font-bold text-green-400 mb-2">
          No Breaches Found! 🎉
        </h3>
        <p className="text-slate-400">
          Your email hasn't appeared in any known data breaches.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Statistics Header */}
      <div className="bg-gradient-to-r from-red-500/10 via-orange-500/10 to-red-500/10 p-6 rounded-2xl border border-red-500/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold flex items-center gap-3">
            <div className="relative">
              <ExclamationTriangleIcon className="w-8 h-8 text-red-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            </div>
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Security Alert
            </span>
          </h3>
          <div className="text-right">
            <div className="text-3xl font-bold text-red-400">
              {animatedCounts["total"] || totalAffected.toLocaleString()}
            </div>
            <div className="text-xs text-slate-400">Total exposures</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-brand-secondary/50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-red-400">
              {breaches.length}
            </div>
            <div className="text-sm text-slate-400">Breaches found</div>
          </div>
          <div className="bg-brand-secondary/50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-orange-400">
              {criticalBreaches}
            </div>
            <div className="text-sm text-slate-400">Critical incidents</div>
          </div>
          <div className="bg-brand-secondary/50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-yellow-400">
              {Math.max(
                ...breaches.map((b) => new Date(b.BreachDate).getFullYear())
              )}
            </div>
            <div className="text-sm text-slate-400">Most recent year</div>
          </div>
        </div>
      </div>

      {/* Breach Cards */}
      <div className="space-y-4">
        {breaches.slice(0, visibleBreaches).map((breach, index) => {
          const isExpanded = expandedBreach === breach.Name;
          const severity = getSeverity(
            breach.PwnCount,
            breach.DataClasses.includes("Passwords")
          );
          const hasPasswords = breach.DataClasses.includes("Passwords");

          return (
            <div
              key={breach.Name}
              className={`
                relative overflow-hidden transition-all duration-500 rounded-2xl
                ${
                  hasPasswords
                    ? "bg-gradient-to-r from-red-500/5 via-brand-secondary to-red-500/5 border border-red-500/20 shadow-lg shadow-red-500/10"
                    : "bg-brand-secondary border border-slate-700 hover:border-brand-accent"
                }
                ${isExpanded ? "scale-[1.02]" : "hover:scale-[1.01]"}
              `}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: "slideInUp 0.6s ease-out forwards",
              }}
            >
              {/* Severity indicator stripe */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${
                  severity === "Critical"
                    ? "bg-gradient-to-r from-red-500 to-red-600"
                    : severity === "High"
                    ? "bg-gradient-to-r from-orange-500 to-orange-600"
                    : severity === "Medium"
                    ? "bg-gradient-to-r from-yellow-500 to-yellow-600"
                    : "bg-gradient-to-r from-green-500 to-green-600"
                }`}
              />

              <div className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-xl font-semibold text-white">
                        {breach.Title}
                      </h4>
                      <SeverityBadge severity={severity} />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-3">
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3a4 4 0 118 0v4m-4 8a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        Breached {formatDate(breach.BreachDate)}
                      </div>

                      {hasPasswords && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-red-500/20 rounded-full text-red-400 text-xs font-medium">
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                            />
                          </svg>
                          Passwords Exposed
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-3xl font-bold text-red-400">
                      {(animatedCounts[breach.Name] || 0).toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-400">
                      accounts affected
                    </div>
                  </div>
                </div>

                {/* Data Classes */}
                <div className="mb-4">
                  <h5 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-brand-accent"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                    Compromised Data
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {breach.DataClasses.map((dc) => (
                      <div
                        key={dc}
                        className={`
                          flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105
                          ${
                            dc === "Passwords"
                              ? "bg-red-500/20 text-red-400 border border-red-500/30"
                              : "bg-slate-700/50 text-slate-300 border border-slate-600"
                          }
                        `}
                      >
                        <DataClassIcon dataClass={dc} />
                        <span>{dc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Description (collapsible) */}
                <div className="mb-4">
                  <button
                    onClick={() => toggleExpand(breach.Name)}
                    className="flex items-center gap-2 text-sm font-medium text-brand-accent hover:text-white transition-colors duration-200"
                  >
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                    {isExpanded ? "Hide Details" : "Show Details"}
                  </button>
                </div>

                {/* Expanded content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="p-4 bg-brand-secondary/50 rounded-xl border border-slate-700">
                    <p
                      className="text-slate-300 text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: breach.Description }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Load More Button */}
      {visibleBreaches < breaches.length && (
        <div className="text-center">
          <button
            onClick={() =>
              setVisibleBreaches((prev) => Math.min(prev + 3, breaches.length))
            }
            className="px-6 py-3 bg-gradient-to-r from-brand-accent to-blue-600 hover:from-brand-accent-dark hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Load {Math.min(3, breaches.length - visibleBreaches)} More Breaches
          </button>
        </div>
      )}

      {/* Custom animations */}
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};
