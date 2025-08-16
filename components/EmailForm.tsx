import React, { useState, useEffect, useRef } from "react";
import { AtSymbolIcon } from "./Icons";
import type { AppStatus } from "../types";

interface EmailFormProps {
  onSubmit: (email: string) => void;
  isLoading: boolean;
  currentStatus: AppStatus;
}

export const EmailForm: React.FC<EmailFormProps> = ({
  onSubmit,
  isLoading,
  currentStatus,
}) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [typingAnimation, setTypingAnimation] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const commonDomains = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
    "icloud.com",
  ];

  // Typing animation effect
  useEffect(() => {
    if (!isFocused && !email) {
      const text = "your.email@example.com";
      let i = 0;
      const timer = setInterval(() => {
        if (i <= text.length) {
          setTypingAnimation(text.slice(0, i));
          i++;
        } else {
          clearInterval(timer);
          setTimeout(() => setTypingAnimation(""), 2000);
        }
      }, 100);
      return () => clearInterval(timer);
    }
  }, [isFocused, email]);

  // Email validation with real-time feedback
  useEffect(() => {
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const valid = emailRegex.test(email);
      setIsValid(valid);
      setError("");

      // Smart domain suggestion
      const atIndex = email.indexOf("@");
      if (atIndex > 0 && !valid) {
        const domain = email.slice(atIndex + 1);
        const suggestion = commonDomains.find((d) =>
          d.startsWith(domain.toLowerCase())
        );
        setShowSuggestion(!!suggestion && domain.length > 1);
      } else {
        setShowSuggestion(false);
      }
    } else {
      setIsValid(false);
      setShowSuggestion(false);
    }
  }, [email]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Email address is required.");
      inputRef.current?.focus();
      return;
    }
    if (!isValid) {
      setError("Please enter a valid email address.");
      inputRef.current?.focus();
      return;
    }
    setError("");
    onSubmit(email);
  };

  const applySuggestion = () => {
    const atIndex = email.indexOf("@");
    if (atIndex > 0) {
      const domain = email.slice(atIndex + 1);
      const suggestion = commonDomains.find((d) =>
        d.startsWith(domain.toLowerCase())
      );
      if (suggestion) {
        setEmail(email.slice(0, atIndex + 1) + suggestion);
        setShowSuggestion(false);
      }
    }
  };

  const loadingMessages: { [key in AppStatus]?: string } = {
    loading: "Scanning for breaches...",
    "generating-advice": "Generating your personalized security plan...",
  };

  const securityTips = [
    "🔐 We encrypt all searches end-to-end",
    "🕵️ Your data is never stored or shared",
    "⚡ Real-time breach monitoring",
    "🛡️ Powered by advanced threat intelligence",
  ];

  const [currentTip, setCurrentTip] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % securityTips.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Security tips carousel */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-full border border-green-500/20 text-sm font-medium">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="transition-all duration-500">
            {securityTips[currentTip]}
          </span>
        </div>
      </div>

      {/* Main form */}
      <form onSubmit={handleSubmit} className="relative">
        <div
          className={`
          relative overflow-hidden rounded-2xl transition-all duration-500
          ${
            isFocused
              ? "bg-gradient-to-r from-brand-secondary via-brand-secondary/90 to-brand-secondary shadow-2xl shadow-brand-accent/20 scale-[1.02]"
              : "bg-brand-secondary shadow-xl hover:shadow-2xl"
          }
          ${isValid && email ? "ring-2 ring-green-400/50" : ""}
          ${error ? "ring-2 ring-red-400/50 animate-pulse" : ""}
        `}
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-cyan-600/5 animate-pulse opacity-50" />

          {/* Progress bar for loading state */}
          {isLoading && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-secondary overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-accent via-blue-400 to-purple-400 animate-pulse"
                style={{
                  width: "100%",
                  animation: "loading-scan 2s ease-in-out infinite",
                }}
              />
            </div>
          )}

          <div className="relative flex flex-col sm:flex-row items-center gap-3 p-4">
            {/* Input section */}
            <div className="relative w-full group">
              <div
                className={`
                absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-300
                ${
                  isFocused || email
                    ? "text-brand-accent scale-110"
                    : "text-slate-400"
                }
              `}
              >
                <AtSymbolIcon className="w-6 h-6" />
              </div>

              <input
                ref={inputRef}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={typingAnimation || "Enter your email address"}
                className={`
                  w-full bg-transparent border-none focus:ring-0 pl-14 pr-12 py-4 text-lg
                  text-brand-light placeholder-slate-400 transition-all duration-300
                  ${isFocused ? "text-white" : ""}
                `}
                disabled={isLoading}
                autoComplete="email"
              />

              {/* Validation indicator */}
              <div
                className={`
                absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-300
                ${email ? "opacity-100 scale-100" : "opacity-0 scale-75"}
              `}
              >
                {isValid ? (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : email ? (
                  <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center animate-pulse">
                    <svg
                      className="w-4 h-4 text-white"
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
                  </div>
                ) : null}
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className={`
                relative overflow-hidden w-full sm:w-auto flex-shrink-0 group
                px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300
                ${
                  isLoading
                    ? "bg-slate-600 cursor-not-allowed"
                    : isValid
                    ? "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transform hover:scale-105"
                    : "bg-gradient-to-r from-brand-accent to-blue-600 hover:from-brand-accent-dark hover:to-blue-700 shadow-lg shadow-brand-accent/25 hover:shadow-brand-accent/40 transform hover:scale-105"
                }
                text-white disabled:transform-none disabled:shadow-none
              `}
              disabled={isLoading}
            >
              {/* Button background animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative flex items-center justify-center gap-3">
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin w-5 h-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>
                      {loadingMessages[currentStatus] || "Processing..."}
                    </span>
                  </>
                ) : (
                  <>
                    <span>{isValid ? "Scan Email" : "Check Now"}</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Smart suggestion */}
        {showSuggestion && !isLoading && (
          <div className="mt-2 animate-slideUp">
            <button
              type="button"
              onClick={applySuggestion}
              className="text-sm text-brand-accent hover:text-white transition-colors duration-200 flex items-center gap-2"
            >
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
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
              Did you mean: {email.slice(0, email.indexOf("@") + 1)}
              {commonDomains.find((d) =>
                d.startsWith(email.slice(email.indexOf("@") + 1).toLowerCase())
              )}
              ?
            </button>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg animate-slideUp">
            <div className="flex items-center gap-2 text-red-400">
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm font-medium">{error}</span>
            </div>
          </div>
        )}
      </form>

      {/* Additional features */}
      {!isLoading && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          <div className="text-center p-3 bg-brand-secondary/50 rounded-lg hover:bg-brand-secondary/70 transition-colors duration-200">
            <div className="text-2xl mb-1">⚡</div>
            <div className="text-xs text-gray-400">Instant Results</div>
          </div>
          <div className="text-center p-3 bg-brand-secondary/50 rounded-lg hover:bg-brand-secondary/70 transition-colors duration-200">
            <div className="text-2xl mb-1">🔒</div>
            <div className="text-xs text-gray-400">256-bit Encryption</div>
          </div>
          <div className="text-center p-3 bg-brand-secondary/50 rounded-lg hover:bg-brand-secondary/70 transition-colors duration-200">
            <div className="text-2xl mb-1">🌍</div>
            <div className="text-xs text-gray-400">Global Database</div>
          </div>
          <div className="text-center p-3 bg-brand-secondary/50 rounded-lg hover:bg-brand-secondary/70 transition-colors duration-200">
            <div className="text-2xl mb-1">🛡️</div>
            <div className="text-xs text-gray-400">Privacy First</div>
          </div>
        </div>
      )}

      {/* Custom animations */}
      <style>{`
  @keyframes loading-scan {
    0% {
      transform: translateX(-100%);
    }
    50% {
      transform: translateX(0%);
    }
    100% {
      transform: translateX(100%);
    }
  }
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-slideUp {
    animation: slideUp 0.3s ease-out;
  }
`}</style>
    </div>
  );
};
