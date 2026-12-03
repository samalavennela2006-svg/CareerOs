import { useState } from "react";
import { Loader2, Send, Sparkles } from "lucide-react";
import { useCareer } from "../context/CareerContext";

const QUICK_ACTIONS = [
  { label: "Plan My Day", prompt: "What should I learn and complete today based on my current roadmap stage?" },
  { label: "Analyse My Skills", prompt: "Which skills am I missing right now for my target career?" },
  { label: "Recommend a Project", prompt: "Suggest one practical project I can build next based on my current skills." },
  { label: "Check My Career Progress", prompt: "Evaluate my current career readiness and what to focus on this week." },
  { label: "Prepare Me for Internships", prompt: "Am I ready for an internship yet? Give me a concrete weekly preparation plan." },
];

export function AgentView() {
  const {
    profile,
    selectedCareerTitle,
    readinessPercent,
    roadmap,
    currentStageIndex,
    agentMessages,
    sendAgentMessage,
    skillGap,
    runSkillGapAI,
    loadingStates,
  } = useCareer();

  const [input, setInput] = useState("");
  const currentStage = roadmap?.stages[currentStageIndex];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loadingStates.agent) return;
    const text = input;
    setInput("");
    await sendAgentMessage(text);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      {/* Left Context Panel: Live Student State & Skill Gap */}
      <aside className="lg:col-span-4 space-y-5">
        <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/src/assets/images/careeros_agent_crest_1796302436978.jpg"
              alt="CareerOS Personal AI Career Agent"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover shrink-0 bg-[#070B19]"
            />
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                AI Career Agent
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Grounded in your live workspace
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500 dark:text-slate-400">Student</span>
              <span className="font-medium text-slate-900 dark:text-white text-right">
                {profile.name || "Guest"} · {profile.educationLevel}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500 dark:text-slate-400">Career Goal</span>
              <span className="font-medium text-slate-900 dark:text-white text-right">
                {selectedCareerTitle}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500 dark:text-slate-400">Readiness</span>
              <span className="font-mono font-semibold text-violet-600 dark:text-cyan-400 tabular-nums">
                {readinessPercent}%
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500 dark:text-slate-400">Active Stage</span>
              <span className="font-medium text-slate-900 dark:text-white text-right truncate max-w-[170px]">
                {currentStage ? currentStage.title : "Stage 1"}
              </span>
            </div>
          </div>

          <button
            onClick={runSkillGapAI}
            disabled={loadingStates.skillGap}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors inline-flex items-center justify-center gap-2"
          >
            {loadingStates.skillGap ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-violet-500" />
            )}
            <span>Run Skill Gap Analysis</span>
          </button>
        </section>

        {skillGap && (
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-3">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Skill Gap Snapshot
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {skillGap.readinessSummary}
            </p>
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">
                Top Missing Skills
              </p>
              {skillGap.missingSkills.slice(0, 4).map((m) => (
                <div key={m.skill} className="text-xs space-y-0.5">
                  <div className="flex justify-between font-medium text-slate-900 dark:text-slate-100">
                    <span>{m.skill}</span>
                    <span className="text-violet-600 dark:text-cyan-400">{m.estimatedTime}</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">{m.reason}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Right Main Conversational Agent Workspace */}
      <section className="lg:col-span-8 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] min-h-[540px]">
        {/* Quick Actions Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
          {QUICK_ACTIONS.map((qa) => (
            <button
              key={qa.label}
              type="button"
              disabled={loadingStates.agent}
              onClick={() => sendAgentMessage(qa.prompt)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-violet-500 hover:text-violet-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap disabled:opacity-50"
            >
              {qa.label}
            </button>
          ))}
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-5 space-y-5 overflow-y-auto max-h-[540px]">
          {agentMessages.length === 0 ? (
            <div className="py-12 text-center max-w-md mx-auto space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Ask CareerOS anything about your path
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Select a quick action above or ask a specific question. Your agent inspects your{" "}
                <strong className="text-slate-900 dark:text-slate-200">{selectedCareerTitle}</strong>{" "}
                roadmap, completed tasks, and projects before answering.
              </p>
            </div>
          ) : (
            agentMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-2xl rounded-2xl p-4 space-y-3 ${
                    msg.role === "user"
                      ? "bg-violet-600 text-white"
                      : "border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B19] text-slate-900 dark:text-slate-100"
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>

                  {msg.actionPlan && msg.actionPlan.length > 0 && (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                      <p className="text-xs font-semibold text-violet-600 dark:text-cyan-400">
                        Action Plan
                      </p>
                      <ul className="space-y-2">
                        {msg.actionPlan.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-xs flex items-start justify-between gap-3 text-slate-700 dark:text-slate-300"
                          >
                            <span>
                              <strong className="font-mono tabular-nums mr-1.5">
                                0{idx + 1}.
                              </strong>
                              {item.step}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                              {item.timeframe}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {msg.missingSkills && msg.missingSkills.length > 0 && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 pt-1">
                      <strong className="text-slate-900 dark:text-slate-200">
                        Priority Skills to Build:
                      </strong>{" "}
                      {msg.missingSkills.join(" · ")}
                    </p>
                  )}

                  {msg.recommendedProject && (
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      <strong className="text-slate-900 dark:text-slate-200">
                        Suggested Project:
                      </strong>{" "}
                      {msg.recommendedProject}
                    </p>
                  )}

                  {msg.readinessVerdict && (
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      <strong className="text-slate-900 dark:text-slate-200">
                        Readiness Verdict:
                      </strong>{" "}
                      {msg.readinessVerdict}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}

          {loadingStates.agent && (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-violet-500" />
              <span>Analyzing your progress and building your action plan...</span>
            </div>
          )}
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask e.g. 'What should I focus on this week to prepare for internships?'"
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <button
            type="submit"
            disabled={loadingStates.agent || !input.trim()}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>
      </section>
    </div>
  );
}
