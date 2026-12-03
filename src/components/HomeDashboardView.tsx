import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Circle,
  Compass,
  FolderGit2,
  Map,
  Trophy,
} from "lucide-react";
import { useCareer } from "../context/CareerContext";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function HomeDashboardView() {
  const {
    profile,
    selectedCareerTitle,
    readinessPercent,
    roadmap,
    currentStageIndex,
    nextBestStep,
    dailyTasks,
    toggleDailyTask,
    projects,
    opportunities,
    opportunityStatuses,
    weeklyStreakDays,
    setActiveScreen,
    setExploreTab,
    openMilestoneDetail,
    openProjectDetail,
  } = useCareer();

  const currentStage = roadmap?.stages[currentStageIndex];
  const completedDailyCount = dailyTasks.filter((t) => t.completed).length;
  const activeProjects = projects
    .filter((p) => p.status === "in_progress" || p.status === "saved")
    .slice(0, 2);
  const featuredProjects = activeProjects.length > 0 ? activeProjects : projects.slice(0, 2);
  const trackedOppsCount = Object.values(opportunityStatuses).filter((s) => s !== "None").length;

  const handleNextBestAction = () => {
    if (nextBestStep.targetScreen === "milestone_detail" && nextBestStep.stageId) {
      openMilestoneDetail(nextBestStep.stageId);
      return;
    }
    if (nextBestStep.targetScreen === "explore") {
      setExploreTab("learn");
    }
    setActiveScreen(nextBestStep.targetScreen);
  };

  return (
    <div className="space-y-8">
      {/* Personalized Greeting & Readiness Summary */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
            {profile.educationLevel} · {profile.streamOrDegree}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
            {getGreeting()}, {profile.name || "Explorer"}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Primary Career Goal:{" "}
            <strong className="text-slate-900 dark:text-slate-100">{selectedCareerTitle}</strong>
          </p>
        </div>

        {/* 3 Clean Tabular Metrics */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shrink-0">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Readiness</p>
            <p className="font-mono text-xl font-bold text-violet-600 dark:text-cyan-400 tabular-nums mt-0.5">
              {readinessPercent}%
            </p>
          </div>
          <div className="border-l border-slate-200 dark:border-slate-800 pl-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Active Stage</p>
            <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
              {currentStage ? `0${currentStage.stageNumber}/${roadmap?.stages.length || 6}` : "01/06"}
            </p>
          </div>
          <div className="border-l border-slate-200 dark:border-slate-800 pl-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Weekly Streak</p>
            <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
              {weeklyStreakDays}d
            </p>
          </div>
        </div>
      </section>

      {/* Dominant Focal Card: Your Next Best Step */}
      <section className="p-6 sm:p-7 rounded-2xl border border-violet-500/40 bg-gradient-to-br from-violet-600/10 via-white to-cyan-500/10 dark:from-violet-600/15 dark:via-[#0B1120] dark:to-cyan-500/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-violet-600 dark:text-cyan-400">
            Your Next Best Step
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
            {nextBestStep.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {nextBestStep.description}
          </p>
        </div>

        <button
          onClick={handleNextBestAction}
          className="px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start md:self-center"
        >
          <span>{nextBestStep.ctaLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* 2-Column Workspace Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left Column: Today's Learning Plan & Roadmap Snapshot */}
        <div className="lg:col-span-7 space-y-6">
          {/* Today's Learning Tasks */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Today's Learning Plan
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                  {completedDailyCount} of {dailyTasks.length} completed today
                </p>
              </div>
              <button
                onClick={() => {
                  setExploreTab("learn");
                  setActiveScreen("explore");
                }}
                className="text-xs font-semibold text-violet-600 dark:text-cyan-400 hover:underline whitespace-nowrap"
              >
                Open Learn Hub
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {dailyTasks.map((task) => (
                <button
                  key={task.id}
                  onClick={() => toggleDailyTask(task.id)}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 group-hover:text-violet-500 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          task.completed
                            ? "line-through text-slate-400 dark:text-slate-500"
                            : "text-slate-900 dark:text-slate-100"
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {task.skill} · {task.durationMinutes} min
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Current Roadmap Stage Snapshot */}
          {currentStage && (
            <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Map className="w-5 h-5 text-violet-500 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Current Roadmap Milestone · Stage 0{currentStage.stageNumber}
                    </p>
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {currentStage.title}
                    </h2>
                  </div>
                </div>
                <button
                  onClick={() => setActiveScreen("roadmap")}
                  className="text-xs font-semibold text-violet-600 dark:text-cyan-400 hover:underline whitespace-nowrap"
                >
                  Full Roadmap
                </button>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentStage.description}
              </p>

              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <span>
                  Skills: {currentStage.requiredSkills.slice(0, 3).join(" · ")}
                </span>
                <button
                  onClick={() => openMilestoneDetail(currentStage.id)}
                  className="font-semibold text-slate-900 dark:text-white hover:underline whitespace-nowrap"
                >
                  View Tasks
                </button>
              </div>
            </section>
          )}
        </div>

        {/* Right Column: AI Career Agent Shortcut, Projects & Opportunities */}
        <div className="lg:col-span-5 space-y-6">
          {/* AI Career Agent Shortcut */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-4">
            <div className="flex items-center gap-4">
              <img
                src="/src/assets/images/careeros_agent_crest_1796302436978.jpg"
                alt="CareerOS AI Agent"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover shrink-0 bg-[#070B19]"
              />
              <div className="min-w-0">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Personal AI Career Agent
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Contextual guidance using your saved progress
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Ask what to learn today, analyze missing skills for {selectedCareerTitle}, or generate
              a weekly internship prep plan.
            </p>

            <button
              onClick={() => setActiveScreen("agent")}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Bot className="w-4 h-4 text-violet-500" />
              <span>Ask CareerOS AI Agent</span>
            </button>
          </section>

          {/* Active & Recommended Projects */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-cyan-500" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Projects in Focus
                </h2>
              </div>
              <button
                onClick={() => {
                  setExploreTab("projects");
                  setActiveScreen("explore");
                }}
                className="text-xs font-semibold text-violet-600 dark:text-cyan-400 hover:underline whitespace-nowrap"
              >
                All Projects
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {featuredProjects.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => openProjectDetail(proj.id)}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left hover:opacity-90"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {proj.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {proj.difficulty} · {proj.technologies.slice(0, 3).join(", ")}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-violet-600 dark:text-cyan-400 tabular-nums shrink-0">
                    {proj.completedStepIndices.length}/{proj.steps.length}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Opportunities Snapshot */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-violet-500" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Opportunities
                </h2>
              </div>
              <button
                onClick={() => setActiveScreen("opportunities")}
                className="text-xs font-semibold text-violet-600 dark:text-cyan-400 hover:underline whitespace-nowrap"
              >
                Explore ({opportunities.length})
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              You are currently tracking{" "}
              <strong className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {trackedOppsCount}
              </strong>{" "}
              hackathons, internships, or student programs.
            </p>
            <button
              onClick={() => {
                setExploreTab("careers");
                setActiveScreen("explore");
              }}
              className="text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-violet-500 inline-flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Compare career domains</span>
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
