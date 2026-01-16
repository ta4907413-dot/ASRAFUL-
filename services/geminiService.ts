
import { GoogleGenAI, Type } from "@google/genai";
import { ScriptContent, AuditResult, VideoData } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDocumentaryScript = async (topic: string, style: string): Promise<ScriptContent> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Generate a full documentary script for the topic: "${topic}" in a ${style} style. 
    Provide an optimized YouTube title, description, and SEO tags.
    Break the script into logical segments with narration and suggested visuals.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          segments: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                timeframe: { type: Type.STRING },
                narration: { type: Type.STRING },
                visuals: { type: Type.STRING },
              },
              required: ["timeframe", "narration", "visuals"],
            }
          }
        },
        required: ["title", "description", "tags", "segments"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateThumbnailImage = async (prompt: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `Create a high-quality YouTube thumbnail image. Visual style: cinematic, vibrant, attention-grabbing. Subject: ${prompt}` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};

export const auditVideoSEO = async (video: VideoData): Promise<AuditResult> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this YouTube video's SEO performance and provide specific improvements to help it rank higher.
    Video Title: ${video.title}
    Description: ${video.description}
    Tags: ${video.tags.join(', ')}
    
    Identify current mistakes and provide high-impact recommendations.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER, description: "SEO score from 0-100" },
          mistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                field: { type: Type.STRING, enum: ["Title", "Description", "Tags", "Thumbnail"] },
                issue: { type: Type.STRING },
                recommendation: { type: Type.STRING },
                impact: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
              },
              required: ["field", "issue", "recommendation", "impact"]
            }
          }
        },
        required: ["overallScore", "mistakes", "recommendations"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};
