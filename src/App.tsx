import { CareerProvider, useCareer } from "./context/CareerContext";
import { AppShell } from "./components/AppShell";
import { SplashView } from "./components/SplashView";
import { OnboardingAndAssessmentView } from "./components/OnboardingAndAssessmentView";
import { CareerDetailView, RecommendationsView } from "./components/RecommendationsView";
import { HomeDashboardView } from "./components/HomeDashboardView";
import { MilestoneDetailView, RoadmapView } from "./components/RoadmapView";
import { ExploreView, ProjectDetailView } from "./components/ExploreView";
import { OpportunitiesView } from "./components/OpportunitiesView";
import { AgentView } from "./components/AgentView";
import { ProfileSettingsView } from "./components/ProfileSettingsView";

function CareerOSRouter() {
  const {
    activeScreen,
    selectedCareerDetail,
    selectedMilestoneId,
    selectedProjectId,
    recommendations,
    roadmap,
    projects,
  } = useCareer();

  if (activeScreen === "splash") {
    return <SplashView />;
  }

  if (activeScreen === "onboarding") {
    return <OnboardingAndAssessmentView initialStep={1} />;
  }

  if (activeScreen === "assessment") {
    return <OnboardingAndAssessmentView initialStep={3} />;
  }

  return (
    <AppShell>
      {activeScreen === "recommendations" && <RecommendationsView />}
      {activeScreen === "career_detail" && (
        <CareerDetailView career={selectedCareerDetail || recommendations[0]} />
      )}
      {activeScreen === "home" && <HomeDashboardView />}
      {activeScreen === "roadmap" && <RoadmapView />}
      {activeScreen === "milestone_detail" && (
        <MilestoneDetailView
          stageId={selectedMilestoneId || roadmap?.stages[0]?.id || "stage-1"}
        />
      )}
      {activeScreen === "explore" && <ExploreView />}
      {activeScreen === "project_detail" && (
        <ProjectDetailView projectId={selectedProjectId || projects[0]?.id || "proj-1"} />
      )}
      {activeScreen === "opportunities" && <OpportunitiesView />}
      {activeScreen === "agent" && <AgentView />}
      {activeScreen === "profile" && <ProfileSettingsView />}
    </AppShell>
  );
}

export default function App() {
  return (
    <CareerProvider>
      <CareerOSRouter />
    </CareerProvider>
  );
}
