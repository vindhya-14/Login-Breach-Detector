import React, { useState, useEffect, useRef } from "react";

interface FaqModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FAQ {
  q: string;
  a: string;
  category: string;
  tags: string[];
  icon: React.ReactNode;
}

const faqs: FAQ[] = [
  {
    q: "What is a data breach?",
    a: "A data breach is a security incident where sensitive, protected, or confidential information is copied, transmitted, viewed, stolen, or used by an individual unauthorized to do so. Think of it as a digital break-in where cybercriminals gain unauthorized access to databases containing personal information.",
    category: "Security Basics",
    tags: ["breach", "security", "data", "incident"],
    icon: (
      <svg
        className="w-5 h-5"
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
  },
  {
    q: "Why does Multi-Factor Authentication (MFA) matter?",
    a: "MFA adds a crucial layer of protection to the login process. When accessing accounts, users must provide at least two pieces of evidence to prove their identity - something you know (password), something you have (phone), or something you are (fingerprint). This makes it exponentially harder for unauthorized people to access your accounts, even if they know your password. It's like having multiple locks on your front door.",
    category: "Account Security",
    tags: ["mfa", "authentication", "security", "password"],
    icon: (
      <svg
        className="w-5 h-5"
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
  },
  {
    q: "What should I do if my account is compromised?",
    a: "Act quickly with these steps: 1. **Change your password immediately** for the affected service - use a strong, unique password. 2. **Update all other accounts** if you reused that password elsewhere. 3. **Enable Multi-Factor Authentication** on all important accounts. 4. **Review account activity** for any unauthorized actions. 5. **Be vigilant for phishing attempts** related to the breach. 6. **Monitor your credit** if financial information was involved.",
    category: "Incident Response",
    tags: ["compromised", "response", "password", "recovery"],
    icon: (
      <svg
        className="w-5 h-5"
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
    ),
  },
  {
    q: "Is this service safe to use?",
    a: "Absolutely. We prioritize your privacy and security. The email address you enter is only used to check for breaches during your current session and is **never stored** by us. We use encrypted connections and perform checks against trusted public breach aggregation services. Your data never leaves your browser session, and we don't track or store any personal information.",
    category: "Privacy & Safety",
    tags: ["privacy", "safety", "data", "storage"],
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
        />
      </svg>
    ),
  },
  {
    q: "How often should I change my passwords?",
    a: "Modern security experts recommend changing passwords **when you have reason to believe they're compromised** rather than on a fixed schedule. Focus on using **unique, strong passwords** for each account and enable **Multi-Factor Authentication**. However, change passwords immediately if: the service reports a breach, you suspect unauthorized access, or you've shared the password with someone.",
    category: "Password Management",
    tags: ["password", "security", "best-practices"],
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
        />
      </svg>
    ),
  },
  {
    q: "What makes a strong password?",
    a: "A strong password should be: **12+ characters long**, include a **mix of uppercase and lowercase letters, numbers, and symbols**, avoid **dictionary words or personal information**, and be **unique for each account**. Consider using a **passphrase** like 'Coffee!Mountain$Sky92' or a **password manager** to generate and store complex passwords securely.",
    category: "Password Management",
    tags: ["password", "strength", "security", "best-practices"],
    icon: (
      <svg
        className="w-5 h-5"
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
    ),
  },
];

export const FaqModal: React.FC<FaqModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const [animatedItems, setAnimatedItems] = useState<number[]>([]);
  const modalRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const categories = [
    "All",
    ...Array.from(new Set(faqs.map((faq) => faq.category))),
  ];

  // Auto-focus search when modal opens
  useEffect(() => {
    if (isOpen && searchRef.current) {
      setTimeout(() => searchRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Staggered animation for FAQ items
  useEffect(() => {
    if (isOpen) {
      setAnimatedItems([]);
      filteredFaqs.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedItems((prev) => [...prev, index]);
        }, index * 100);
      });
    }
  }, [isOpen, searchTerm, selectedCategory]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "All" || faq.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const toggleExpanded = (index: number) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const highlightText = (text: string, search: string) => {
    if (!search) return text;

    const parts = text.split(new RegExp(`(${search})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <mark
          key={index}
          className="bg-brand-accent/30 text-brand-accent px-1 rounded"
        >
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ animation: "fadeIn 0.3s ease-out" }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: "fadeIn 0.3s ease-out" }}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-gradient-to-br from-brand-secondary via-brand-secondary/95 to-brand-secondary/90 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden border border-slate-700/50"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "slideUp 0.4s ease-out" }}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-brand-accent/10 via-blue-600/10 to-purple-600/10 p-6 border-b border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-brand-accent/20 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-brand-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Security FAQ</h2>
                <p className="text-slate-400 text-sm">
                  Everything you need to know about staying secure
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-700/50 hover:bg-slate-600/50 text-slate-400 hover:text-white transition-all duration-200 hover:scale-105"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Search Bar */}
          <div className="mt-6 relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <svg
                className="w-5 h-5"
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
            </div>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-brand-secondary/80 border border-slate-600 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all duration-200"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-brand-accent text-white shadow-lg"
                    : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[60vh] p-6">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-slate-700/50 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-slate-400"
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
              </div>
              <h3 className="text-lg font-semibold text-slate-300 mb-2">
                No results found
              </h3>
              <p className="text-slate-400">
                Try adjusting your search terms or category filter.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => {
                const isExpanded = expandedItems.includes(index);
                const isAnimated = animatedItems.includes(index);

                return (
                  <div
                    key={index}
                    className={`
                      relative bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden transition-all duration-500
                      ${
                        isAnimated
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      }
                      ${
                        isExpanded
                          ? "shadow-lg shadow-brand-accent/10 border-brand-accent/30"
                          : "hover:border-slate-600"
                      }
                    `}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    {/* Question Header */}
                    <button
                      onClick={() => toggleExpanded(index)}
                      className="w-full p-5 text-left flex items-start gap-4 hover:bg-slate-700/30 transition-colors duration-200"
                    >
                      <div
                        className={`flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${
                          faq.category === "Security Basics"
                            ? "from-blue-500/20 to-blue-600/20 text-blue-400"
                            : faq.category === "Account Security"
                            ? "from-green-500/20 to-green-600/20 text-green-400"
                            : faq.category === "Incident Response"
                            ? "from-red-500/20 to-red-600/20 text-red-400"
                            : faq.category === "Privacy & Safety"
                            ? "from-purple-500/20 to-purple-600/20 text-purple-400"
                            : "from-yellow-500/20 to-yellow-600/20 text-yellow-400"
                        } flex items-center justify-center`}
                      >
                        {faq.icon}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-semibold text-white">
                            {highlightText(faq.q, searchTerm)}
                          </h3>
                          <span className="text-xs px-2 py-1 bg-slate-700/50 text-slate-400 rounded-full">
                            {faq.category}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {faq.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-0.5 bg-brand-accent/10 text-brand-accent rounded"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`flex-shrink-0 w-6 h-6 text-slate-400 transition-transform duration-200 ${
                          isExpanded ? "rotate-90" : ""
                        }`}
                      >
                        <svg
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
                      </div>
                    </button>

                    {/* Answer Content */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isExpanded
                          ? "max-h-96 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="px-5 pb-5 pl-19">
                        <div className="p-4 bg-slate-900/50 rounded-lg border-l-4 border-brand-accent/50">
                          <p className="text-slate-300 leading-relaxed">
                            {highlightText(faq.a, searchTerm)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700/50 p-6 bg-slate-900/30">
          <div className="flex items-center justify-between text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-green-400"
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
              Showing {filteredFaqs.length} of {faqs.length} questions
            </div>
            <div className="text-xs">
              Press{" "}
              <kbd className="px-2 py-1 bg-slate-700 rounded text-xs">Esc</kbd>{" "}
              to close
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        kbd {
          font-family: ui-monospace, SFMono-Regular, monospace;
        }
      `}</style>
    </div>
  );
};
