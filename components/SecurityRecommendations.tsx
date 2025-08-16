import React, { useState, useEffect } from "react";
import type { AiAdvice, ActionStep } from "../types";
import { LightBulbIcon } from "./Icons";

interface SecurityRecommendationsProps {
  advice: AiAdvice;
}

interface ExtendedActionStep extends ActionStep {
  priority: "Critical" | "High" | "Medium" | "Low";
  difficulty: "Easy" | "Medium" | "Hard";
  timeEstimate: string;
  impact: number; // 1-5 scale
  category: string;
}

const ActionStepItem: React.FC<{
  step: ExtendedActionStep;
  onToggle: () => void;
  index: number;
  isNew?: boolean;
}> = ({ step, onToggle, index, isNew = false }) => {
  const [justCompleted, setJustCompleted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleToggle = () => {
    if (!step.isCompleted) {
      setJustCompleted(true);
      setTimeout(() => setJustCompleted(false), 2000);
    }
    onToggle();
  };

  const priorityConfig = {
    Critical: {
      bg: "bg-red-500/10 border-red-500/30",
      text: "text-red-400",
      icon: "🚨",
      badge: "bg-red-500/20 text-red-400 border-red-500/30",
    },
    High: {
      bg: "bg-orange-500/10 border-orange-500/30",
      text: "text-orange-400",
      icon: "⚡",
      badge: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    },
    Medium: {
      bg: "bg-yellow-500/10 border-yellow-500/30",
      text: "text-yellow-400",
      icon: "⭐",
      badge: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    },
    Low: {
      bg: "bg-green-500/10 border-green-500/30",
      text: "text-green-400",
      icon: "✅",
      badge: "bg-green-500/20 text-green-400 border-green-500/30",
    },
  };

  const difficultyIcons = {
    Easy: "🟢",
    Medium: "🟡",
    Hard: "🔴",
  };

  const config = priorityConfig[step.priority];

  return (
    <div
      className={`
        relative overflow-hidden rounded-xl transition-all duration-500 border
        ${
          step.isCompleted
            ? "bg-green-500/5 border-green-500/20 opacity-75"
            : `${config.bg} hover:scale-[1.02] hover:shadow-lg`
        }
        ${justCompleted ? "animate-pulse ring-4 ring-green-400/50" : ""}
        ${isNew ? "animate-slideInUp" : ""}
      `}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Completion celebration effect */}
      {justCompleted && (
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 via-emerald-400/20 to-green-400/20 animate-pulse z-10 pointer-events-none" />
      )}

      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Custom checkbox */}
          <div className="relative flex-shrink-0 mt-1">
            <input
              type="checkbox"
              checked={step.isCompleted}
              onChange={handleToggle}
              className="sr-only"
            />
            <div
              onClick={handleToggle}
              className={`
                w-6 h-6 rounded-lg cursor-pointer transition-all duration-300 flex items-center justify-center border-2
                ${
                  step.isCompleted
                    ? "bg-green-500 border-green-500 scale-110"
                    : "bg-transparent border-slate-500 hover:border-brand-accent hover:bg-brand-accent/10"
                }
              `}
            >
              {step.isCompleted && (
                <svg
                  className="w-4 h-4 text-white animate-scale-in"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </div>
          </div>

          <div className="flex-1">
            {/* Header with badges */}
            <div className="flex items-start justify-between gap-3 mb-2">
              <h5
                className={`
                font-semibold text-lg transition-all duration-300
                ${
                  step.isCompleted
                    ? "line-through text-slate-400"
                    : "text-white"
                }
              `}
              >
                {step.title}
              </h5>

              <div className="flex items-center gap-2 flex-shrink-0">
                <div
                  className={`px-2 py-1 rounded-full text-xs font-medium border ${config.badge}`}
                >
                  {config.icon} {step.priority}
                </div>
                <div className="px-2 py-1 rounded-full text-xs font-medium bg-slate-700/50 text-slate-300 border border-slate-600">
                  {difficultyIcons[step.difficulty]} {step.difficulty}
                </div>
              </div>
            </div>

            {/* Meta information */}
            <div className="flex items-center gap-4 mb-3 text-sm text-slate-400">
              <div className="flex items-center gap-1">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {step.timeEstimate}
              </div>
              <div className="flex items-center gap-1">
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Impact: {step.impact}/5
              </div>
              <div className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs">
                {step.category}
              </div>
            </div>

            {/* Description */}
            <p
              className={`
              text-sm leading-relaxed transition-all duration-300
              ${step.isCompleted ? "text-slate-500" : "text-slate-300"}
            `}
            >
              {step.details}
            </p>

            {/* Expandable details */}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="mt-3 text-xs text-brand-accent hover:text-white transition-colors duration-200 flex items-center gap-1"
            >
              <svg
                className={`w-3 h-3 transition-transform duration-200 ${
                  showDetails ? "rotate-90" : ""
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
              {showDetails ? "Hide details" : "Show details"}
            </button>

            {/* Additional details */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                showDetails ? "max-h-32 opacity-100 mt-3" : "max-h-0 opacity-0"
              }`}
            >
              <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-700/50 text-sm text-slate-400">
                <p>
                  💡 <strong>Why this matters:</strong> This step significantly
                  improves your security posture by addressing a common attack
                  vector.
                </p>
                <p className="mt-2">
                  🔧 <strong>Getting help:</strong> If you need assistance, most
                  platforms have detailed help guides or customer support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SecurityScoreWidget: React.FC<{
  completedCount: number;
  totalCount: number;
  criticalCompleted: number;
  totalCritical: number;
}> = ({ completedCount, totalCount, criticalCompleted, totalCritical }) => {
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const criticalProgress =
    totalCritical > 0 ? (criticalCompleted / totalCritical) * 100 : 0;

  // Calculate security score (weighted towards critical items)
  const securityScore = Math.round(progress * 0.7 + criticalProgress * 0.3);

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-400";
    if (score >= 70) return "text-yellow-400";
    if (score >= 50) return "text-orange-400";
    return "text-red-400";
  };

  const getScoreMessage = (score: number) => {
    if (score >= 90) return { emoji: "🛡️", text: "Excellent Security!" };
    if (score >= 70) return { emoji: "🔒", text: "Good Security" };
    if (score >= 50) return { emoji: "⚠️", text: "Moderate Security" };
    return { emoji: "🚨", text: "Security Risk" };
  };

  const scoreInfo = getScoreMessage(securityScore);

  return (
    <div className="bg-gradient-to-br from-brand-accent/10 via-blue-600/10 to-purple-600/10 rounded-2xl p-6 border border-brand-accent/20">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-lg font-semibold text-white flex items-center gap-2">
            {scoreInfo.emoji} Security Score
          </h4>
          <p className="text-sm text-slate-400">
            Your overall security posture
          </p>
        </div>
        <div className={`text-4xl font-bold ${getScoreColor(securityScore)}`}>
          {securityScore}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-300">Overall Progress</span>
            <span className="text-white font-medium">
              {completedCount} / {totalCount}
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-brand-accent to-blue-500 h-2 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-red-300">Critical Actions</span>
            <span className="text-white font-medium">
              {criticalCompleted} / {totalCritical}
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${criticalProgress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-slate-900/50 rounded-lg">
        <p className={`text-sm font-medium ${getScoreColor(securityScore)}`}>
          {scoreInfo.text}
        </p>
        <p className="text-xs text-slate-400 mt-1">
          {securityScore < 100
            ? `Complete ${
                totalCount - completedCount
              } more actions to improve your score`
            : "Perfect! Your security is top-notch 🎉"}
        </p>
      </div>
    </div>
  );
};

export const SecurityRecommendations: React.FC<
  SecurityRecommendationsProps
> = ({ advice }) => {
  // Extend action steps with additional metadata
  const [actionSteps, setActionSteps] = useState<ExtendedActionStep[]>(() => {
    return advice.actionSteps.map((step, index) => ({
      ...step,
      priority:
        index === 0
          ? "Critical"
          : index === 1
          ? "High"
          : index === 2
          ? "Medium"
          : "Low",
      difficulty:
        index % 3 === 0 ? "Easy" : index % 3 === 1 ? "Medium" : "Hard",
      timeEstimate:
        index % 3 === 0
          ? "5-10 min"
          : index % 3 === 1
          ? "15-30 min"
          : "30+ min",
      impact: Math.max(3, 5 - index),
      category:
        index % 4 === 0
          ? "Account Security"
          : index % 4 === 1
          ? "Password Management"
          : index % 4 === 2
          ? "Privacy"
          : "Monitoring",
    }));
  });

  const [filter, setFilter] = useState<
    "All" | "Critical" | "High" | "Medium" | "Low" | "Completed"
  >("All");
  const [sortBy, setSortBy] = useState<"priority" | "difficulty" | "impact">(
    "priority"
  );

  const toggleActionStep = (index: number) => {
    const newSteps = [...actionSteps];
    newSteps[index].isCompleted = !newSteps[index].isCompleted;
    setActionSteps(newSteps);
  };

  // Filtering and sorting
  const filteredSteps = actionSteps
    .filter((step) => {
      if (filter === "All") return true;
      if (filter === "Completed") return step.isCompleted;
      return step.priority === filter;
    })
    .sort((a, b) => {
      if (sortBy === "priority") {
        const priorityOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      if (sortBy === "impact") return b.impact - a.impact;
      return a.difficulty.localeCompare(b.difficulty);
    });

  const completedCount = actionSteps.filter((step) => step.isCompleted).length;
  const totalCount = actionSteps.length;
  const criticalCompleted = actionSteps.filter(
    (step) => step.priority === "Critical" && step.isCompleted
  ).length;
  const totalCritical = actionSteps.filter(
    (step) => step.priority === "Critical"
  ).length;

  const priorities = ["All", "Critical", "High", "Medium", "Low", "Completed"];

  return (
    <div className="mt-8 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-secondary via-brand-secondary/95 to-brand-secondary rounded-2xl p-6 border border-slate-700/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-brand-accent/20 rounded-xl flex items-center justify-center">
            <LightBulbIcon className="w-6 h-6 text-brand-accent" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">
              AI-Powered Security Plan
            </h3>
            <p className="text-slate-400">
              Personalized recommendations to strengthen your digital security
            </p>
          </div>
        </div>

        <p className="text-slate-300 leading-relaxed bg-slate-900/30 p-4 rounded-lg border-l-4 border-brand-accent/50">
          {advice.summary}
        </p>
      </div>

      {/* Security Score Widget */}
      <SecurityScoreWidget
        completedCount={completedCount}
        totalCount={totalCount}
        criticalCompleted={criticalCompleted}
        totalCritical={totalCritical}
      />

      {/* Filters and Controls */}
      <div className="bg-brand-secondary rounded-xl p-4 border border-slate-700/50">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex flex-wrap gap-2">
            {priorities.map((priority) => (
              <button
                key={priority}
                onClick={() => setFilter(priority as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filter === priority
                    ? "bg-brand-accent text-white shadow-lg"
                    : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 hover:text-white"
                }`}
              >
                {priority}{" "}
                {priority !== "All" && priority !== "Completed" && (
                  <span className="ml-1 text-xs opacity-75">
                    ({actionSteps.filter((s) => s.priority === priority).length}
                    )
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-slate-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-700 text-white rounded-lg px-3 py-1 text-sm border border-slate-600 focus:border-brand-accent"
            >
              <option value="priority">Priority</option>
              <option value="impact">Impact</option>
              <option value="difficulty">Difficulty</option>
            </select>
          </div>
        </div>
      </div>

      {/* Action Steps */}
      <div className="space-y-4">
        {filteredSteps.map((step, index) => (
          <ActionStepItem
            key={actionSteps.findIndex((s) => s === step)}
            step={step}
            onToggle={() =>
              toggleActionStep(actionSteps.findIndex((s) => s === step))
            }
            index={index}
          />
        ))}
      </div>

      {/* Long-term advice */}
      <div className="bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-green-500/5 rounded-2xl p-6 border border-blue-500/20">
        <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <svg
            className="w-6 h-6 text-blue-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
          Long-Term Security Habits
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {advice.longTermAdvice.map((tip, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-4 bg-slate-900/30 rounded-lg"
            >
              <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg
                  className="w-4 h-4 text-blue-400"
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
              <p className="text-slate-300 text-sm leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-in {
          from {
            transform: scale(0);
          }
          to {
            transform: scale(1);
          }
        }

        .animate-slideInUp {
          animation: slideInUp 0.5s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};
