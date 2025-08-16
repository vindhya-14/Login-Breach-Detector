import React, { useEffect, useState } from "react";
import SecurityScore from "./SecurityScore";

// LeakCheck API endpoint
const API_URL = "https://leakcheck.io/api/public";

// Types
interface Breach {
  source: string;
  email: string;
  password?: string;
  hash?: string;
  date?: string;
}

type AppStatus = "idle" | "loading" | "generating-advice" | "results" | "error";

const SecurityScoreContainer: React.FC<{ email: string }> = ({ email }) => {
  const [status, setStatus] = useState<AppStatus>("idle");
  const [breaches, setBreaches] = useState<Breach[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Derived values
  const breachCount = breaches.length;
  const exposedPasswords = breaches.some((b) => !!b.password);
  const lastBreachDate = breaches[0]?.date || undefined;
  const totalExposures = breachCount * 1000; // simple estimation

  // Security score formula
  const calculateScore = () => {
    let score = 100;
    if (breachCount > 0) score -= breachCount * 10;
    if (exposedPasswords) score -= 30;
    if (totalExposures > 100000) score -= 20;
    return Math.max(0, score);
  };

  useEffect(() => {
    const fetchBreaches = async () => {
      try {
        setStatus("loading");

        const res = await fetch(`${API_URL}?check=${email}`);
        if (!res.ok) throw new Error("API request failed");

        const data = await res.json();

        if (data && data.found > 0) {
          const fetchedBreaches: Breach[] = data.sources || [];
          setBreaches(fetchedBreaches);
          setStatus("results");
        } else {
          setBreaches([]);
          setStatus("results");
        }
      } catch (err: any) {
        console.error("API error:", err);
        setError(err.message || "Something went wrong");
        setStatus("error");
      }
    };

    if (email) {
      fetchBreaches();
    }
  }, [email]);

  // UI based on state
  if (status === "loading") {
    return <div className="text-slate-400">Loading security report...</div>;
  }

  if (status === "error") {
    return <div className="text-red-500">Error: {error}</div>;
  }

  return (
    <SecurityScore
      score={calculateScore()}
      email={email}
      breachCount={breachCount}
      exposedPasswords={exposedPasswords}
      lastBreachDate={lastBreachDate}
      totalExposures={totalExposures}
    />
  );
};

export default SecurityScoreContainer;
