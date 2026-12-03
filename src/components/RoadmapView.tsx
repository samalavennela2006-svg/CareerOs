import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useCareer } from "../context/CareerContext";
import { CURATED_CAREERS } from "../data/curatedData";

export function RoadmapView() {
  const {
    roadmap,
    selectedCareerTitle,
    currentStageIndex,
    selectPrimaryCareer,
    regenerateRoadmap,
    toggleRoadmapTask,
    openMilestoneDetail,
    loadingStates,
  } = useCareer();

  const [adaptNote, setAdaptNote] = useState("");

  if (!roadmap) {
    return (
      <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-center space-y-4">
        <h1 className="font-display text-xl font-bold">No Career Roadmap Selected</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Pick a target career to generate a personalized step-by-step roadmap.
        </p>
        <button
          onClick={() => selectPrimaryCareer("Full Stack Developer", false)}
          className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white"
        >
          Generate Full Stack Roadmap
        </button>
      </div>
    );
  }

  const totalTasks = roadmap.stages.reduce((acc, s) => acc + s.tasks.length, 0);
  const doneTasks = roadmap.stages.reduce(
    (acc, s) => acc + s.tasks.filter((t) => t.completed).length,
    0
  );
  const overallProgress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Roadmap Header */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <img
            src="/src/assets/images/careeros_roadmap_emblem_1796302437009.jpg"
            alt="Career Roadmap Emblem"
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#070B19]"
          />
          <div className="space-y-1.5">
            <p className="text-xs text-violet-600 dark:text-cyan-400 font-medium">
              Personal Career Roadmap · {roadmap.stages.length} Stages
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {roadmap.careerTitle}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {roadmap.overview}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-3 shrink-0">
          <div className="text-left md:text-right">
            <p className="text-xs text-slate-500 dark:text-slate-400">Overall Completion</p>
            <p className="font-mono text-2xl font-bold text-violet-600 dark:text-cyan-400 tabular-nums">
              {overallProgress}%
            </p>
          </div>

          <select
            aria-label="Switch target career"
            value={selectedCareerTitle}
            onChange={(e) => selectPrimaryCareer(e.target.value, false)}
            disabled={loadingStates.roadmap}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-xs font-medium text-slate-900 dark:text-white"
          >
            {CURATED_CAREERS.map((c) => (
              <option key={c.id} value={c.title}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* AI Roadmap Adaptation Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          regenerateRoadmap(adaptNote);
          setAdaptNote("");
        }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={adaptNote}
          onChange={(e) => setAdaptNote(e.target.value)}
          placeholder="Ask AI to adapt your roadmap (e.g., 'I already know React, focus on backend and cloud')"
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <button
          type="submit"
          disabled={loadingStates.roadmap}
          className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-60"
        >
          {loadingStates.roadmap ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Updating...</span>
            </>
          ) : (
            <>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Adapt with AI</span>
            </>
          )}
        </button>
      </form>

      {/* Visual Stage Progression */}
      <div className="space-y-4">
        {roadmap.stages.map((stage, idx) => {
          const completedCount = stage.tasks.filter((t) => t.completed).length;
          const stagePct =
            stage.tasks.length > 0 ? Math.round((completedCount / stage.tasks.length) * 100) : 0;
          const isCompleted = stage.tasks.length > 0 && completedCount === stage.tasks.length;
          const isCurrent = !isCompleted && idx === currentStageIndex;
          const statusLabel = isCompleted ? "Completed" : isCurrent ? "In Progress" : "Upcoming";

          return (
            <article
              key={stage.id}
              className={`p-6 rounded-2xl border transition-colors bg-white dark:bg-[#0B1120] ${
                isCurrent
                  ? "border-violet-500"
                  : isCompleted
                  ? "border-emerald-500/40"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums font-semibold text-violet-600 dark:text-cyan-400">
                      Stage 0{stage.stageNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        isCompleted
                          ? "text-emerald-600 dark:text-emerald-400 font-medium"
                          : isCurrent
                          ? "text-violet-600 dark:text-cyan-400 font-medium"
                          : ""
                      }
                    >
                      {statusLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{stage.estimatedDuration}</span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {stage.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {stage.description}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Skills: {stage.requiredSkills.join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <p className="font-mono text-base font-bold tabular-nums text-slate-900 dark:text-white">
                      {stagePct}%
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {completedCount}/{stage.tasks.length} tasks
                    </p>
                  </div>
                  <button
                    onClick={() => openMilestoneDetail(stage.id)}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Milestone Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Inline quick task checklist */}
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 grid sm:grid-cols-2 gap-2.5">
                {stage.tasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => toggleRoadmapTask(stage.id, task.id)}
                    className="flex items-start gap-2.5 text-left p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span
                      className={`text-xs leading-relaxed ${
                        task.completed
                          ? "line-through text-slate-400 dark:text-slate-500"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {task.title}
                    </span>
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function MilestoneDetailView({ stageId }: { stageId: string }) {
  const {
    roadmap,
    toggleRoadmapTask,
    completeEntireStage,
    setActiveScreen,
    openMilestoneDetail,
  } = useCareer();

  const stage = roadmap?.stages.find((s) => s.id === stageId) || roadmap?.stages[0];
  if (!roadmap || !stage) {
    return (
      <button onClick={() => setActiveScreen("roadmap")} className="text-sm underline">
        Back to Roadmap
      </button>
    );
  }

  const stageIdx = roadmap.stages.findIndex((s) => s.id === stage.id);
  const nextStage = roadmap.stages[stageIdx + 1];
  const completedCount = stage.tasks.filter((t) => t.completed).length;
  const pct = stage.tasks.length > 0 ? Math.round((completedCount / stage.tasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <button
        onClick={() => setActiveScreen("roadmap")}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Career Roadmap</span>
      </button>

      <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
              {roadmap.careerTitle} · Stage 0{stage.stageNumber} · {stage.estimatedDuration}
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {stage.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {stage.description}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xl font-bold text-violet-600 dark:text-cyan-400 tabular-nums">
              {pct}%
            </span>
            <button
              onClick={() => completeEntireStage(stage.id)}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 whitespace-nowrap"
            >
              Mark Milestone Complete
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Required Skills
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {stage.requiredSkills.join(" · ")}
          </p>
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Action Checklist
          </h2>
          <div className="space-y-2">
            {stage.tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleRoadmapTask(stage.id, task.id)}
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400 shrink-0" />
                )}
                <span
                  className={`text-sm ${
                    task.completed
                      ? "line-through text-slate-400 dark:text-slate-500"
                      : "text-slate-900 dark:text-slate-100"
                  }`}
                >
                  {task.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Verified Learning Resources
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {stage.resources.map((res) => (
              <a
                key={res.url + res.title}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-violet-500 transition-colors flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {res.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{res.platform}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {nextStage && (
          <div className="flex justify-end pt-2">
            <button
              onClick={() => openMilestoneDetail(nextStage.id)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span>Next: Stage 0{nextStage.stageNumber} ({nextStage.title})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
