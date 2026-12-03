import { ArrowLeft, ArrowRight, Bookmark, Check, Columns2, Loader2, Sparkles } from "lucide-react";
import { useCareer } from "../context/CareerContext";
import { CareerRecommendation } from "../types/career";

export function RecommendationsView() {
  const {
    profile,
    assessmentSummary,
    recommendations,
    savedCareerIds,
    selectedCareerTitle,
    compareCareerIds,
    toggleCompareCareer,
    toggleSaveCareer,
    openCareerDetail,
    selectPrimaryCareer,
    runCareerDiscoveryAI,
    setActiveScreen,
    loadingStates,
  } = useCareer();

  const comparedCareers = recommendations.filter((c) => compareCareerIds.includes(c.id));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
            Top 3 Personalized Matches · {profile.educationLevel}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
            Recommended Careers for {profile.name || "You"}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            {assessmentSummary ||
              "Based on your interests, subjects, skills, and assessment preferences, here are your strongest career matches."}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => runCareerDiscoveryAI()}
            disabled={loadingStates.assessment}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            {loadingStates.assessment ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-violet-500" />
            )}
            <span>Re-run AI Match</span>
          </button>
          <button
            onClick={() => setActiveScreen("home")}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Go to Dashboard
          </button>
        </div>
      </div>

      {/* Mandatory transparency notice for AI-generated match scores */}
      <div className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-xs text-slate-600 dark:text-slate-400">
        Match percentages below are <strong className="text-slate-900 dark:text-slate-200">AI-generated indicative scores</strong> derived from your profile and preferences—not scientifically validated aptitude tests.
      </div>

      {/* Top 3 Career Cards */}
      <div className="grid lg:grid-cols-3 gap-5">
        {recommendations.map((career, index) => {
          const isSaved = savedCareerIds.includes(career.id);
          const isComparing = compareCareerIds.includes(career.id);
          const isPrimary = selectedCareerTitle === career.title;

          return (
            <article
              key={career.id}
              className={`p-6 rounded-2xl border flex flex-col justify-between gap-5 transition-colors bg-white dark:bg-[#0B1120] ${
                isPrimary
                  ? "border-violet-500"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Rank 0{index + 1} · {career.domain}
                    </p>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {career.title}
                    </h2>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-mono text-xl font-bold text-violet-600 dark:text-cyan-400 tabular-nums">
                      {career.matchScore}%
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      AI indicative fit
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {career.shortDescription}
                </p>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">
                    Why this matches you
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {career.whyItMatches}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">
                    Key Skills · {career.estimatedReadinessTime}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {career.importantSkills.slice(0, 5).join(" · ")}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  onClick={() => selectPrimaryCareer(career.title, true)}
                  disabled={loadingStates.roadmap}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loadingStates.roadmap && selectedCareerTitle === career.title ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Building Roadmap...</span>
                    </>
                  ) : (
                    <>
                      <span>Build My Career Roadmap</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => openCareerDetail(career)}
                    className="py-2 px-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
                  >
                    Explore
                  </button>
                  <button
                    onClick={() => toggleCompareCareer(career.id)}
                    className={`py-2 px-2 rounded-xl border text-xs font-medium transition-colors inline-flex items-center justify-center gap-1 ${
                      isComparing
                        ? "border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                        : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
                    }`}
                  >
                    <Columns2 className="w-3 h-3" />
                    <span>{isComparing ? "Added" : "Compare"}</span>
                  </button>
                  <button
                    onClick={() => toggleSaveCareer(career.id)}
                    className={`py-2 px-2 rounded-xl border text-xs font-medium transition-colors inline-flex items-center justify-center gap-1 ${
                      isSaved
                        ? "border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                        : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
                    }`}
                  >
                    <Bookmark className="w-3 h-3" />
                    <span>{isSaved ? "Saved" : "Save"}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Side-by-side Career Comparison Table */}
      {comparedCareers.length === 2 && (
        <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Career Comparison
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Comparing 2 selected recommendations
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-3 pr-4 font-medium">Dimension</th>
                  <th className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                    {comparedCareers[0].title}
                  </th>
                  <th className="py-3 pl-4 font-semibold text-slate-900 dark:text-white">
                    {comparedCareers[1].title}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-xs">
                <tr>
                  <td className="py-3 pr-4 font-medium text-slate-500 dark:text-slate-400">
                    Indicative Match
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums font-semibold text-violet-600 dark:text-cyan-400">
                    {comparedCareers[0].matchScore}%
                  </td>
                  <td className="py-3 pl-4 font-mono tabular-nums font-semibold text-violet-600 dark:text-cyan-400">
                    {comparedCareers[1].matchScore}%
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-slate-500 dark:text-slate-400">
                    Readiness Window
                  </td>
                  <td className="py-3 px-4">{comparedCareers[0].estimatedReadinessTime}</td>
                  <td className="py-3 pl-4">{comparedCareers[1].estimatedReadinessTime}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-slate-500 dark:text-slate-400">
                    Core Skills
                  </td>
                  <td className="py-3 px-4">{comparedCareers[0].importantSkills.join(", ")}</td>
                  <td className="py-3 pl-4">{comparedCareers[1].importantSkills.join(", ")}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-slate-500 dark:text-slate-400">
                    Job Roles
                  </td>
                  <td className="py-3 px-4">{comparedCareers[0].possibleJobRoles.join(", ")}</td>
                  <td className="py-3 pl-4">{comparedCareers[1].possibleJobRoles.join(", ")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

export function CareerDetailView({ career }: { career: CareerRecommendation }) {
  const {
    selectPrimaryCareer,
    savedCareerIds,
    toggleSaveCareer,
    setActiveScreen,
    loadingStates,
  } = useCareer();
  const isSaved = savedCareerIds.includes(career.id);

  return (
    <div className="space-y-6">
      <button
        onClick={() => setActiveScreen("recommendations")}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Career Matches</span>
      </button>

      <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {career.domain} · {career.estimatedReadinessTime} ·{" "}
              <span className="font-mono tabular-nums text-violet-600 dark:text-cyan-400">
                {career.matchScore}% indicative AI match
              </span>
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {career.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {career.shortDescription}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => toggleSaveCareer(career.id)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              {isSaved ? <Check className="w-3.5 h-3.5 text-violet-500" /> : <Bookmark className="w-3.5 h-3.5" />}
              <span>{isSaved ? "Saved" : "Save Career"}</span>
            </button>
            <button
              onClick={() => selectPrimaryCareer(career.title, true)}
              disabled={loadingStates.roadmap}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center gap-1.5"
            >
              {loadingStates.roadmap ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              <span>Build My Career Roadmap</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Why This Fits Your Profile
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {career.whyItMatches}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Future Growth & Opportunities
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {career.futureOpportunities}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Required Qualifications
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {career.requiredQualifications.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Core Skills & Job Roles
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Skills:</strong>{" "}
              {career.importantSkills.join(" · ")}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Roles:</strong>{" "}
              {career.possibleJobRoles.join(" · ")}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Alternative Paths:</strong>{" "}
              {career.alternativePaths.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
