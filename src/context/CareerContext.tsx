import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  AgentMessage,
  ApplicationStatus,
  AppScreen,
  AssessmentAnswers,
  CareerRecommendation,
  CareerRoadmap,
  DailyLearningTask,
  ExploreTab,
  LearningResource,
  ProjectItem,
  SkillGapReport,
  StudentProfile,
} from "../types/career";
import {
  buildFallbackRoadmap,
  buildFallbackSkillGap,
  CURATED_CAREERS,
  CURATED_DAILY_TASKS,
  CURATED_OPPORTUNITIES,
  CURATED_PROJECTS,
  CURATED_RESOURCES,
  DEFAULT_ASSESSMENT,
  DEFAULT_PROFILE,
  DEMO_PROFILE,
} from "../data/curatedData";
import {
  askCareerAgent,
  fetchCareerRecommendations,
  fetchGeneratedRoadmap,
  fetchLearningPlan,
  fetchRecommendedProjects,
  fetchSkillGap,
} from "../services/aiService";

const STORAGE_KEY = "careeros_state_v1";

interface PersistedState {
  hasCompletedOnboarding: boolean;
  isGuestMode: boolean;
  theme: "dark" | "light";
  profile: StudentProfile;
  assessmentAnswers: AssessmentAnswers;
  assessmentSummary: string;
  recommendations: CareerRecommendation[];
  savedCareerIds: string[];
  selectedCareerTitle: string;
  roadmap: CareerRoadmap | null;
  dailyTasks: DailyLearningTask[];
  learningResources: LearningResource[];
  weeklyStreakDays: number;
  projects: ProjectItem[];
  opportunityStatuses: Record<string, ApplicationStatus>;
  agentMessages: AgentMessage[];
  skillGap: SkillGapReport | null;
}

interface CareerContextValue extends PersistedState {
  activeScreen: AppScreen;
  setActiveScreen: (screen: AppScreen) => void;
  exploreTab: ExploreTab;
  setExploreTab: (tab: ExploreTab) => void;
  selectedCareerDetail: CareerRecommendation | null;
  openCareerDetail: (career: CareerRecommendation) => void;
  selectedMilestoneId: string | null;
  openMilestoneDetail: (stageId: string) => void;
  selectedProjectId: string | null;
  openProjectDetail: (projectId: string) => void;
  compareCareerIds: string[];
  toggleCompareCareer: (id: string) => void;
  toggleTheme: () => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  updateAssessment: (patch: Partial<AssessmentAnswers>) => void;
  completeOnboardingAndAssess: () => Promise<void>;
  enterDemoWorkspace: () => void;
  runCareerDiscoveryAI: () => Promise<void>;
  selectPrimaryCareer: (careerTitle: string, navigateToRoadmap?: boolean) => Promise<void>;
  toggleSaveCareer: (careerId: string) => void;
  toggleRoadmapTask: (stageId: string, taskId: string) => void;
  completeEntireStage: (stageId: string) => void;
  regenerateRoadmap: (refinementNote?: string) => Promise<void>;
  toggleDailyTask: (taskId: string) => void;
  refreshLearningPlanAI: () => Promise<void>;
  updateProjectStatus: (projectId: string, status: ProjectItem["status"]) => void;
  toggleProjectStep: (projectId: string, stepIndex: number) => void;
  refreshProjectsAI: () => Promise<void>;
  setOpportunityStatus: (opportunityId: string, status: ApplicationStatus) => void;
  sendAgentMessage: (prompt: string) => Promise<void>;
  runSkillGapAI: () => Promise<void>;
  resetWorkspace: () => void;
  loadingStates: {
    assessment: boolean;
    roadmap: boolean;
    learning: boolean;
    projects: boolean;
    agent: boolean;
    skillGap: boolean;
  };
  aiNotice: string | null;
  dismissAiNotice: () => void;
  readinessPercent: number;
  currentStageIndex: number;
  nextBestStep: {
    title: string;
    description: string;
    ctaLabel: string;
    targetScreen: AppScreen;
    stageId?: string;
  };
  opportunities: typeof CURATED_OPPORTUNITIES;
  allCareers: CareerRecommendation[];
}

const initialSeedRoadmap = buildFallbackRoadmap("Full Stack Developer", DEMO_PROFILE);

function getInitialPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        hasCompletedOnboarding: Boolean(parsed.hasCompletedOnboarding),
        isGuestMode: parsed.isGuestMode ?? true,
        theme: parsed.theme === "light" ? "light" : "dark",
        profile: parsed.profile ? { ...DEFAULT_PROFILE, ...parsed.profile } : DEFAULT_PROFILE,
        assessmentAnswers: parsed.assessmentAnswers
          ? { ...DEFAULT_ASSESSMENT, ...parsed.assessmentAnswers }
          : DEFAULT_ASSESSMENT,
        assessmentSummary: parsed.assessmentSummary || "",
        recommendations:
          Array.isArray(parsed.recommendations) && parsed.recommendations.length > 0
            ? parsed.recommendations
            : CURATED_CAREERS.slice(0, 3),
        savedCareerIds: Array.isArray(parsed.savedCareerIds) ? parsed.savedCareerIds : ["full-stack-developer"],
        selectedCareerTitle: parsed.selectedCareerTitle || "Full Stack Developer",
        roadmap: parsed.roadmap || initialSeedRoadmap,
        dailyTasks:
          Array.isArray(parsed.dailyTasks) && parsed.dailyTasks.length > 0
            ? parsed.dailyTasks
            : CURATED_DAILY_TASKS,
        learningResources:
          Array.isArray(parsed.learningResources) && parsed.learningResources.length > 0
            ? parsed.learningResources
            : CURATED_RESOURCES,
        weeklyStreakDays: typeof parsed.weeklyStreakDays === "number" ? parsed.weeklyStreakDays : 4,
        projects:
          Array.isArray(parsed.projects) && parsed.projects.length > 0 ? parsed.projects : CURATED_PROJECTS,
        opportunityStatuses: parsed.opportunityStatuses || { "opp-2": "Saved" },
        agentMessages: Array.isArray(parsed.agentMessages) ? parsed.agentMessages : [],
        skillGap: parsed.skillGap || null,
      };
    }
  } catch {
    // Ignore storage read errors
  }

  return {
    hasCompletedOnboarding: false,
    isGuestMode: true,
    theme: "dark",
    profile: DEFAULT_PROFILE,
    assessmentAnswers: DEFAULT_ASSESSMENT,
    assessmentSummary: "",
    recommendations: CURATED_CAREERS.slice(0, 3),
    savedCareerIds: ["full-stack-developer"],
    selectedCareerTitle: "Full Stack Developer",
    roadmap: initialSeedRoadmap,
    dailyTasks: CURATED_DAILY_TASKS,
    learningResources: CURATED_RESOURCES,
    weeklyStreakDays: 4,
    projects: CURATED_PROJECTS,
    opportunityStatuses: { "opp-2": "Saved" },
    agentMessages: [],
    skillGap: null,
  };
}

const CareerContext = createContext<CareerContextValue | null>(null);

export function CareerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(getInitialPersistedState);
  const [activeScreen, setActiveScreen] = useState<AppScreen>(() =>
    getInitialPersistedState().hasCompletedOnboarding ? "home" : "splash"
  );
  const [exploreTab, setExploreTab] = useState<ExploreTab>("learn");
  const [selectedCareerDetail, setSelectedCareerDetail] = useState<CareerRecommendation | null>(null);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [compareCareerIds, setCompareCareerIds] = useState<string[]>([]);
  const [aiNotice, setAiNotice] = useState<string | null>(null);

  const [loadingStates, setLoadingStates] = useState({
    assessment: false,
    roadmap: false,
    learning: false,
    projects: false,
    agent: false,
    skillGap: false,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [state.theme]);

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === "dark" ? "light" : "dark" }));
  };

  const updateProfile = (patch: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const updateAssessment = (patch: Partial<AssessmentAnswers>) => {
    setState((prev) => ({
      ...prev,
      assessmentAnswers: { ...prev.assessmentAnswers, ...patch },
    }));
  };

  const readinessPercent = useMemo(() => {
    const roadmap = state.roadmap;
    let totalTasks = 0;
    let doneTasks = 0;
    if (roadmap) {
      for (const stage of roadmap.stages) {
        totalTasks += stage.tasks.length;
        doneTasks += stage.tasks.filter((t) => t.completed).length;
      }
    }
    const roadmapRatio = totalTasks > 0 ? doneTasks / totalTasks : 0;
    const completedProjects = state.projects.filter((p) => p.status === "completed").length;
    const inProgressProjects = state.projects.filter((p) => p.status === "in_progress").length;
    const projectScore = Math.min(1, (completedProjects * 1 + inProgressProjects * 0.4) / 3);
    const dailyDone = state.dailyTasks.filter((t) => t.completed).length;
    const dailyRatio = state.dailyTasks.length > 0 ? dailyDone / state.dailyTasks.length : 0;

    return Math.round((roadmapRatio * 0.6 + projectScore * 0.25 + dailyRatio * 0.15) * 100);
  }, [state.roadmap, state.projects, state.dailyTasks]);

  const currentStageIndex = useMemo(() => {
    if (!state.roadmap || state.roadmap.stages.length === 0) return 0;
    const idx = state.roadmap.stages.findIndex((stage) => stage.tasks.some((t) => !t.completed));
    return idx === -1 ? state.roadmap.stages.length - 1 : idx;
  }, [state.roadmap]);

  const nextBestStep = useMemo(() => {
    const stage = state.roadmap?.stages[currentStageIndex];
    const nextTask = stage?.tasks.find((t) => !t.completed);
    if (stage && nextTask) {
      return {
        title: `Complete "${nextTask.title}"`,
        description: `Stage ${stage.stageNumber} (${stage.title}) brings you closer to your ${state.selectedCareerTitle} goal.`,
        ctaLabel: "Continue Roadmap",
        targetScreen: "milestone_detail" as AppScreen,
        stageId: stage.id,
      };
    }
    const pendingDaily = state.dailyTasks.find((t) => !t.completed);
    if (pendingDaily) {
      return {
        title: pendingDaily.title,
        description: `${pendingDaily.durationMinutes} min focused session to strengthen ${pendingDaily.skill}.`,
        ctaLabel: "Start Learning",
        targetScreen: "explore" as AppScreen,
      };
    }
    return {
      title: "Ask CareerOS AI Agent for your weekly plan",
      description: `Review your ${readinessPercent}% readiness and unlock your next project milestone.`,
      ctaLabel: "Open AI Agent",
      targetScreen: "agent" as AppScreen,
    };
  }, [state.roadmap, currentStageIndex, state.selectedCareerTitle, state.dailyTasks, readinessPercent]);

  const runCareerDiscoveryAI = async () => {
    setLoadingStates((prev) => ({ ...prev, assessment: true }));
    setAiNotice(null);
    const res = await fetchCareerRecommendations(state.profile, state.assessmentAnswers);
    if (res.ok && res.data?.recommendations?.length) {
      setState((prev) => ({
        ...prev,
        hasCompletedOnboarding: true,
        assessmentSummary: res.data!.summary,
        recommendations: res.data!.recommendations.slice(0, 3),
        selectedCareerTitle: res.data!.recommendations[0].title,
      }));
      setActiveScreen("recommendations");
    } else {
      // Score curated careers transparently using student profile if AI service is unavailable
      const domains = state.profile.preferredDomains.map((d) => d.toLowerCase());
      const ranked = [...CURATED_CAREERS]
        .map((career) => {
          const domainMatch = domains.some((d) => career.domain.toLowerCase().includes(d)) ? 10 : 0;
          return {
            ...career,
            matchScore: Math.min(94, Math.max(74, career.matchScore + domainMatch - 4)),
          };
        })
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3);

      setState((prev) => ({
        ...prev,
        hasCompletedOnboarding: true,
        assessmentSummary:
          "Showing curated career recommendations matched to your profile while live Gemini AI is unavailable.",
        recommendations: ranked,
        selectedCareerTitle: ranked[0].title,
      }));
      setAiNotice(
        `${res.error || "Gemini AI unavailable."} Showing curated profile-matched careers so you can keep exploring.`
      );
      setActiveScreen("recommendations");
    }
    setLoadingStates((prev) => ({ ...prev, assessment: false }));
  };

  const completeOnboardingAndAssess = async () => {
    setState((prev) => ({ ...prev, hasCompletedOnboarding: true }));
    await runCareerDiscoveryAI();
  };

  const enterDemoWorkspace = () => {
    const seededRoadmap = buildFallbackRoadmap("Full Stack Developer", DEMO_PROFILE);
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      isGuestMode: true,
      profile: DEMO_PROFILE,
      assessmentSummary:
        "Tailored for your CS coursework, Python/Web foundations, and goal to land a software internship.",
      recommendations: CURATED_CAREERS.slice(0, 3),
      selectedCareerTitle: "Full Stack Developer",
      roadmap: seededRoadmap,
      skillGap: buildFallbackSkillGap("Full Stack Developer", DEMO_PROFILE),
    }));
    setActiveScreen("home");
  };

  const selectPrimaryCareer = async (careerTitle: string, navigateToRoadmap = true) => {
    setState((prev) => ({ ...prev, selectedCareerTitle: careerTitle }));
    setLoadingStates((prev) => ({ ...prev, roadmap: true }));
    setAiNotice(null);

    const res = await fetchGeneratedRoadmap(state.profile, careerTitle);
    if (res.ok && res.data?.stages?.length) {
      setState((prev) => ({
        ...prev,
        selectedCareerTitle: careerTitle,
        roadmap: {
          careerTitle: res.data!.careerTitle || careerTitle,
          overview: res.data!.overview,
          stages: res.data!.stages,
          generatedAt: new Date().toISOString(),
          isOfflineFallback: false,
        },
        skillGap: buildFallbackSkillGap(careerTitle, prev.profile),
      }));
    } else {
      const fallback = buildFallbackRoadmap(careerTitle, state.profile);
      setState((prev) => ({
        ...prev,
        selectedCareerTitle: careerTitle,
        roadmap: fallback,
        skillGap: buildFallbackSkillGap(careerTitle, prev.profile),
      }));
      setAiNotice(
        `${res.error || "Live AI roadmap unavailable."} Generated a structured offline roadmap for ${careerTitle}.`
      );
    }
    setLoadingStates((prev) => ({ ...prev, roadmap: false }));
    if (navigateToRoadmap) {
      setActiveScreen("roadmap");
    }
  };

  const regenerateRoadmap = async (refinementNote?: string) => {
    setLoadingStates((prev) => ({ ...prev, roadmap: true }));
    setAiNotice(null);
    const res = await fetchGeneratedRoadmap(state.profile, state.selectedCareerTitle, refinementNote);
    if (res.ok && res.data?.stages?.length) {
      setState((prev) => ({
        ...prev,
        roadmap: {
          careerTitle: res.data!.careerTitle || prev.selectedCareerTitle,
          overview: res.data!.overview,
          stages: res.data!.stages,
          generatedAt: new Date().toISOString(),
          isOfflineFallback: false,
        },
      }));
    } else {
      setAiNotice(res.error || "Could not refresh roadmap from Gemini AI right now.");
    }
    setLoadingStates((prev) => ({ ...prev, roadmap: false }));
  };

  const toggleSaveCareer = (careerId: string) => {
    setState((prev) => {
      const exists = prev.savedCareerIds.includes(careerId);
      return {
        ...prev,
        savedCareerIds: exists
          ? prev.savedCareerIds.filter((id) => id !== careerId)
          : [...prev.savedCareerIds, careerId],
      };
    });
  };

  const toggleCompareCareer = (id: string) => {
    setCompareCareerIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const toggleRoadmapTask = (stageId: string, taskId: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          stages: prev.roadmap.stages.map((stage) =>
            stage.id !== stageId
              ? stage
              : {
                  ...stage,
                  tasks: stage.tasks.map((task) =>
                    task.id !== taskId ? task : { ...task, completed: !task.completed }
                  ),
                }
          ),
        },
      };
    });
  };

  const completeEntireStage = (stageId: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          stages: prev.roadmap.stages.map((stage) =>
            stage.id !== stageId
              ? stage
              : {
                  ...stage,
                  tasks: stage.tasks.map((task) => ({ ...task, completed: true })),
                }
          ),
        },
      };
    });
  };

  const toggleDailyTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      dailyTasks: prev.dailyTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const refreshLearningPlanAI = async () => {
    setLoadingStates((prev) => ({ ...prev, learning: true }));
    setAiNotice(null);
    const stageTitle = state.roadmap?.stages[currentStageIndex]?.title || "Core Fundamentals";
    const res = await fetchLearningPlan(state.profile, state.selectedCareerTitle, stageTitle);
    if (res.ok && res.data) {
      setState((prev) => ({
        ...prev,
        dailyTasks: res.data!.dailyTasks.map((t) => ({ ...t, completed: false })),
        learningResources:
          res.data!.resources.length > 0 ? res.data!.resources : prev.learningResources,
      }));
    } else {
      setAiNotice(res.error || "Unable to refresh daily learning plan from AI right now.");
    }
    setLoadingStates((prev) => ({ ...prev, learning: false }));
  };

  const updateProjectStatus = (projectId: string, status: ProjectItem["status"]) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projectId ? { ...p, status } : p)),
    }));
  };

  const toggleProjectStep = (projectId: string, stepIndex: number) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const exists = p.completedStepIndices.includes(stepIndex);
        const nextIndices = exists
          ? p.completedStepIndices.filter((i) => i !== stepIndex)
          : [...p.completedStepIndices, stepIndex];
        const nextStatus =
          nextIndices.length === p.steps.length
            ? "completed"
            : nextIndices.length > 0 && p.status === "recommended"
            ? "in_progress"
            : p.status;
        return {
          ...p,
          completedStepIndices: nextIndices,
          status: nextStatus,
        };
      }),
    }));
  };

  const refreshProjectsAI = async () => {
    setLoadingStates((prev) => ({ ...prev, projects: true }));
    setAiNotice(null);
    const res = await fetchRecommendedProjects(state.profile, state.selectedCareerTitle);
    if (res.ok && res.data?.projects?.length) {
      setState((prev) => {
        const preserved = prev.projects.filter(
          (p) => p.status === "in_progress" || p.status === "completed" || p.status === "saved"
        );
        const generated: ProjectItem[] = res.data!.projects.map((p, idx) => ({
          ...p,
          id: p.id || `ai-proj-${Date.now()}-${idx}`,
          completedStepIndices: [],
          status: "recommended",
        }));
        return {
          ...prev,
          projects: [...preserved, ...generated],
        };
      });
    } else {
      setAiNotice(res.error || "Unable to fetch new AI project recommendations right now.");
    }
    setLoadingStates((prev) => ({ ...prev, projects: false }));
  };

  const setOpportunityStatus = (opportunityId: string, status: ApplicationStatus) => {
    setState((prev) => ({
      ...prev,
      opportunityStatuses: {
        ...prev.opportunityStatuses,
        [opportunityId]: status,
      },
    }));
  };

  const runSkillGapAI = async () => {
    setLoadingStates((prev) => ({ ...prev, skillGap: true }));
    setAiNotice(null);
    const res = await fetchSkillGap(state.profile, state.selectedCareerTitle);
    if (res.ok && res.data) {
      setState((prev) => ({ ...prev, skillGap: res.data! }));
    } else {
      setState((prev) => ({
        ...prev,
        skillGap: buildFallbackSkillGap(state.selectedCareerTitle, prev.profile),
      }));
      setAiNotice(res.error || "Live AI skill gap unavailable; showing deterministic gap matrix.");
    }
    setLoadingStates((prev) => ({ ...prev, skillGap: false }));
  };

  const sendAgentMessage = async (prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    const userMsg: AgentMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      agentMessages: [...prev.agentMessages, userMsg],
    }));
    setLoadingStates((prev) => ({ ...prev, agent: true }));

    const completedStages =
      state.roadmap?.stages
        .filter((s) => s.tasks.every((t) => t.completed))
        .map((s) => s.title) || [];
    const currentStage = state.roadmap?.stages[currentStageIndex]?.title || "Stage 1";
    const completedProjects = state.projects.filter((p) => p.status === "completed").map((p) => p.name);
    const activeProjects = state.projects.filter((p) => p.status === "in_progress").map((p) => p.name);

    const res = await askCareerAgent(state.profile, trimmed, {
      careerGoal: state.selectedCareerTitle,
      readinessPercent,
      completedStages,
      currentStage,
      completedProjects,
      activeProjects,
      completedDailyTasksCount: state.dailyTasks.filter((t) => t.completed).length,
      totalDailyTasksCount: state.dailyTasks.length,
    });

    if (res.ok && res.data) {
      const assistantMsg: AgentMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: res.data.reply,
        timestamp: new Date().toISOString(),
        missingSkills: res.data.missingSkills,
        actionPlan: res.data.actionPlan,
        recommendedProject: res.data.recommendedProject,
        readinessVerdict: res.data.readinessVerdict,
      };
      setState((prev) => ({
        ...prev,
        agentMessages: [...prev.agentMessages, assistantMsg],
      }));
    } else {
      const gap = buildFallbackSkillGap(state.selectedCareerTitle, state.profile);
      const fallbackMsg: AgentMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        isFallback: true,
        content: `Live Gemini AI is currently unavailable (${res.error || "API error"}). Based on your saved ${state.selectedCareerTitle} goal (${readinessPercent}% readiness) and current stage "${currentStage}", here is a structured offline plan:`,
        timestamp: new Date().toISOString(),
        missingSkills: gap.missingSkills.map((m) => m.skill),
        actionPlan: [
          {
            step: nextBestStep.title,
            timeframe: "Today · 45 min",
            priority: "High",
          },
          {
            step: `Practice ${gap.missingSkills[0]?.skill || "core problem solving"} with 3 hands-on exercises`,
            timeframe: "This Week",
            priority: "High",
          },
          {
            step: `Advance ${activeProjects[0] || state.projects[0]?.name || "your portfolio project"} and push to GitHub`,
            timeframe: "Weekend",
            priority: "Medium",
          },
        ],
        recommendedProject: activeProjects[0] || state.projects[1]?.name || "Personal Developer Portfolio",
        readinessVerdict:
          readinessPercent >= 65
            ? "Strong momentum — start applying to targeted internships while finalizing projects."
            : `Currently at ${readinessPercent}% readiness. Complete "${currentStage}" and 1–2 practical projects before internship applications.`,
      };
      setState((prev) => ({
        ...prev,
        agentMessages: [...prev.agentMessages, fallbackMsg],
      }));
    }

    setLoadingStates((prev) => ({ ...prev, agent: false }));
  };

  const openCareerDetail = (career: CareerRecommendation) => {
    setSelectedCareerDetail(career);
    setActiveScreen("career_detail");
  };

  const openMilestoneDetail = (stageId: string) => {
    setSelectedMilestoneId(stageId);
    setActiveScreen("milestone_detail");
  };

  const openProjectDetail = (projectId: string) => {
    setSelectedProjectId(projectId);
    setActiveScreen("project_detail");
  };

  const resetWorkspace = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(getInitialPersistedState());
    setActiveScreen("splash");
  };

  const allCareers = useMemo(() => {
    const map = new Map<string, CareerRecommendation>();
    for (const c of state.recommendations) map.set(c.id, c);
    for (const c of CURATED_CAREERS) {
      if (!map.has(c.id)) map.set(c.id, c);
    }
    return Array.from(map.values());
  }, [state.recommendations]);

  return (
    <CareerContext.Provider
      value={{
        ...state,
        activeScreen,
        setActiveScreen,
        exploreTab,
        setExploreTab,
        selectedCareerDetail,
        openCareerDetail,
        selectedMilestoneId,
        openMilestoneDetail,
        selectedProjectId,
        openProjectDetail,
        compareCareerIds,
        toggleCompareCareer,
        toggleTheme,
        updateProfile,
        updateAssessment,
        completeOnboardingAndAssess,
        enterDemoWorkspace,
        runCareerDiscoveryAI,
        selectPrimaryCareer,
        toggleSaveCareer,
        toggleRoadmapTask,
        completeEntireStage,
        regenerateRoadmap,
        toggleDailyTask,
        refreshLearningPlanAI,
        updateProjectStatus,
        toggleProjectStep,
        refreshProjectsAI,
        setOpportunityStatus,
        sendAgentMessage,
        runSkillGapAI,
        resetWorkspace,
        loadingStates,
        aiNotice,
        dismissAiNotice: () => setAiNotice(null),
        readinessPercent,
        currentStageIndex,
        nextBestStep,
        opportunities: CURATED_OPPORTUNITIES,
        allCareers,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
}

export function useCareer() {
  const ctx = useContext(CareerContext);
  if (!ctx) throw new Error("useCareer must be used inside CareerProvider");
  return ctx;
}
