
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION, MODEL_ID } from "../constants";
import { DetectionRequest, DetectionResponse } from "../types";

export class GeminiDetectionService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async detect(request: DetectionRequest): Promise<DetectionResponse> {
    try {
      const response = await this.ai.models.generateContent({
        model: MODEL_ID,
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType: "audio/mp3",
                  data: request.audioBase64
                }
              },
              {
                text: `Analyze this ${request.language} audio sample. Perform deep acoustic feature extraction and classify as HUMAN or AI_GENERATED. Provide metrics for pitch variance, spectral centroid, and harmonic consistency.`
              }
            ]
          }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              classification: { type: Type.STRING },
              confidenceScore: { type: Type.NUMBER },
              explanation: { type: Type.STRING },
              metadata: {
                type: Type.OBJECT,
                properties: {
                  pitchVariance: { type: Type.NUMBER },
                  spectralCentroid: { type: Type.NUMBER },
                  harmonicConsistency: { type: Type.NUMBER }
                }
              }
            },
            required: ["classification", "confidenceScore", "explanation"]
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      
      return {
        status: 'success',
        language: request.language,
        classification: result.classification,
        confidenceScore: result.confidenceScore,
        explanation: result.explanation,
        metadata: result.metadata
      };
    } catch (error) {
      console.error("Detection Error:", error);
      return {
        status: 'error',
        message: "Analysis failed. Ensure the audio is valid MP3 and base64 encoded."
      };
    }
  }
}

export const detectionService = new GeminiDetectionService();
