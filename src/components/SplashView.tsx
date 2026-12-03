import { ArrowRight, Compass, Moon, Sun } from "lucide-react";
import { useCareer } from "../context/CareerContext";

const CORE_QUESTIONS = [
  "What career is suitable for me?",
  "What should I learn next?",
  "Which skills am I missing?",
  "What projects should I build?",
  "Which opportunities fit my level?",
  "What should I focus on today?",
];

export function SplashView() {
  const { setActiveScreen, enterDemoWorkspace, theme, toggleTheme } = useCareer();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#070B19] dark:text-slate-100">
      {/* Clean 3-Zone Top Bar */}
      <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-8">
        <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
          CareerOS
        </span>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
          <button
            onClick={() => setActiveScreen("onboarding")}
            className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Profile Setup
          </button>
          <button
            onClick={() => setActiveScreen("assessment")}
            className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            AI Assessment
          </button>
          <button
            onClick={enterDemoWorkspace}
            className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Guest Workspace
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setActiveScreen("onboarding")}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Main Split Hero */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8 lg:py-14 flex flex-col justify-center gap-12">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium tracking-wide text-violet-600 dark:text-cyan-400">
              Personal AI Career Companion · Class 10 to Graduate
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] [text-wrap:balance]">
              Your Future. Your Path. Your AI Guide.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Stop guessing between scattered courses and job boards. CareerOS connects your
              interests, academic background, and skills into a living roadmap, tailored projects,
              and daily AI coaching.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setActiveScreen("onboarding")}
                className="px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Start Career Discovery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={enterDemoWorkspace}
                className="px-5 py-3 rounded-xl text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-cyan-500" />
                <span>Explore as Guest</span>
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No account required · Saves automatically in your workspace
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1120] relative">
              <img
                src="/src/assets/images/careeros_hero_banner_1796302436702.jpg"
                alt="CareerOS personalized career pathway constellation"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B19]/85 via-transparent to-transparent flex items-end p-6">
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  From interest discovery to career roadmaps, daily learning plans, practical
                  projects, and internship readiness.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Core Student Questions Strip */}
        <section className="border-t border-slate-200 dark:border-slate-800/80 pt-8">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Six questions CareerOS answers for every student
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_QUESTIONS.map((q, idx) => (
              <div
                key={q}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] flex items-baseline gap-3"
              >
                <span className="font-mono text-xs text-violet-600 dark:text-cyan-400 tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{q}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
