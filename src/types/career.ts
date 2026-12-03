export type EducationLevel =
  | "Class 10"
  | "Intermediate"
  | "Diploma"
  | "Undergraduate"
  | "Graduate";

export interface StudentProfile {
  name: string;
  educationLevel: EducationLevel;
  streamOrDegree: string;
  academicYear: string;
  favouriteSubjects: string[];
  interests: string[];
  existingSkills: string[];
  preferredDomains: string[];
  shortTermGoal: string;
  longTermAmbition: string;
}

export interface AssessmentAnswers {
  enjoysLogicalProblems: "Strongly Agree" | "Agree" | "Neutral" | "Disagree";
  techInterest: "High" | "Moderate" | "Exploring";
  designAndCreate: "Love building visuals & products" | "Prefer systems & logic" | "Both equally";
  collaborationStyle: "Collaborative teams" | "Independent deep work" | "Balanced mix";
  mathAndAnalytics: "Enjoy quantitative analysis" | "Prefer qualitative / creative" | "Comfortable with basics";
  learningPreference: "Hands-on practical projects" | "Structured theory first" | "Guided step-by-step";
}

export interface CareerRecommendation {
  id: string;
  title: string;
  domain: string;
  matchScore: number;
  shortDescription: string;
  whyItMatches: string;
  requiredQualifications: string[];
  importantSkills: string[];
  possibleJobRoles: string[];
  futureOpportunities: string;
  alternativePaths: string[];
  estimatedReadinessTime: string;
}

export interface RoadmapTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface RoadmapResource {
  title: string;
  platform: string;
  url: string;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  title: string;
  description: string;
  estimatedDuration: string;
  requiredSkills: string[];
  tasks: RoadmapTask[];
  resources: RoadmapResource[];
}

export interface CareerRoadmap {
  careerTitle: string;
  overview: string;
  stages: RoadmapStage[];
  generatedAt: string;
  isOfflineFallback?: boolean;
}

export interface DailyLearningTask {
  id: string;
  title: string;
  durationMinutes: number;
  skill: string;
  completed: boolean;
}

export interface LearningResource {
  id: string;
  title: string;
  platform: string;
  skillCovered: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedDuration: string;
  resourceType: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  technologies: string[];
  skillsGained: string[];
  estimatedTime: string;
  steps: string[];
  completedStepIndices: number[];
  status: "recommended" | "saved" | "in_progress" | "completed";
}

export type OpportunityCategory =
  | "Hackathons"
  | "Internships"
  | "Scholarships"
  | "Competitions"
  | "Workshops";

export type ApplicationStatus =
  | "None"
  | "Saved"
  | "Planning to Apply"
  | "Applied"
  | "Selected"
  | "Rejected";

export interface OpportunityItem {
  id: string;
  title: string;
  organisation: string;
  category: OpportunityCategory;
  eligibility: string;
  requiredSkills: string[];
  deadlineNote: string;
  mode: "Online" | "Hybrid" | "In-Person";
  officialUrl: string;
  summary: string;
  isSampleListing: boolean;
}

export interface AgentActionStep {
  step: string;
  timeframe: string;
  priority: string;
}

export interface AgentMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  missingSkills?: string[];
  actionPlan?: AgentActionStep[];
  recommendedProject?: string;
  readinessVerdict?: string;
  isFallback?: boolean;
}

export interface SkillGapReport {
  readinessSummary: string;
  matchedSkills: string[];
  missingSkills: Array<{
    skill: string;
    priority: string;
    estimatedTime: string;
    reason: string;
  }>;
}

export type AppScreen =
  | "splash"
  | "onboarding"
  | "assessment"
  | "recommendations"
  | "career_detail"
  | "home"
  | "roadmap"
  | "milestone_detail"
  | "explore"
  | "project_detail"
  | "opportunities"
  | "agent"
  | "profile";

export type ExploreTab = "learn" | "projects" | "careers";
