import { useState } from "react";
import { Moon, Plus, RotateCcw, Sparkles, Sun } from "lucide-react";
import { useCareer } from "../context/CareerContext";
import { EducationLevel } from "../types/career";

const LEVELS: EducationLevel[] = [
  "Class 10",
  "Intermediate",
  "Diploma",
  "Undergraduate",
  "Graduate",
];

export function ProfileSettingsView() {
  const {
    profile,
    updateProfile,
    theme,
    toggleTheme,
    setActiveScreen,
    resetWorkspace,
    selectedCareerTitle,
  } = useCareer();

  const [newSkill, setNewSkill] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (!profile.existingSkills.includes(trimmed)) {
      updateProfile({ existingSkills: [...profile.existingSkills, trimmed] });
    }
    setNewSkill("");
  };

  const removeSkill = (skill: string) => {
    updateProfile({
      existingSkills: profile.existingSkills.filter((s) => s !== skill),
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Student Profile & Preferences
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Active Goal: {selectedCareerTitle} · Guest Workspace (auto-saved locally)
          </p>
        </div>

        <button
          onClick={() => setActiveScreen("assessment")}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Retake Assessment</span>
        </button>
      </div>

      {/* Editable Profile Form */}
      <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Education Level
            </label>
            <select
              value={profile.educationLevel}
              onChange={(e) =>
                updateProfile({ educationLevel: e.target.value as EducationLevel })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm"
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Stream or Degree
            </label>
            <input
              type="text"
              value={profile.streamOrDegree}
              onChange={(e) => updateProfile({ streamOrDegree: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Academic Year
            </label>
            <input
              type="text"
              value={profile.academicYear}
              onChange={(e) => updateProfile({ academicYear: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Short-Term Goal
          </label>
          <input
            type="text"
            value={profile.shortTermGoal}
            onChange={(e) => updateProfile({ shortTermGoal: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
            Current Skills (click to remove or add below)
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {profile.existingSkills.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => removeSkill(skill)}
                className="px-3 py-1.5 rounded-xl border border-violet-500/40 bg-violet-500/10 text-xs font-medium text-violet-700 dark:text-violet-300 hover:bg-rose-500/15 hover:border-rose-500/40"
              >
                {skill} ×
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill();
                }
              }}
              placeholder="Add skill..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm"
            />
            <button
              type="button"
              onClick={addSkill}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </section>

      {/* Theme & Workspace Controls */}
      <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Appearance & Workspace Data
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Switch between dark and light themes or reset your local guest session.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-2"
          >
            {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>

          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="px-4 py-2 rounded-xl border border-rose-500/40 text-xs font-semibold text-rose-600 dark:text-rose-400 inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Workspace</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setConfirmReset(false);
                resetWorkspace();
              }}
              className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
            >
              Confirm Reset
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
