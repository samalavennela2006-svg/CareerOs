import { useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Circle,
  ExternalLink,
  Loader2,
  Play,
  Sparkles,
} from "lucide-react";
import { useCareer } from "../context/CareerContext";
import { ProjectItem } from "../types/career";

export function ExploreView() {
  const {
    exploreTab,
    setExploreTab,
    dailyTasks,
    toggleDailyTask,
    learningResources,
    refreshLearningPlanAI,
    projects,
    openProjectDetail,
    updateProjectStatus,
    refreshProjectsAI,
    allCareers,
    openCareerDetail,
    selectPrimaryCareer,
    selectedCareerTitle,
    loadingStates,
  } = useCareer();

  const [difficultyFilter, setDifficultyFilter] = useState<"All" | "Beginner" | "Intermediate" | "Advanced">("All");
  const [projectFilter, setProjectFilter] = useState<"all" | ProjectItem["status"]>("all");

  const filteredResources =
    difficultyFilter === "All"
      ? learningResources
      : learningResources.filter((r) => r.difficulty === difficultyFilter);

  const filteredProjects =
    projectFilter === "all" ? projects : projects.filter((p) => p.status === projectFilter);

  const totalDailyMinutes = dailyTasks.reduce((acc, t) => acc + t.durationMinutes, 0);
  const completedDailyMinutes = dailyTasks
    .filter((t) => t.completed)
    .reduce((acc, t) => acc + t.durationMinutes, 0);

  return (
    <div className="space-y-6">
      {/* Header & Segmented View Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Learn, Build & Explore
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Tailored to your <strong className="text-slate-900 dark:text-slate-100">{selectedCareerTitle}</strong> track
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 self-start">
          {(
            [
              { id: "learn", label: "Learn & Daily Plan" },
              { id: "projects", label: "Project Builder" },
              { id: "careers", label: "Career Domains" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setExploreTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                exploreTab === tab.id
                  ? "bg-white dark:bg-[#0B1120] text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Learn & Daily Learning Plan */}
      {exploreTab === "learn" && (
        <div className="space-y-6">
          {/* Daily Learning Plan */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Daily Learning Plan
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                  {completedDailyMinutes} / {totalDailyMinutes} minutes completed today
                </p>
              </div>
              <button
                onClick={refreshLearningPlanAI}
                disabled={loadingStates.learning}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 inline-flex items-center gap-1.5 whitespace-nowrap self-start"
              >
                {loadingStates.learning ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>Refresh AI Daily Plan</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {dailyTasks.map((task, idx) => (
                <button
                  key={task.id}
                  onClick={() => toggleDailyTask(task.id)}
                  className={`p-4 rounded-xl border text-left transition-colors flex flex-col justify-between gap-3 ${
                    task.completed
                      ? "border-emerald-500/40 bg-emerald-500/5"
                      : "border-slate-200 dark:border-slate-800 hover:border-violet-500/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Task 0{idx + 1}
                    </span>
                    {task.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </div>
                  <p
                    className={`text-sm font-medium ${
                      task.completed
                        ? "line-through text-slate-400 dark:text-slate-500"
                        : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {task.skill} · {task.durationMinutes} min
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* Curated & AI Learning Resources */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Verified Learning Resources
              </h2>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 self-start">
                {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setDifficultyFilter(lvl)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      difficultyFilter === lvl
                        ? "bg-white dark:bg-[#0B1120] text-slate-900 dark:text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {filteredResources.map((res) => (
                <a
                  key={res.id}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] hover:border-violet-500 transition-colors flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {res.platform} · {res.difficulty} · {res.resourceType}
                    </p>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {res.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Skill: {res.skillCovered} · Est. {res.estimatedDuration}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                </a>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: AI Project Builder */}
      {exploreTab === "projects" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 self-start overflow-x-auto">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "in_progress", label: "In Progress" },
                  { id: "saved", label: "Saved" },
                  { id: "completed", label: "Completed" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  onClick={() => setProjectFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    projectFilter === f.id
                      ? "bg-white dark:bg-[#0B1120] text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              onClick={refreshProjectsAI}
              disabled={loadingStates.projects}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 inline-flex items-center gap-1.5 whitespace-nowrap self-start"
            >
              {loadingStates.projects ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              <span>Recommend New Projects</span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {filteredProjects.map((proj) => {
              const pct =
                proj.steps.length > 0
                  ? Math.round((proj.completedStepIndices.length / proj.steps.length) * 100)
                  : 0;
              return (
                <article
                  key={proj.id}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {proj.difficulty} · {proj.estimatedTime} ·{" "}
                          <span className="capitalize text-violet-600 dark:text-cyan-400 font-medium">
                            {proj.status.replace("_", " ")}
                          </span>
                        </p>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {proj.name}
                        </h3>
                      </div>
                      <span className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                        {pct}%
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {proj.description}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Stack: {proj.technologies.join(" · ")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 pt-2">
                    <button
                      onClick={() => openProjectDetail(proj.id)}
                      className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 transition-opacity"
                    >
                      Open Step-by-Step Plan
                    </button>
                    {proj.status === "recommended" && (
                      <button
                        onClick={() => updateProjectStatus(proj.id, "saved")}
                        aria-label="Save project"
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    )}
                    {proj.status !== "in_progress" && proj.status !== "completed" && (
                      <button
                        onClick={() => updateProjectStatus(proj.id, "in_progress")}
                        aria-label="Start project"
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-violet-600 dark:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <Play className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: All 11 Career Domains */}
      {exploreTab === "careers" && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allCareers.map((career) => (
            <article
              key={career.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {career.domain} · {career.estimatedReadinessTime}
                </p>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {career.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {career.shortDescription}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openCareerDetail(career)}
                  className="flex-1 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Details
                </button>
                <button
                  onClick={() => selectPrimaryCareer(career.title, true)}
                  className="flex-1 py-2 px-3 rounded-xl bg-violet-600 text-white text-xs font-semibold hover:bg-violet-500"
                >
                  Set Goal
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectDetailView({ projectId }: { projectId: string }) {
  const { projects, toggleProjectStep, updateProjectStatus, setActiveScreen, setExploreTab } =
    useCareer();
  const project = projects.find((p) => p.id === projectId) || projects[0];

  if (!project) return null;

  const pct =
    project.steps.length > 0
      ? Math.round((project.completedStepIndices.length / project.steps.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <button
        onClick={() => {
          setExploreTab("projects");
          setActiveScreen("explore");
        }}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Project Builder</span>
      </button>

      <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs text-violet-600 dark:text-cyan-400 font-medium">
              {project.difficulty} · {project.estimatedTime} ·{" "}
              <span className="capitalize">{project.status.replace("_", " ")}</span>
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {project.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {project.description}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xl font-bold text-violet-600 dark:text-cyan-400 tabular-nums">
              {pct}%
            </span>
            <select
              aria-label="Project status"
              value={project.status}
              onChange={(e) =>
                updateProjectStatus(project.id, e.target.value as ProjectItem["status"])
              }
              className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-xs font-semibold"
            >
              <option value="recommended">Recommended</option>
              <option value="saved">Saved</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white mb-1">
              Technologies Required
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              {project.technologies.join(" · ")}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white mb-1">
              Skills Gained
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              {project.skillsGained.join(" · ")}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Step-by-Step Development Plan
          </h2>
          <div className="space-y-2">
            {project.steps.map((stepText, idx) => {
              const done = project.completedStepIndices.includes(idx);
              return (
                <button
                  key={stepText}
                  onClick={() => toggleProjectStep(project.id, idx)}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                  <span
                    className={`text-sm ${
                      done
                        ? "line-through text-slate-400 dark:text-slate-500"
                        : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {idx + 1}. {stepText}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
