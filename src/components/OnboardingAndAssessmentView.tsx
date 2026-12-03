import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, Plus, Sparkles } from "lucide-react";
import { useCareer } from "../context/CareerContext";
import {
  CAREER_DOMAINS,
  COMMON_INTERESTS,
  COMMON_SKILLS,
  COMMON_SUBJECTS,
} from "../data/curatedData";
import { AssessmentAnswers, EducationLevel } from "../types/career";

const EDUCATION_LEVELS: Array<{ level: EducationLevel; hint: string }> = [
  { level: "Class 10", hint: "Choosing streams & exploring foundations" },
  { level: "Intermediate", hint: "Selecting degrees & career directions" },
  { level: "Diploma", hint: "Applied technical specialization" },
  { level: "Undergraduate", hint: "Skills, projects, hackathons & internships" },
  { level: "Graduate", hint: "Role transitions & industry readiness" },
];

export function OnboardingAndAssessmentView({ initialStep = 1 }: { initialStep?: 1 | 2 | 3 }) {
  const {
    profile,
    updateProfile,
    assessmentAnswers,
    updateAssessment,
    completeOnboardingAndAssess,
    enterDemoWorkspace,
    setActiveScreen,
    loadingStates,
    hasCompletedOnboarding,
  } = useCareer();

  const [step, setStep] = useState<1 | 2 | 3>(initialStep);
  const [customSkill, setCustomSkill] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const toggleItem = (
    field: "favouriteSubjects" | "interests" | "existingSkills" | "preferredDomains",
    value: string
  ) => {
    const current = profile[field];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    updateProfile({ [field]: next });
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!profile.existingSkills.includes(trimmed)) {
      updateProfile({ existingSkills: [...profile.existingSkills, trimmed] });
    }
    setCustomSkill("");
  };

  const handleNextStep = () => {
    setValidationError(null);
    if (step === 1) {
      if (!profile.name.trim()) {
        setValidationError("Please enter your name so CareerOS can personalize your path.");
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      setStep(3);
    }
  };

  const handleSubmitAssessment = async () => {
    setValidationError(null);
    if (!profile.name.trim()) {
      updateProfile({ name: "Student" });
    }
    await completeOnboardingAndAssess();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B19] dark:text-slate-100 py-8 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header & Progress Bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveScreen(hasCompletedOnboarding ? "home" : "splash")}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{hasCompletedOnboarding ? "Back to Dashboard" : "Back"}</span>
          </button>

          <button
            onClick={enterDemoWorkspace}
            className="text-xs font-medium text-violet-600 dark:text-cyan-400 hover:underline whitespace-nowrap"
          >
            Skip with Guest Demo Profile
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums">Step 0{step} of 03</span>
            <span>
              {step === 1 && "Academic Background & Goals"}
              {step === 2 && "Subjects, Skills & Interests"}
              {step === 3 && "AI Career Aptitude Check"}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {validationError && (
          <div className="p-3.5 rounded-xl border border-rose-500/40 bg-rose-500/10 text-sm text-rose-700 dark:text-rose-300">
            {validationError}
          </div>
        )}

        {/* Step 1: Student Profile */}
        {step === 1 && (
          <section className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Tell CareerOS about yourself
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Your education stage shapes whether we focus on stream selection, degree planning, or
                internship readiness.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => updateProfile({ name: e.target.value })}
                  placeholder="e.g., Ananya Verma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Academic Year / Grade
                </label>
                <input
                  type="text"
                  value={profile.academicYear}
                  onChange={(e) => updateProfile({ academicYear: e.target.value })}
                  placeholder="e.g., 2nd Year or Class 10"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                Current Education Level
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {EDUCATION_LEVELS.map(({ level, hint }) => {
                  const selected = profile.educationLevel === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => updateProfile({ educationLevel: level })}
                      className={`p-3.5 rounded-xl border text-left transition-colors ${
                        selected
                          ? "border-violet-500 bg-violet-600/10 dark:bg-violet-500/15"
                          : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {level}
                        </span>
                        {selected && <Check className="w-4 h-4 text-violet-500" />}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{hint}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Current Stream or Degree
              </label>
              <input
                type="text"
                value={profile.streamOrDegree}
                onChange={(e) => updateProfile({ streamOrDegree: e.target.value })}
                placeholder="e.g., MPC, B.Tech CSE, B.Des, B.Com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Short-Term Goal (3–6 months)
                </label>
                <textarea
                  rows={2}
                  value={profile.shortTermGoal}
                  onChange={(e) => updateProfile({ shortTermGoal: e.target.value })}
                  placeholder="e.g., Build 2 real projects and win a hackathon"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Long-Term Ambition
                </label>
                <textarea
                  rows={2}
                  value={profile.longTermAmbition}
                  onChange={(e) => updateProfile({ longTermAmbition: e.target.value })}
                  placeholder="e.g., Lead AI product engineering or launch a startup"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleNextStep}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center gap-2"
              >
                <span>Continue to Interests & Skills</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

        {/* Step 2: Subjects, Interests, Skills & Domains */}
        {step === 2 && (
          <section className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-7">
            <div>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Subjects, Interests & Current Skills
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Select what excites you today and what you already know—even basic familiarity helps.
              </p>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
                Favourite Subjects
              </h2>
              <div className="flex flex-wrap gap-2">
                {COMMON_SUBJECTS.map((subj) => {
                  const active = profile.favouriteSubjects.includes(subj);
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => toggleItem("favouriteSubjects", subj)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        active
                          ? "border-violet-500 bg-violet-600/15 text-violet-700 dark:text-violet-300"
                          : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      {subj}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
                Interests & Hobbies
              </h2>
              <div className="flex flex-wrap gap-2">
                {COMMON_INTERESTS.map((item) => {
                  const active = profile.interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleItem("interests", item)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        active
                          ? "border-cyan-500 bg-cyan-600/15 text-cyan-700 dark:text-cyan-300"
                          : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
                Existing Skills
              </h2>
              <div className="flex flex-wrap gap-2 mb-3">
                {Array.from(new Set([...COMMON_SKILLS, ...profile.existingSkills])).map((skill) => {
                  const active = profile.existingSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleItem("existingSkills", skill)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        active
                          ? "border-violet-500 bg-violet-600/15 text-violet-700 dark:text-violet-300"
                          : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomSkill();
                    }
                  }}
                  placeholder="Add another skill (e.g., Docker, Photoshop, Arduino)"
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B19] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <button
                  type="button"
                  onClick={addCustomSkill}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
                Career Domains You Want to Explore
              </h2>
              <div className="flex flex-wrap gap-2">
                {CAREER_DOMAINS.map((domain) => {
                  const active = profile.preferredDomains.includes(domain);
                  return (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => toggleItem("preferredDomains", domain)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        active
                          ? "border-cyan-500 bg-cyan-600/15 text-cyan-700 dark:text-cyan-300"
                          : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      {domain}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center gap-2"
              >
                <span>Next: Quick Career Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

        {/* Step 3: 6 Interactive Career Assessment Questions */}
        {step === 3 && (
          <section className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] space-y-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                AI Career Discovery Assessment
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Answer six quick questions about how you like to learn, think, and build.
              </p>
            </div>

            <div className="space-y-6">
              <QuestionBlock<AssessmentAnswers["enjoysLogicalProblems"]>
                number="01"
                question="Do you enjoy solving logical puzzles and structured problems?"
                value={assessmentAnswers.enjoysLogicalProblems}
                options={["Strongly Agree", "Agree", "Neutral", "Disagree"]}
                onChange={(v) => updateAssessment({ enjoysLogicalProblems: v })}
              />

              <QuestionBlock<AssessmentAnswers["techInterest"]>
                number="02"
                question="How interested are you in building with software or emerging technology?"
                value={assessmentAnswers.techInterest}
                options={["High", "Moderate", "Exploring"]}
                onChange={(v) => updateAssessment({ techInterest: v })}
              />

              <QuestionBlock<AssessmentAnswers["designAndCreate"]>
                number="03"
                question="Do you prefer designing visuals and user experiences, or engineering underlying systems?"
                value={assessmentAnswers.designAndCreate}
                options={["Love building visuals & products", "Prefer systems & logic", "Both equally"]}
                onChange={(v) => updateAssessment({ designAndCreate: v })}
              />

              <QuestionBlock<AssessmentAnswers["collaborationStyle"]>
                number="04"
                question="How do you work best?"
                value={assessmentAnswers.collaborationStyle}
                options={["Collaborative teams", "Independent deep work", "Balanced mix"]}
                onChange={(v) => updateAssessment({ collaborationStyle: v })}
              />

              <QuestionBlock<AssessmentAnswers["mathAndAnalytics"]>
                number="05"
                question="How do you feel about mathematics, data, and analytical thinking?"
                value={assessmentAnswers.mathAndAnalytics}
                options={[
                  "Enjoy quantitative analysis",
                  "Comfortable with basics",
                  "Prefer qualitative / creative",
                ]}
                onChange={(v) => updateAssessment({ mathAndAnalytics: v })}
              />

              <QuestionBlock<AssessmentAnswers["learningPreference"]>
                number="06"
                question="How do you learn new topics fastest?"
                value={assessmentAnswers.learningPreference}
                options={[
                  "Hands-on practical projects",
                  "Structured theory first",
                  "Guided step-by-step",
                ]}
                onChange={(v) => updateAssessment({ learningPreference: v })}
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                Back
              </button>
              <button
                type="button"
                disabled={loadingStates.assessment}
                onClick={handleSubmitAssessment}
                className="px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center gap-2 disabled:opacity-60"
              >
                {loadingStates.assessment ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing Profile with AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate My Career Matches</span>
                  </>
                )}
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function QuestionBlock<T extends string>({
  number,
  question,
  value,
  options,
  onChange,
}: {
  number: string;
  question: string;
  value: T;
  options: T[];
  onChange: (val: T) => void;
}) {
  return (
    <div className="space-y-2.5">
      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-baseline gap-2.5">
        <span className="font-mono text-xs text-violet-600 dark:text-cyan-400 tabular-nums">
          {number}
        </span>
        <span>{question}</span>
      </p>
      <div className="grid sm:grid-cols-3 gap-2.5">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-medium transition-colors ${
                active
                  ? "border-violet-500 bg-violet-600/15 text-violet-700 dark:text-violet-200"
                  : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
