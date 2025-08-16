import React from "react";

interface SecurityScoreProps {
  breachCount: number;
  totalExposures: number;
  exposedPasswords: boolean;
  lastBreachDate: string | null;
}

const SecurityScore: React.FC<SecurityScoreProps> = ({
  breachCount,
  totalExposures,
  exposedPasswords,
  lastBreachDate,
}) => {
  // Calculate a simple score
  const score =
    100 -
    Math.min(
      breachCount * 10 + totalExposures * 2 + (exposedPasswords ? 20 : 0),
      100
    );

  const scoreColor =
    score > 70
      ? "text-green-500"
      : score > 40
      ? "text-yellow-500"
      : "text-red-500";

  const metrics = [
    { label: "Breaches Found", value: breachCount },
    { label: "Exposed Records", value: totalExposures },
    { label: "Exposed Passwords", value: exposedPasswords ? "Yes" : "No" },
    {
      label: "Last Breach",
      value: lastBreachDate
        ? new Date(lastBreachDate).getFullYear().toString()
        : "None",
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 w-full max-w-lg mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Security Health Score
      </h2>

      {/* Score Circle */}
      <div className="flex flex-col items-center mb-6 animate-slideInUp">
        <div className="relative">
          <svg className="w-32 h-32">
            <circle
              className="text-gray-300 dark:text-gray-600"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="50"
              cx="64"
              cy="64"
            />
            <circle
              className={scoreColor}
              strokeWidth="10"
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="50"
              cx="64"
              cy="64"
              strokeDasharray={2 * Math.PI * 50}
              strokeDashoffset={2 * Math.PI * 50 * (1 - score / 100)}
              transform="rotate(-90 64 64)"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-gray-900 dark:text-white">
            {score}
          </span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          Higher is better
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg text-center"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {metric.label}
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {metric.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityScore;
