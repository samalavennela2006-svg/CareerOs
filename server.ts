import "dotenv/config";
import express, { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = "gemini-4-hydrogen";

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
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

function sanitizeString(value: unknown, maxLen = 400): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function sanitizeStringArray(value: unknown, maxItems = 25, maxLen = 120): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function sanitizeProfile(raw: unknown) {
  const obj = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
  return {
    name: sanitizeString(obj.name, 80) || "Student",
    educationLevel: sanitizeString(obj.educationLevel, 60) || "Undergraduate",
    streamOrDegree: sanitizeString(obj.streamOrDegree, 100) || "Computer Science",
    academicYear: sanitizeString(obj.academicYear, 40) || "Year 2",
    favouriteSubjects: sanitizeStringArray(obj.favouriteSubjects, 12, 60),
    interests: sanitizeStringArray(obj.interests, 15, 60),
    existingSkills: sanitizeStringArray(obj.existingSkills, 25, 60),
    preferredDomains: sanitizeStringArray(obj.preferredDomains, 10, 60),
    shortTermGoal: sanitizeString(obj.shortTermGoal, 240),
    longTermAmbition: sanitizeString(obj.longTermAmbition, 240),
  };
}

function parseJsonSafely<T>(rawText: string | undefined): T | null {
  if (!rawText) return null;
  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  }
}

async function generateWithRetry(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI["models"]["generateContent"]>[0],
  attempts = 2
) {
  let lastErr: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      lastErr = err;
      if (i < attempts - 1) {
        await new Promise((r) => setTimeout(r, 450 * (i + 1)));
      }
    }
  }
  throw lastErr;
}

function formatGeminiError(err: unknown): { status: number; message: string; code: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes("403") || raw.includes("PERMISSION_DENIED") || raw.includes("API_KEY_INVALID")) {
    return {
      status: 401,
      code: "API_KEY_ERROR",
      message: "Gemini API key is invalid or unauthorized. Please verify GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      code: "RATE_LIMIT",
      message: "Gemini API rate limit reached. Please retry in a moment.",
    };
  }
  return {
    status: 502,
    code: "AI_UPSTREAM_ERROR",
    message: "Unable to reach the Gemini AI service right now.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "256kb" }));

  // 1. Career Discovery & Top 3 Recommendations
  app.post("/api/ai/career-recommendations", async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets.",
        code: "MISSING_API_KEY",
      });
    }

    const profile = sanitizeProfile(req.body?.profile);
    const answers = typeof req.body?.assessmentAnswers === "object" && req.body?.assessmentAnswers !== null
      ? req.body.assessmentAnswers
      : {};

    const prompt = `Analyze this student profile and career assessment answers to recommend the top 3 best-fit careers.

Student Profile:
- Name: ${profile.name}
- Education Level: ${profile.educationLevel}
- Stream / Degree: ${profile.streamOrDegree} (${profile.academicYear})
- Favourite Subjects: ${profile.favouriteSubjects.join(", ") || "Not specified"}
- Interests & Hobbies: ${profile.interests.join(", ") || "Not specified"}
- Existing Skills: ${profile.existingSkills.join(", ") || "Beginner"}
- Preferred Domains: ${profile.preferredDomains.join(", ") || "Open to explore"}
- Short-term Goal: ${profile.shortTermGoal || "Build strong foundations"}
- Long-term Ambition: ${profile.longTermAmbition || "Become job-ready"}

Assessment Answers:
${JSON.stringify(answers, null, 2)}

Rules:
- Recommend exactly 3 distinct, realistic career paths tailored to their education stage (${profile.educationLevel}) and interests.
- Include an indicative matchScore (integer between 72 and 96). Note that this is an AI-generated indicative fit score.
- Make every field concise, practical, and specific to this student.`;

    try {
      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "You are CareerOS, a senior student career architect. Return structured, realistic, encouraging, and concrete career guidance as valid JSON only.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    domain: { type: Type.STRING },
                    matchScore: { type: Type.INTEGER },
                    shortDescription: { type: Type.STRING },
                    whyItMatches: { type: Type.STRING },
                    requiredQualifications: { type: Type.ARRAY, items: { type: Type.STRING } },
                    importantSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                    possibleJobRoles: { type: Type.ARRAY, items: { type: Type.STRING } },
                    futureOpportunities: { type: Type.STRING },
                    alternativePaths: { type: Type.ARRAY, items: { type: Type.STRING } },
                    estimatedReadinessTime: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "title",
                    "domain",
                    "matchScore",
                    "shortDescription",
                    "whyItMatches",
                    "requiredQualifications",
                    "importantSkills",
                    "possibleJobRoles",
                    "futureOpportunities",
                    "alternativePaths",
                    "estimatedReadinessTime",
                  ],
                },
              },
            },
            required: ["summary", "recommendations"],
          },
        },
      });

      const parsed = parseJsonSafely<{ summary: string; recommendations: unknown[] }>(response.text);
      if (!parsed || !Array.isArray(parsed.recommendations) || parsed.recommendations.length === 0) {
        return res.status(502).json({
          error: "Received an incomplete AI response. Please try again.",
          code: "INVALID_AI_JSON",
        });
      }

      return res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({ error: formatted.message, code: formatted.code });
    }
  });

  // 2. Personalized Career Roadmap Generator
  app.post("/api/ai/roadmap", async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets.",
        code: "MISSING_API_KEY",
      });
    }

    const profile = sanitizeProfile(req.body?.profile);
    const careerTitle = sanitizeString(req.body?.careerTitle, 100) || "Full Stack Developer";
    const refinementNote = sanitizeString(req.body?.refinementNote, 300);

    const prompt = `Build a personalized 6-stage career roadmap for ${profile.name} targeting "${careerTitle}".

Student Context:
- Education Level: ${profile.educationLevel} (${profile.streamOrDegree}, ${profile.academicYear})
- Existing Skills: ${profile.existingSkills.join(", ") || "Starting from fundamentals"}
- Short-Term Goal: ${profile.shortTermGoal || "Build strong fundamentals"}
${refinementNote ? `- Specific Adaptation Request: ${refinementNote}` : ""}

Rules:
- Generate 6 sequential stages from fundamentals to job/internship readiness.
- If the student already lists some skills (${profile.existingSkills.join(", ")}), acknowledge them and calibrate Stage 1–2 accordingly.
- Each stage must include 3–4 actionable checklist tasks and 1–2 verified, real learning resource URLs (e.g. developer.mozilla.org, react.dev, roadmap.sh, freecodecamp.org, cs50.harvard.edu, web.dev, kaggle.com, typescriptlang.org). Never invent fake course URLs.`;

    try {
      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "You are CareerOS Roadmap Architect. Generate a clean 6-stage career roadmap with real official documentation/platform URLs.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              careerTitle: { type: Type.STRING },
              overview: { type: Type.STRING },
              stages: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    stageNumber: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    estimatedDuration: { type: Type.STRING },
                    requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                    tasks: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          title: { type: Type.STRING },
                          completed: { type: Type.BOOLEAN },
                        },
                        required: ["id", "title", "completed"],
                      },
                    },
                    resources: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                          platform: { type: Type.STRING },
                          url: { type: Type.STRING },
                        },
                        required: ["title", "platform", "url"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "stageNumber",
                    "title",
                    "description",
                    "estimatedDuration",
                    "requiredSkills",
                    "tasks",
                    "resources",
                  ],
                },
              },
            },
            required: ["careerTitle", "overview", "stages"],
          },
        },
      });

      const parsed = parseJsonSafely<{ careerTitle: string; overview: string; stages: unknown[] }>(response.text);
      if (!parsed || !Array.isArray(parsed.stages) || parsed.stages.length === 0) {
        return res.status(502).json({
          error: "Received an incomplete roadmap from AI. Please try again.",
          code: "INVALID_AI_JSON",
        });
      }

      return res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({ error: formatted.message, code: formatted.code });
    }
  });

  // 3. Learning Recommendations & Daily Plan Generator
  app.post("/api/ai/learning-plan", async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets.",
        code: "MISSING_API_KEY",
      });
    }

    const profile = sanitizeProfile(req.body?.profile);
    const careerTitle = sanitizeString(req.body?.careerTitle, 100) || "Software Developer";
    const currentStageTitle = sanitizeString(req.body?.currentStageTitle, 100) || "Core Fundamentals";

    const prompt = `Create personalized learning recommendations and a 3-task daily learning plan for ${profile.name} pursuing "${careerTitle}", currently at stage "${currentStageTitle}".
Existing skills: ${profile.existingSkills.join(", ") || "Beginner"}.
Use ONLY real, verified, official URLs such as https://developer.mozilla.org, https://react.dev, https://www.freecodecamp.org, https://roadmap.sh, https://cs50.harvard.edu, https://web.dev, https://www.kaggle.com/learn, https://www.typescriptlang.org/docs, https://docs.python.org/3/tutorial, https://www.figma.com/resource-library. Do NOT invent unknown URLs.`;

    try {
      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "You are CareerOS Learning Coach. Return structured learning recommendations across Beginner, Intermediate, and Advanced levels plus 3 daily tasks.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              dailyTasks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    durationMinutes: { type: Type.INTEGER },
                    skill: { type: Type.STRING },
                  },
                  required: ["id", "title", "durationMinutes", "skill"],
                },
              },
              resources: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    platform: { type: Type.STRING },
                    skillCovered: { type: Type.STRING },
                    difficulty: { type: Type.STRING },
                    estimatedDuration: { type: Type.STRING },
                    resourceType: { type: Type.STRING },
                    url: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "title",
                    "platform",
                    "skillCovered",
                    "difficulty",
                    "estimatedDuration",
                    "resourceType",
                    "url",
                  ],
                },
              },
            },
            required: ["dailyTasks", "resources"],
          },
        },
      });

      const parsed = parseJsonSafely<{ dailyTasks: unknown[]; resources: unknown[] }>(response.text);
      if (!parsed || !Array.isArray(parsed.dailyTasks)) {
        return res.status(502).json({
          error: "Received incomplete learning data from AI. Please try again.",
          code: "INVALID_AI_JSON",
        });
      }

      return res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({ error: formatted.message, code: formatted.code });
    }
  });

  // 4. AI Project Recommendations
  app.post("/api/ai/projects", async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets.",
        code: "MISSING_API_KEY",
      });
    }

    const profile = sanitizeProfile(req.body?.profile);
    const careerTitle = sanitizeString(req.body?.careerTitle, 100) || "Software Developer";

    const prompt = `Suggest 4 practical, portfolio-worthy projects for ${profile.name} (${profile.educationLevel}) aiming for "${careerTitle}".
Existing skills: ${profile.existingSkills.join(", ") || "Fundamentals"}.
Include a mix of Beginner, Intermediate, and Advanced projects with concrete step-by-step build plans.`;

    try {
      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "You are CareerOS Project Architect. Return 4 real-world student project blueprints as JSON.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              projects: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    difficulty: { type: Type.STRING },
                    technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
                    skillsGained: { type: Type.ARRAY, items: { type: Type.STRING } },
                    estimatedTime: { type: Type.STRING },
                    steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: [
                    "id",
                    "name",
                    "description",
                    "difficulty",
                    "technologies",
                    "skillsGained",
                    "estimatedTime",
                    "steps",
                  ],
                },
              },
            },
            required: ["projects"],
          },
        },
      });

      const parsed = parseJsonSafely<{ projects: unknown[] }>(response.text);
      if (!parsed || !Array.isArray(parsed.projects)) {
        return res.status(502).json({
          error: "Received incomplete project recommendations from AI. Please try again.",
          code: "INVALID_AI_JSON",
        });
      }

      return res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({ error: formatted.message, code: formatted.code });
    }
  });

  // 5. Personal AI Career Agent (Contextual Guidance + Skill Gap + Weekly Plan)
  app.post("/api/ai/agent", async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets.",
        code: "MISSING_API_KEY",
      });
    }

    const profile = sanitizeProfile(req.body?.profile);
    const question = sanitizeString(req.body?.message, 600);
    if (!question) {
      return res.status(400).json({ error: "Please enter a question or choose a quick action." });
    }

    const context = typeof req.body?.context === "object" && req.body?.context !== null ? req.body.context : {};
    const careerGoal = sanitizeString(context.careerGoal, 100) || "Not selected yet";
    const readinessPercent = Number(context.readinessPercent) || 0;
    const completedStages = sanitizeStringArray(context.completedStages, 10, 100);
    const currentStage = sanitizeString(context.currentStage, 120) || "Stage 1";
    const completedProjects = sanitizeStringArray(context.completedProjects, 10, 100);
    const activeProjects = sanitizeStringArray(context.activeProjects, 10, 100);
    const completedDailyTasksCount = Number(context.completedDailyTasksCount) || 0;
    const totalDailyTasksCount = Number(context.totalDailyTasksCount) || 0;

    const prompt = `Student Question / Request: "${question}"

Live Student Context:
- Name: ${profile.name}
- Education: ${profile.educationLevel} · ${profile.streamOrDegree} (${profile.academicYear})
- Existing Skills: ${profile.existingSkills.join(", ") || "None listed yet"}
- Selected Career Goal: ${careerGoal}
- Overall Career Readiness: ${readinessPercent}%
- Completed Roadmap Stages: ${completedStages.join(", ") || "None yet"}
- Current Active Roadmap Stage: ${currentStage}
- Daily Learning Progress Today: ${completedDailyTasksCount}/${totalDailyTasksCount} tasks completed
- Active Projects: ${activeProjects.join(", ") || "None started yet"}
- Completed Projects: ${completedProjects.join(", ") || "None completed yet"}
- Short-term Goal: ${profile.shortTermGoal || "Not specified"}

Respond directly to the student's context—reference their actual career goal, current roadmap stage, existing skills, and project progress. Avoid generic motivational filler. Give concrete next actions, identify missing skills, and output a structured weekly/daily action checklist.`;

    try {
      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "You are the Personal AI Career Agent inside CareerOS. Always ground every recommendation in the student's actual profile, roadmap progress, projects, and missing skills. Be specific, practical, and encouraging.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: { type: Type.STRING },
              missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              actionPlan: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    step: { type: Type.STRING },
                    timeframe: { type: Type.STRING },
                    priority: { type: Type.STRING },
                  },
                  required: ["step", "timeframe", "priority"],
                },
              },
              recommendedProject: { type: Type.STRING },
              readinessVerdict: { type: Type.STRING },
            },
            required: ["reply", "missingSkills", "actionPlan", "recommendedProject", "readinessVerdict"],
          },
        },
      });

      const parsed = parseJsonSafely<{
        reply: string;
        missingSkills: string[];
        actionPlan: Array<{ step: string; timeframe: string; priority: string }>;
        recommendedProject: string;
        readinessVerdict: string;
      }>(response.text);

      if (!parsed || !parsed.reply) {
        return res.status(502).json({
          error: "Received an empty response from AI Career Agent. Please try again.",
          code: "INVALID_AI_JSON",
        });
      }

      return res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({ error: formatted.message, code: formatted.code });
    }
  });

  // 6. Skill Gap Analysis
  app.post("/api/ai/skill-gap", async (req: Request, res: Response) => {
    const ai = createGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets.",
        code: "MISSING_API_KEY",
      });
    }

    const profile = sanitizeProfile(req.body?.profile);
    const careerTitle = sanitizeString(req.body?.careerTitle, 100) || "Software Developer";

    const prompt = `Perform a concrete skill gap analysis for ${profile.name} (${profile.educationLevel}) targeting "${careerTitle}".
Current skills: ${profile.existingSkills.join(", ") || "None listed"}.
Identify matched skills, top 5 missing high-impact skills with learning estimates, and a concise next milestone recommendation.`;

    try {
      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: "You are CareerOS Skill Gap Analyst. Return structured JSON.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              readinessSummary: { type: Type.STRING },
              matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              missingSkills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    skill: { type: Type.STRING },
                    priority: { type: Type.STRING },
                    estimatedTime: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ["skill", "priority", "estimatedTime", "reason"],
                },
              },
            },
            required: ["readinessSummary", "matchedSkills", "missingSkills"],
          },
        },
      });

      const parsed = parseJsonSafely<{
        readinessSummary: string;
        matchedSkills: string[];
        missingSkills: Array<{ skill: string; priority: string; estimatedTime: string; reason: string }>;
      }>(response.text);

      if (!parsed || !parsed.readinessSummary) {
        return res.status(502).json({
          error: "Received an incomplete skill gap analysis. Please try again.",
          code: "INVALID_AI_JSON",
        });
      }

      return res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({ error: formatted.message, code: formatted.code });
    }
  });

  // Vite Dev Middleware or Static Production Build
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build artifacts not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CareerOS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start CareerOS server:", err);
  process.exit(1);
});
