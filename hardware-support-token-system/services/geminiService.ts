import { GoogleGenAI, Type } from "@google/genai";
import { Priority } from '../types';

export interface AnalysisResult {
    device_type: string;
    priority: Priority;
    suggested_fix: string;
    diagnostic_checkpoints: string[];
}

export const analyzeIssue = async (description: string): Promise<AnalysisResult> => {
    try {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY is not defined in the environment.");
        }
        
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `Analyze the following employee hardware issue report. 
Suggest a clear device type (e.g., 'Laptop', 'Desktop Computer', 'Printer', 'Monitor', 'Network Router', 'Keyboard').
Suggest an estimated corporate urgency priority level ('Low', 'Medium', 'High').
Provide a short, direct corporate technical troubleshooting "first-aid" advice (suggested_fix) the employee can try immediately.
Provide a list of exactly 3 granular diagnostic checkpoints (e.g. ['Verify LED indicators on power brick', 'Hold power button for 15s to reset capacitor', ...]) to guide standard technician diagnostic checkoff lists.

Issue description: "${description}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        device_type: {
                            type: Type.STRING,
                            description: "The specific hardware category or type of device.",
                        },
                        priority: {
                            type: Type.STRING,
                            description: "The priority of the issue, must be one of: Low, Medium, High.",
                            enum: [Priority.LOW, Priority.MEDIUM, Priority.HIGH]
                        },
                        suggested_fix: {
                            type: Type.STRING,
                            description: "A short, direct 1-2 sentence self-service recommendation.",
                        },
                        diagnostic_checkpoints: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.STRING,
                            },
                            description: "A list of exactly 3 helpful diagnostic checkpoints.",
                        }
                    },
                    required: ["device_type", "priority", "suggested_fix", "diagnostic_checkpoints"],
                },
            },
        });

        const jsonText = response.text?.trim() || "{}";
        const result = JSON.parse(jsonText);

        // Map and validate priority values
        let finalPriority = Priority.MEDIUM;
        if (result.priority && Object.values(Priority).includes(result.priority as Priority)) {
            finalPriority = result.priority as Priority;
        }

        return {
            device_type: result.device_type || "Uncategorized Hardware",
            priority: finalPriority,
            suggested_fix: result.suggested_fix || "Please check cable connections and restart research.",
            diagnostic_checkpoints: Array.isArray(result.diagnostic_checkpoints) ? result.diagnostic_checkpoints.slice(0, 3) : [
                "Verify standard power connections.",
                "Inspect device physical cables.",
                "Attempt a 10-second power cycle reset."
            ]
        };

    } catch (error) {
        console.error("Error analyzing issue with Gemini API:", error);
        // Robust corporate fallback response on error
        return {
            device_type: "Uncategorized Hardware",
            priority: Priority.MEDIUM,
            suggested_fix: "Verify physical power cords and attempt a standard hardware power-cycle.",
            diagnostic_checkpoints: [
                "Verify master power supply cord is connected.",
                "Ensure logical cable status indicator lights are active.",
                "Consult division department hardware registry list."
            ]
        };
    }
};
