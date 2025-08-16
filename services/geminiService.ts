
import { GoogleGenAI, Type } from "@google/genai";
import type { Breach, AiAdvice } from '../types';

// Assumes process.env.API_KEY is available in the environment
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.error("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: apiKey! });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        summary: { 
            type: Type.STRING,
            description: "A brief, reassuring summary of the situation and the importance of taking action."
        },
        actionSteps: {
            type: Type.ARRAY,
            description: "A list of concrete, prioritized steps the user should take.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { 
                        type: Type.STRING,
                        description: "A short, actionable title for the step (e.g., 'Secure Your Adobe Account')."
                    },
                    details: { 
                        type: Type.STRING,
                        description: "A slightly more detailed explanation of why this step is important and what to do."
                    },
                    isCompleted: {
                        type: Type.BOOLEAN,
                        description: "Default this to false. The user will check this off in the UI."
                    }
                },
                required: ["title", "details", "isCompleted"]
            }
        },
        longTermAdvice: {
            type: Type.ARRAY,
            description: "A list of 3-4 general, long-term security best practices.",
            items: {
                type: Type.STRING
            }
        }
    },
    required: ["summary", "actionSteps", "longTermAdvice"]
};

export const getPersonalizedAdvice = async (breaches: Breach[]): Promise<AiAdvice | null> => {
    if (!apiKey) {
        // Return mock advice if API key is not available
        console.warn("Gemini API key not found. Returning mock advice.");
        return {
            summary: "Your email was found in a few data breaches. Taking a few simple steps now can greatly improve your account security and protect you from potential misuse of your data.",
            actionSteps: [
                { title: "Reset your Adobe password", details: "The 2013 Adobe breach exposed passwords. If you haven't changed it since then, do so immediately.", isCompleted: false },
                { title: "Enable Multi-Factor Authentication (MFA)", details: "MFA adds a critical layer of security to your accounts, making it much harder for attackers to get in even if they have your password.", isCompleted: false },
                { title: "Review passwords on other sites", details: "If you reused the password from a breached site anywhere else, change it on those sites as well. Use a unique password for every account.", isCompleted: false }
            ],
            longTermAdvice: [
                "Use a password manager to create and store strong, unique passwords.",
                "Be cautious of phishing emails that might try to trick you using information from these breaches.",
                "Regularly review the security settings on your important accounts (email, banking, social media)."
            ]
        };
    }
    
    try {
        const sanitizedBreaches = breaches.map(b => ({ 
            name: b.Title, 
            date: b.BreachDate, 
            compromisedData: b.DataClasses 
        }));

        const prompt = `
        You are a friendly and reassuring cybersecurity expert named 'BreachGuard AI'. 
        A user's email was found in the following data breaches: ${JSON.stringify(sanitizedBreaches, null, 2)}.
        Based *only* on this information, generate a personalized, step-by-step security action plan.
        - Your tone must be empowering and clear, not alarming.
        - Focus on immediate, high-impact actions.
        - For each action step, mention the specific breach that makes it necessary (e.g., "Because of the Adobe breach...").
        - Always include enabling Multi-Factor Authentication (MFA) as a key recommendation.
        - Provide a brief summary, a list of actionable steps, and some general long-term advice.
        - Ensure the output strictly adheres to the provided JSON schema.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: responseSchema,
            },
        });
        
        const jsonStr = response.text.trim();
        const advice = JSON.parse(jsonStr) as AiAdvice;

        // Ensure isCompleted is set to false for all steps
        advice.actionSteps.forEach(step => step.isCompleted = false);

        return advice;

    } catch (error) {
        console.error("Error generating advice with Gemini:", error);
        throw new Error("Could not generate personalized security advice.");
    }
};
