import { GoogleGenAI, Type } from "@google/genai";
import { PlantAnalysisResult } from "../types";

// const apiKey = process.env.GEMINI_API_KEY;
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("VITE_GEMINI_API_KEY is required");
}

const ai = new GoogleGenAI({ apiKey });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    plant: {
      type: Type.STRING,
      description: "Common name of the plant identified.",
    },
    status: {
      type: Type.STRING,
      description: "Whether the plant is 'Healthy' or 'Diseased'.",
      enum: ["Healthy", "Diseased"],
    },
    disease: {
      type: Type.STRING,
      description: "Name of the disease detected, or 'Healthy' if none.",
    },
    confidence: {
      type: Type.NUMBER,
      description: "Confidence percentage (0-100).",
    },
    summary: {
      type: Type.STRING,
      description: "Short sentence summary (AI Description).",
    },
    treatment: {
      type: Type.STRING,
      description: "Step-by-step treatment if diseased. Minimal 'No action needed' if healthy.",
    },
    immediate: {
      type: Type.STRING,
      description: "Immediate quick solution/action.",
    },
    prevention: {
      type: Type.STRING,
      description: "Prevention strategy.",
    },
    maintenance: {
      type: Type.STRING,
      description: "Maintenance routine or tip.",
    },
    causes: {
      type: Type.STRING,
      description: "Probable causes why this occurred (environmental/biological).",
    },
    restricted: {
      type: Type.STRING,
      description: "Restricted actions - what NOT to do.",
    },
    fertilizers: {
      type: Type.ARRAY,
      description: "A list of 3 recommended fertilizers.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          type: { 
            type: Type.STRING,
            enum: ["Organic", "Chemical", "Bio"]
          },
          usage: { type: Type.STRING },
          quantity: { type: Type.STRING },
          applyTime: { type: Type.STRING },
          precautions: { type: Type.STRING },
        },
        required: ["name", "type", "usage", "quantity", "applyTime", "precautions"]
      }
    },
    severity: {
      type: Type.STRING,
      enum: ["Very Mild", "Mild", "Moderate", "Severe", "Critical"],
      description: "Disease severity level based on infected area."
    },
    infectionPercentage: {
      type: Type.NUMBER,
      description: "Estimated percentage of leaf area affected (0-100)."
    },
    severityRecommendation: {
      type: Type.STRING,
      description: "Specific recommendation based on severity level."
    }
  },
  required: ["plant", "status", "disease", "confidence", "summary", "treatment", "immediate", "prevention", "maintenance", "causes", "restricted", "fertilizers", "severity", "infectionPercentage", "severityRecommendation"],
};

export async function analyzePlantImage(base64Image: string, mimeType: string): Promise<PlantAnalysisResult> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1] || base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: "Analyze this plant leaf image for a professional dashboard.\n\n" +
                  "Return a JSON object with:\n" +
                  "- plant: Name of plant\n" +
                  "- status: 'Healthy' or 'Diseased'\n" +
                  "- disease: Name of disease or 'Healthy'\n" +
                  "- confidence: 0-100\n" +
                  "- summary: Short AI description summary\n" +
                  "- treatment: Clear step-by-step solutions\n" +
                  "- immediate: A short 'Immediate Solution' tip\n" +
                  "- prevention: A short 'Prevention Strategy' tip\n" +
                  "- maintenance: A short 'Maintenance Routine' tip\n" +
                  "- causes: Explanation of probable causes\n" +
                  "- restricted: What NOT to do\n" +
                  "- fertilizers: EXACTLY 3 fertilizer recommendations based on the plant and detection. If healthy, suggest growth-boosting fertilizers.\n" +
                  "- severity: 'Very Mild' (0-20%), 'Mild' (21-40%), 'Moderate' (41-60%), 'Severe' (61-80%), or 'Critical' (81-100%).\n" +
                  "- infectionPercentage: Number 0-100. Calculate precisely based on: (Visible Infected Area * 0.6) + (Detection Confidence * 0.4). 0 is healthy, 100 is fully destroyed.\n" +
                  "- severityRecommendation: Actionable advice based on severity level. USE SIMPLE, FARMER-FRIENDLY LANGUAGE. Avoid technical jargon. (e.g., say 'Spray medicine' instead of 'Localized treatment with miticides').\n\n" +
                  "Be concise, professional, and use language that a farmer can easily understand.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

   const result = JSON.parse(response.text || "{}");
    return result as PlantAnalysisResult;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw new Error("Failed to analyze image. Please try a clearer picture.");
  }
}

export async function translateResult(result: PlantAnalysisResult, targetLanguageCode: string): Promise<PlantAnalysisResult> {
  const languageMap: { [key: string]: string } = {
    en: 'English',
    ta: 'Tamil',
    hi: 'Hindi',
    ml: 'Malayalam',
    kn: 'Kannada',
    te: 'Telugu',
    mr: 'Marathi',
    bn: 'Bengali',
    gu: 'Gujarati',
    pa: 'Punjabi',
    or: 'Odia',
    as: 'Assamese',
    ur: 'Urdu',
    sa: 'Sanskrit',
    kok: 'Konkani',
    mni: 'Manipuri',
    ks: 'Kashmiri',
    ne: 'Nepali',
    sd: 'Sindhi',
    brx: 'Bodo',
    sat: 'Santali',
    doi: 'Dogri',
    mai: 'Maithili'
  };

  const targetLanguage = languageMap[targetLanguageCode] || targetLanguageCode;

  if (targetLanguage.toLowerCase() === 'english' || targetLanguageCode === 'en') {
    return result;
  }

  try {
    const response = await ai.models.generateContent({
      model:  "gemini-2.5-flash",
      contents: {
        role: "user",
        parts: [
          {
            text: `You are a professional agricultural translator specializing in Indian regional languages. Translate the following plant disease diagnosis JSON object into ${targetLanguage}.\n\n` +
                  `FIELD-SPECIFIC RULES:\n` +
                  `- 'plant', 'disease', 'summary', 'treatment', 'immediate', 'prevention', 'maintenance', 'causes', 'restricted', 'fertilizers' (including all nested fields like 'name', 'usage', etc.), and 'severityRecommendation' MUST be fully translated into natural, professional ${targetLanguage}.\n` +
                  `- 'status' MUST remain EXACTLY either 'Healthy' or 'Diseased' in English (for application logic).\n` +
                  `- 'severity' MUST remain EXACTLY one of 'Very Mild', 'Mild', 'Moderate', 'Severe', or 'Critical' in English (for UI logic).\n` +
                  `- 'type' inside 'fertilizers' MUST remain as either 'Organic', 'Chemical', or 'Bio' in English (for internal categorization if needed).\n` +
                  `- 'confidence' and 'infectionPercentage' MUST remain as numbers.\n\n` +
                  `GENERAL GUIDELINES:\n` +
                  `1. Translate EVERY sentence and paragraph completely. Do NOT shorten or summarize the content.\n` +
                  `2. PRESERVE scientific names (e.g., "Solanum melongena", "Alternaria solani") in their original Latin script and English fonts. Do NOT translate or transliterate these botanical names.\n` +
                  `3. Preserve numbers and confidence scores.\n` +
                  `4. The output must be proper ${targetLanguage} sentences. No English words should remain in the descriptive fields except for scientific names.\n` +
                  `5. Maintain the EXACT JSON structure.\n\n` +
                  `JSON to translate: \n` +
                  JSON.stringify(result)
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const translated = JSON.parse(response.text || "{}") as PlantAnalysisResult;
    // Ensure status is preserved if model accidentally translated it
    if (translated.status !== 'Healthy' && translated.status !== 'Diseased') {
      translated.status = result.status;
    }
    return translated;
  } catch (error) {
    console.error("Translation Error:", error);
    return result;
  }
}

export async function chatWithFarmer(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[], targetLanguage: string): Promise<string> {
  try {
    const chat = ai.chats.create({
      model:  "gemini-2.5-flash",
      history: history,
    });

    const prompt = `You are a professional AI Farming Assistant for LeafDoctor AI. 
    You help farmers with:
    - Plant disease diagnosis and prevention
    - Fertilizer suggestions and application
    - Watering guidance and irrigation tips
    - Pest prevention and organic control
    - Soil health and maintenance
    - Weather-related crop precautions
    - General crop care and organic farming tips
    
    Answer the user's question professionally, concisely, and supportively.
    The response MUST be in ${targetLanguage}.
    
    User question: ${message}`;

    const result = await chat.sendMessage({ message: prompt });
    return result.text || "No response received.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "I am sorry, I am having trouble connecting right now. Please try again later.";
  }
}
