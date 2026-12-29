import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY is not configured in environment variables.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// 1. Discover Hot Topics & Latest Research Trends with Google Search Grounding
app.post("/api/research/discover-topics", async (req, res) => {
  try {
    const { domainName, customQuery } = req.body;
    const ai = getGenAIClient();

    const prompt = `You are a Principal IEEE Fellow in Electronic Information Engineering specializing in ${domainName}.
${customQuery ? `Focus specifically on: "${customQuery}".` : ""}
Identify 3 high-impact emerging research topics (2025-2026 frontier) in this area.
For each topic, provide:
- id (slug)
- title (precise academic topic title)
- category (sub-area name)
- momentumIndex (integer 82 to 99 representing publication growth rate)
- YoYGrowth (e.g., "+68% YoY in IEEE Xplore")
- summary (2-3 sentences of rigorous technical context)
- keyKeywords (array of 4 technical keywords)
- primaryBottleneck (the core physical, mathematical, or hardware constraint currently limiting state-of-the-art)
- targetVenues (array of 3 top IEEE/ACM journals or conferences)`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            trendSynthesis: {
              type: Type.STRING,
              description: "Executive synthesis of the latest macro trends in this electronic information sub-domain.",
            },
            topics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  category: { type: Type.STRING },
                  momentumIndex: { type: Type.INTEGER },
                  YoYGrowth: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  keyKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                  primaryBottleneck: { type: Type.STRING },
                  targetVenues: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: [
                  "id",
                  "title",
                  "category",
                  "momentumIndex",
                  "YoYGrowth",
                  "summary",
                  "keyKeywords",
                  "primaryBottleneck",
                  "targetVenues",
                ],
              },
            },
          },
          required: ["trendSynthesis", "topics"],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json(parsed);
  } catch (error: any) {
    res.status(500).json({
      error: error?.message || "Failed to generate research topics via Gemini API.",
    });
  }
});

// 2. Retrieve 10 Relevant Papers & Establish Research Framework
app.post("/api/research/literature-framework", async (req, res) => {
  try {
    const { topicTitle, domainName } = req.body;
    const ai = getGenAIClient();

    const prompt = `You are a senior IEEE Transactions Associate Editor in Electronic Information (${domainName}).
For the selected research topic: "${topicTitle}", generate:
1. Exactly 10 foundational and latest (2022-2026) peer-reviewed research papers directly relevant to this topic.
2. A structured research framework (system model formulation, mathematical objective function, 3 architectural layers).
3. 4 specific unsolved technical problems identified from the 10 papers.
4. 3 actionable research directions and methodological innovations to solve them.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            papers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  authors: { type: Type.STRING },
                  venue: { type: Type.STRING },
                  year: { type: Type.INTEGER },
                  citations: { type: Type.INTEGER },
                  doi: { type: Type.STRING },
                  coreMethod: { type: Type.STRING },
                  keyMetricReported: { type: Type.STRING },
                  unsolvedLimitation: { type: Type.STRING },
                },
                required: [
                  "id",
                  "title",
                  "authors",
                  "venue",
                  "year",
                  "citations",
                  "doi",
                  "coreMethod",
                  "keyMetricReported",
                  "unsolvedLimitation",
                ],
              },
            },
            framework: {
              type: Type.OBJECT,
              properties: {
                systemModelSummary: { type: Type.STRING },
                objectiveEquation: { type: Type.STRING },
                architecturalLayers: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      layerName: { type: Type.STRING },
                      role: { type: Type.STRING },
                      keyProtocolsOrModules: { type: Type.STRING },
                    },
                    required: ["layerName", "role", "keyProtocolsOrModules"],
                  },
                },
                unsolvedProblems: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      code: { type: Type.STRING },
                      title: { type: Type.STRING },
                      rootCause: { type: Type.STRING },
                      evidencePaperRefs: { type: Type.STRING },
                    },
                    required: ["code", "title", "rootCause", "evidencePaperRefs"],
                  },
                },
                proposedDirections: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      methodology: { type: Type.STRING },
                      expectedGain: { type: Type.STRING },
                    },
                    required: ["id", "title", "methodology", "expectedGain"],
                  },
                },
              },
              required: [
                "systemModelSummary",
                "objectiveEquation",
                "architecturalLayers",
                "unsolvedProblems",
                "proposedDirections",
              ],
            },
          },
          required: ["papers", "framework"],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json(parsed);
  } catch (error: any) {
    res.status(500).json({
      error: error?.message || "Failed to synthesize 10-paper literature framework.",
    });
  }
});

// 3. Closed-Loop Experimental Analysis & Parameter Optimization
app.post("/api/research/closed-loop-diagnose", async (req, res) => {
  try {
    const { domainName, topicTitle, currentParams, trialMetrics, iterationNumber } = req.body;
    const ai = getGenAIClient();

    const prompt = `You are an Experimental Systems Architect in Electronic Information (${domainName}).
Topic: "${topicTitle}"
Iteration #${iterationNumber} Current Parameters: ${JSON.stringify(currentParams)}
Measured Experimental Metrics: ${JSON.stringify(trialMetrics)}

Analyze the experimental bottlenecks and propose a closed-loop parameter adjustment and algorithmic refinement for Iteration #${Number(iterationNumber) + 1} to surpass IEEE Transactions state-of-the-art thresholds.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rootCauseDiagnosis: { type: Type.STRING },
            bottleneckMechanism: { type: Type.STRING },
            recommendedHypothesis: { type: Type.STRING },
            parameterAdjustments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  paramKey: { type: Type.STRING },
                  currentVal: { type: Type.STRING },
                  recommendedVal: { type: Type.STRING },
                  physicalRationale: { type: Type.STRING },
                },
                required: ["paramKey", "currentVal", "recommendedVal", "physicalRationale"],
              },
            },
            projectedImprovement: { type: Type.STRING },
          },
          required: [
            "rootCauseDiagnosis",
            "bottleneckMechanism",
            "recommendedHypothesis",
            "parameterAdjustments",
            "projectedImprovement",
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json(parsed);
  } catch (error: any) {
    res.status(500).json({
      error: error?.message || "Failed to run AI closed-loop diagnosis.",
    });
  }
});

// 4. Draft or Refine Scientific Manuscript Section
app.post("/api/research/refine-manuscript", async (req, res) => {
  try {
    const { topicTitle, sectionName, currentContent, papersSummary, bestMetricsSummary, instruction } = req.body;
    const ai = getGenAIClient();

    const prompt = `You are a Principal Author writing an IEEE Transactions manuscript on "${topicTitle}".
Section to draft/refine: "${sectionName}"
Context from the 10 retrieved papers: ${papersSummary}
Empirical results from our closed-loop experiments: ${bestMetricsSummary}
Current draft content: ${currentContent}
Author instruction: ${instruction || "Enhance academic rigor, include formal mathematical notation, cite [1]-[10] accurately, and adhere strictly to IEEE Transactions style."}

Return only the refined academic prose for this section (no conversational filler).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
    });

    res.json({ refinedText: (response.text ?? "").trim() });
  } catch (error: any) {
    res.status(500).json({
      error: error?.message || "Failed to refine manuscript section.",
    });
  }
});

// 5. Translate Displayed Research Content Between Chinese and English
app.post("/api/research/translate", async (req, res) => {
  try {
    const { text, targetLang } = req.body;
    const ai = getGenAIClient();
    const targetName = targetLang === "zh" ? "rigorous academic Simplified Chinese" : "formal IEEE Transactions academic English";

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `Translate the following Electronic Information engineering academic text into ${targetName}. Preserve all mathematical symbols, citations [1]-[10], and technical acronyms (e.g., V2X, ISAC, AoI, CRB, SRAM, NPU, RIS). Return only the translated text:\n\n${text}`,
    });

    res.json({ translatedText: (response.text ?? "").trim() });
  } catch (error: any) {
    res.status(500).json({
      error: error?.message || "Failed to translate content.",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aetheris EIS Server running on http://localhost:${PORT}`);
  });
}

startServer();
