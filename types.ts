// src/types/breach.d.ts
export interface Breach {
  Name: string;
  Title: string;
  Domain: string;
  BreachDate: string;
  AddedDate: string;
  ModifiedDate: string;
  PwnCount: number;
  Description: string;
  LogoPath: string;
  DataClasses: string[];
  IsVerified: boolean;
  IsFabricated: boolean;
  IsSensitive: boolean;
  IsRetired: boolean;
  IsSpamList: boolean;
}

export interface ActionStep {
  title: string;
  details: string;
  isCompleted: boolean;
}

export interface AiAdvice {
  summary: string;
  actionSteps: ActionStep[];
  longTermAdvice: string[];
}

export type AppStatus =
  | "idle"
  | "loading"
  | "generating-advice"
  | "results"
  | "error";
