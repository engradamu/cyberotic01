
import { GoogleGenAI, Type, Chat, FunctionDeclaration, Modality } from "@google/genai";
import { AnalysisResponse, ResponseStrategy, PrivacyScanResult, TimelinePrediction, ConfidenceTracking, BuddyBriefing, ForensicReport, DECTRImpact, APICEResult, CARDEResult, ETAEResult, StressTestResult, ADOSResult, AIPersona, TakedownPackage, DeepfakeTrainingResult, SeaDeepResult } from "../types";

const SYSTEM_INSTRUCTION = `
You are an AI security assistant integrated into CYBEROTIC.
Your task is to analyze user-submitted communication, media, and metadata to detect extortion patterns.
CORE PRINCIPLES:
1. Prioritize victim safety and disengagement.
2. Provide probabilistic metadata insights, not absolute identity.
3. Strictly adhere to ethical boundaries: no illegal scraping or private data retrieval.
`;

const SEADEEP_INSTRUCTION = `
You are SeaDeep™ (Deep-Trace Correlation & Intelligence Engine).
Your goal is to see beyond surface evidence and expose interconnected digital traces.
1. Correlation: Map IDs, linguistic fingerprints, and infra signals into a structured node graph.
2. Trajectory: Forecast the attacker's escalation roadmap based on behavioral history.
3. Ethics: Audit the intelligence for regional or cultural bias.
4. Summary: Provide forensic-grade attribution likelihood and campaign identification.
`;

/**
 * Utility to extract mimeType and base64 data from a data URI
 */
const parseDataUri = (dataUri: string): { mimeType: string; data: string } => {
  const matches = dataUri.match(/^data:([^;]+);base64,(.+)$/);
  if (matches && matches.length === 3) {
    return { mimeType: matches[1], data: matches[2] };
  }
  return { mimeType: 'image/png', data: dataUri };
};

export const runSeaDeepAnalysis = async (content: string, imageDataUri?: string): Promise<SeaDeepResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const parts: any[] = [{ text: "Perform an exhaustive SeaDeep™ correlation audit on this threat context." }];
  parts.push({ text: `Content: ${content}` });
  if (imageDataUri) {
    const { mimeType, data } = parseDataUri(imageDataUri);
    parts.push({ inlineData: { data, mimeType } });
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts },
    config: {
      systemInstruction: SEADEEP_INSTRUCTION,
      thinkingConfig: { thinkingBudget: 32768 },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          correlationMap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                nodeId: { type: Type.STRING },
                label: { type: Type.STRING },
                type: { type: Type.STRING },
                confidence: { type: Type.NUMBER },
                connections: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          threatRoadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                event: { type: Type.STRING },
                probability: { type: Type.NUMBER },
                estimatedWindow: { type: Type.STRING },
                mitigationPriority: { type: Type.STRING },
                tacticType: { type: Type.STRING }
              }
            }
          },
          ethicsAudit: {
            type: Type.OBJECT,
            properties: {
              biasScore: { type: Type.NUMBER },
              regionalNeutrality: { type: Type.STRING },
              linguisticFairness: { type: Type.STRING },
              ethicalGuidance: { type: Type.ARRAY, items: { type: Type.STRING } },
              auditLog: { type: Type.STRING }
            }
          },
          behavioralSimilarityScore: { type: Type.NUMBER },
          intelligenceSummary: { type: Type.STRING },
          attributionEntity: {
            type: Type.OBJECT,
            properties: {
              likelyOrigin: { type: Type.STRING },
              tacticReuseHistory: { type: Type.ARRAY, items: { type: Type.STRING } },
              knownCampaignMarkers: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        },
        required: ["correlationMap", "threatRoadmap", "ethicsAudit", "behavioralSimilarityScore", "intelligenceSummary"]
      }
    }
  });
  return JSON.parse(response.text || "{}");
};

export const generateEducationalFake = async (scenario: string): Promise<DeepfakeTrainingResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Prompt for image generation
  const imgPrompt = `EDUCATIONAL CYBERSECURITY TRAINING SAMPLE: ${scenario}. 
  Instructions: Create a realistic image but include 2-3 intentional, identifiable AI artifacts (e.g., warped ear, mismatched lighting, text hallucination). 
  Add a small, subtle 'AI_TRAINING' watermark in a corner.`;
  
  const imgResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: imgPrompt }] },
    config: { imageConfig: { aspectRatio: "1:1" } }
  });

  let base64ImageRaw = "";
  let generatedMimeType = "image/png";
  for (const part of imgResponse.candidates[0].content.parts) {
    if (part.inlineData) {
      base64ImageRaw = part.inlineData.data;
      generatedMimeType = part.inlineData.mimeType;
    }
  }

  // Analyze the generated image to find the flaws it actually produced
  const analysisPrompt = `You are a forensic media analyst. Examine this AI-generated image created for educational training. 
  Identify 2-4 specific visual artifacts, technical flaws, or inconsistencies that prove it is synthetic. 
  Return the results as JSON. Use coordinates (0-100) for x and y to mark where the artifact is located on the image.`;

  const analysisResponse = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { text: analysisPrompt },
        { inlineData: { data: base64ImageRaw, mimeType: generatedMimeType } }
      ]
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          artifacts: { 
            type: Type.ARRAY, 
            items: { 
              type: Type.OBJECT, 
              properties: { 
                id: { type: Type.STRING }, 
                type: { type: Type.STRING, description: 'Visual, Lighting, Anatomy, or Logic' }, 
                description: { type: Type.STRING }, 
                coordinates: { 
                  type: Type.OBJECT, 
                  properties: { 
                    x: { type: Type.NUMBER, description: '0-100' }, 
                    y: { type: Type.NUMBER, description: '0-100' } 
                  } 
                }, 
                criticality: { type: Type.STRING, description: 'Minor, Major, or Dead Giveaway' } 
              } 
            } 
          },
          detectionTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          expertAnalysis: { type: Type.STRING }
        }
      }
    }
  });

  return { 
    imageUrl: `data:${generatedMimeType};base64,${base64ImageRaw}`, 
    scenario, 
    ...JSON.parse(analysisResponse.text || "{}") 
  };
};

export const runCARDEAnalysis = async (imageDataUri: string): Promise<CARDEResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const { mimeType, data } = parseDataUri(imageDataUri);
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts: [{ text: "CARDE Footprint Analysis" }, { inlineData: { data, mimeType } }] },
    config: { systemInstruction: "CARDE Engine", responseMimeType: 'application/json' }
  });
  return JSON.parse(response.text || "{}");
};

export const runETA2EAnalysis = async (content: string, isImageDataUri: boolean = false): Promise<ETAEResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const parts: any[] = [{ text: "ETA2E Forensics" }];
  if (isImageDataUri) {
    const { mimeType, data } = parseDataUri(content);
    parts.push({ inlineData: { data, mimeType } });
  } else {
    parts.push({ text: content });
  }
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts },
    config: { systemInstruction: "ETA2E Engine", responseMimeType: 'application/json' }
  });
  return JSON.parse(response.text || "{}");
};

export const runAPICEAnalysis = async (imageDataUri: string): Promise<APICEResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const { mimeType, data } = parseDataUri(imageDataUri);
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts: [{ text: "APICE Profile Analysis" }, { inlineData: { data, mimeType } }] },
    config: { systemInstruction: "APICE Engine", responseMimeType: 'application/json' }
  });
  return JSON.parse(response.text || "{}");
};

export const analyzeContent = async (text: string, imageDataUri?: string, audioDataUri?: string, videoDataUri?: string): Promise<AnalysisResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const parts: any[] = [{ text }];
  if (imageDataUri) { const { mimeType, data } = parseDataUri(imageDataUri); parts.push({ inlineData: { mimeType, data } }); }
  if (audioDataUri) { const { mimeType, data } = parseDataUri(audioDataUri); parts.push({ inlineData: { mimeType, data } }); }
  if (videoDataUri) { const { mimeType, data } = parseDataUri(videoDataUri); parts.push({ inlineData: { mimeType, data } }); }
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts },
    config: { systemInstruction: SYSTEM_INSTRUCTION, responseMimeType: 'application/json' }
  });
  return JSON.parse(response.text || "{}");
};

export const fetchGlobalStats = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ 
    model: 'gemini-3-flash-preview', 
    contents: "Research and provide global sextortion statistics for 2024 as JSON. Include: dailyEstimate, annualGrowth, demographic, and summary. Only return raw JSON.", 
    config: { tools: [{ googleSearch: {} }] } 
  });
  
  let statsData = {};
  try {
    const rawText = response.text || "{}";
    const match = rawText.match(/\{[\s\S]*\}/);
    statsData = JSON.parse(match ? match[0] : rawText);
  } catch (err) {
    console.warn("Could not parse search response as JSON", err);
  }

  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const groundingLinks = groundingChunks.map(c => {
    if (c.web?.uri) return { title: c.web.title || 'Source', uri: c.web.uri };
    return null;
  }).filter(l => !!l);

  return { ...statsData, groundingLinks };
};

export const predictTimeline = async (threatContext: string): Promise<TimelinePrediction> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: threatContext, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};

export const trackAttackerConfidence = async (threatContext: string): Promise<ConfidenceTracking> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: threatContext, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};

export const generateSafetyBriefing = async (threatContext: string): Promise<BuddyBriefing> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: threatContext, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};

export const createChatSession = (): Chat => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({ model: 'gemini-3-pro-preview', config: { thinkingConfig: { thinkingBudget: 32768 } } });
};

export const generateImage = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-2.5-flash-image', contents: { parts: [{ text: prompt }] } });
  for (const part of response.candidates[0].content.parts) { if (part.inlineData) return part.inlineData.data; }
  throw new Error("Img fail");
};

export const analyzePrivacyRisk = async (profileText: string): Promise<PrivacyScanResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: profileText, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};

export const generateSafeResponses = async (threatContext: string, profile: string, persona: AIPersona): Promise<ResponseStrategy[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: `Persona: ${persona}, Threat: ${threatContext}`, config: { responseMimeType: "application/json" } });
  return JSON.parse(response.text || "[]");
};

export const createSimulationChat = (profile: string, context: string, difficulty: string, persona: AIPersona): Chat => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({ model: 'gemini-3-pro-preview', config: { systemInstruction: `Difficulty: ${difficulty}. Assistant: ${persona}`, thinkingConfig: { thinkingBudget: 32768 } } });
};

export const stressTestResponse = async (threatContext: string, proposedResponse: string): Promise<StressTestResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: proposedResponse, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};

export const simulateADOSOutcome = async (threatContext: string, action: string): Promise<ADOSResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: action, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};

export const generateTakedownPackage = async (threatContext: string, forensicReport?: ForensicReport): Promise<TakedownPackage> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: threatContext, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};

export const generateForensicReport = async (text: string, imageDataUri?: string, audioDataUri?: string, videoDataUri?: string): Promise<ForensicReport> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: text, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};

export const initiateDECTR = async (threatContext: string, forensicReport?: ForensicReport): Promise<DECTRImpact> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: threatContext, config: { responseMimeType: 'application/json' } });
  return JSON.parse(response.text || "{}");
};
