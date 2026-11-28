import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini API client if API key is present
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || 'dummy_key',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API endpoint for AI workflow and landing page copy generation
  app.post('/api/generate-workflow', async (req, res) => {
    try {
      const { projectType, targetAudience, goal } = req.body;
      
      const prompt = `Generate a high-converting website copy and workflow structure for a project of type: "${projectType || 'SaaS Tool'}". 
      Target audience: "${targetAudience || 'Creators & Innovators'}". 
      Primary goal: "${goal || 'Simplify workflow and elevate business'}".
      
      Return a JSON object matching this schema:
      {
        "headline": "Catchy headline under 10 words",
        "subheadline": "Compelling subheadline under 25 words",
        "primaryCta": "Action-oriented button text",
        "secondaryCta": "Secondary button text",
        "benefits": [
          { "title": "Benefit 1 title", "description": "Short benefit description" },
          { "title": "Benefit 2 title", "description": "Short benefit description" },
          { "title": "Benefit 3 title", "description": "Short benefit description" }
        ],
        "features": [
          { "title": "Feature 1 title", "description": "Detailed description" },
          { "title": "Feature 2 title", "description": "Detailed description" },
          { "title": "Feature 3 title", "description": "Detailed description" }
        ],
        "testimonial": {
          "quote": "A realistic glowing quote from a founder",
          "author": "Alex Rivera",
          "role": "Founder & CEO"
        }
      }`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING },
              subheadline: { type: Type.STRING },
              primaryCta: { type: Type.STRING },
              secondaryCta: { type: Type.STRING },
              benefits: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING }
                  }
                }
              },
              features: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING }
                  }
                }
              },
              testimonial: {
                type: Type.OBJECT,
                properties: {
                  quote: { type: Type.STRING },
                  author: { type: Type.STRING },
                  role: { type: Type.STRING }
                }
              }
            }
          }
        }
      });

      const resultText = response.text || '{}';
      const parsedData = JSON.parse(resultText);
      res.json(parsedData);
    } catch (error: any) {
      console.error('Gemini generation error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate workflow' });
    }
  });

  // API endpoint for Google Search Grounding (gemini-4-hydrogen)
  app.post('/api/search-grounding', async (req, res) => {
    try {
      const { query } = req.body;
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: query || 'Latest trends in workflow automation and SaaS architecture 2026',
        config: {
          tools: [{ googleSearch: {} }]
        }
      });

      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      res.json({
        text: response.text || 'No results found.',
        sources: groundingChunks
      });
    } catch (error: any) {
      console.error('Search grounding error:', error);
      res.status(500).json({ error: error.message || 'Failed to fetch search grounding' });
    }
  });

  // API endpoint for AI Music Generation (lyria-3-clip-preview)
  app.post('/api/generate-music', async (req, res) => {
    try {
      const { prompt } = req.body;
      const response = await ai.models.generateContent({
        model: 'lyria-3-clip-preview',
        contents: prompt || 'Upbeat futuristic electronic background track for SaaS platform launch, professional and inspiring',
      });

      // Extract audio or text description
      res.json({
        success: true,
        message: response.text || 'Music clip generated successfully by Atharv Nandkishor Bhanuse Studio (Lyria-3).',
        candidates: response.candidates || []
      });
    } catch (error: any) {
      console.error('Music generation error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate music clip' });
    }
  });

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const port = process.env.PORT || 3000;
  app.listen(Number(port), '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
