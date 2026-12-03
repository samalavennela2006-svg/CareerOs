import {
  AssessmentAnswers,
  CareerRecommendation,
  CareerRoadmap,
  DailyLearningTask,
  LearningResource,
  ProjectItem,
  SkillGapReport,
  StudentProfile,
} from "../types/career";

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  code?: string;
}

async function postJson<T>(url: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        error: typeof json?.error === "string" ? json.error : `Request failed (${res.status})`,
        code: typeof json?.code === "string" ? json.code : "HTTP_ERROR",
      };
    }

    return { ok: true, data: json as T };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error while contacting CareerOS AI.",
      code: "NETWORK_ERROR",
    };
  }
}

export function fetchCareerRecommendations(
  profile: StudentProfile,
  assessmentAnswers: AssessmentAnswers
) {
  return postJson<{ summary: string; recommendations: CareerRecommendation[] }>(
    "/api/ai/career-recommendations",
    { profile, assessmentAnswers }
  );
}

export function fetchGeneratedRoadmap(
  profile: StudentProfile,
  careerTitle: string,
  refinementNote?: string
) {
  return postJson<{
    careerTitle: string;
    overview: string;
    stages: CareerRoadmap["stages"];
  }>("/api/ai/roadmap", { profile, careerTitle, refinementNote });
}

export function fetchLearningPlan(
  profile: StudentProfile,
  careerTitle: string,
  currentStageTitle: string
) {
  return postJson<{
    dailyTasks: Array<Omit<DailyLearningTask, "completed">>;
    resources: LearningResource[];
  }>("/api/ai/learning-plan", { profile, careerTitle, currentStageTitle });
}

export function fetchRecommendedProjects(profile: StudentProfile, careerTitle: string) {
  return postJson<{
    projects: Array<Omit<ProjectItem, "completedStepIndices" | "status">>;
  }>("/api/ai/projects", { profile, careerTitle });
}

export function fetchSkillGap(profile: StudentProfile, careerTitle: string) {
  return postJson<SkillGapReport>("/api/ai/skill-gap", { profile, careerTitle });
}

export interface AgentResponsePayload {
  reply: string;
  missingSkills: string[];
  actionPlan: Array<{ step: string; timeframe: string; priority: string }>;
  recommendedProject: string;
  readinessVerdict: string;
}

export function askCareerAgent(
  profile: StudentProfile,
  message: string,
  context: {
    careerGoal: string;
    readinessPercent: number;
    completedStages: string[];
    currentStage: string;
    completedProjects: string[];
    activeProjects: string[];
    completedDailyTasksCount: number;
    totalDailyTasksCount: number;
  }
) {
  return postJson<AgentResponsePayload>("/api/ai/agent", {
    profile,
    message,
    context,
  });
}
