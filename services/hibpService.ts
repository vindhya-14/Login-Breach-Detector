import { Breach } from "../types";

export const checkEmailBreaches = async (email: string): Promise<Breach[]> => {
  const response = await fetch(
    `http://localhost:5000/api/leakcheck/${encodeURIComponent(email)}`
  );

  if (!response.ok) throw new Error("Backend error");

  const data = await response.json();

  if (!data || !data.found || !data.sources) return [];

  return data.sources.map(
    (src: string): Breach => ({
      Name: src,
      Title: src,
      Domain: src.toLowerCase() + ".com",
      BreachDate: "Unknown",
      AddedDate: new Date().toISOString(),
      ModifiedDate: new Date().toISOString(),
      PwnCount: 0,
      Description: `LeakCheck reports that this email was found in the "${src}" breach.`,
      LogoPath: "https://leakcheck.net/favicon.ico",
      DataClasses: ["Email addresses"],
      IsVerified: true,
      IsFabricated: false,
      IsSensitive: false,
      IsRetired: false,
      IsSpamList: false,
    })
  );
};
