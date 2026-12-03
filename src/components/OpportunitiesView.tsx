import { useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { useCareer } from "../context/CareerContext";
import { ApplicationStatus, OpportunityCategory } from "../types/career";

const CATEGORIES: Array<"All" | OpportunityCategory> = [
  "All",
  "Hackathons",
  "Internships",
  "Scholarships",
  "Competitions",
  "Workshops",
];

const STATUS_OPTIONS: ApplicationStatus[] = [
  "None",
  "Saved",
  "Planning to Apply",
  "Applied",
  "Selected",
  "Rejected",
];

export function OpportunitiesView() {
  const { opportunities, opportunityStatuses, setOpportunityStatus } = useCareer();
  const [category, setCategory] = useState<"All" | OpportunityCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = opportunities.filter((opp) => {
    const matchesCategory = category === "All" || opp.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      opp.title.toLowerCase().includes(q) ||
      opp.organisation.toLowerCase().includes(q) ||
      opp.requiredSkills.some((s) => s.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Opportunity Discovery
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Track hackathons, open-source internships, competitions, and student programs.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search opportunities or skills..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              category === cat
                ? "bg-white dark:bg-[#0B1120] text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Transparent Sample Data Notice */}
      <div className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-xs text-slate-600 dark:text-slate-400">
        Directory entries are curated sample student programs linking to official portals. Always confirm live cohort dates and deadlines on each organization's official website.
      </div>

      {/* Opportunity Cards */}
      {filtered.length === 0 ? (
        <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            No matching opportunities
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Try clearing your search or selecting "All" categories.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((opp) => {
            const status = opportunityStatuses[opp.id] || "None";
            return (
              <article
                key={opp.id}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {opp.organisation} · {opp.category} · {opp.mode}
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {opp.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {opp.summary}
                  </p>
                  <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1 pt-1">
                    <p>
                      <strong className="text-slate-700 dark:text-slate-200">Eligibility:</strong>{" "}
                      {opp.eligibility}
                    </p>
                    <p>
                      <strong className="text-slate-700 dark:text-slate-200">Skills:</strong>{" "}
                      {opp.requiredSkills.join(" · ")}
                    </p>
                    <p>
                      <strong className="text-slate-700 dark:text-slate-200">Cycle:</strong>{" "}
                      {opp.deadlineNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <select
                    aria-label={`Application status for ${opp.title}`}
                    value={status}
                    onChange={(e) =>
                      setOpportunityStatus(opp.id, e.target.value as ApplicationStatus)
                    }
                    className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-xs font-medium text-slate-900 dark:text-white"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt === "None" ? "Track Status" : opt}
                      </option>
                    ))}
                  </select>

                  <a
                    href={opp.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
