import React from "react";
import {
  Bot,
  Compass,
  Home,
  Map,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  User,
  X,
} from "lucide-react";
import { useCareer } from "../context/CareerContext";
import { AppScreen } from "../types/career";

const NAV_ITEMS: Array<{ id: AppScreen; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "home", label: "Home", icon: Home },
  { id: "explore", label: "Explore", icon: Compass },
  { id: "roadmap", label: "Roadmap", icon: Map },
  { id: "opportunities", label: "Opportunities", icon: Trophy },
  { id: "agent", label: "AI Agent", icon: Bot },
];

const SCREEN_TITLES: Record<AppScreen, string> = {
  splash: "Welcome",
  onboarding: "Student Profile Setup",
  assessment: "AI Career Assessment",
  recommendations: "Career Recommendations",
  career_detail: "Career Details",
  home: "Home Dashboard",
  roadmap: "Career Roadmap",
  milestone_detail: "Milestone Details",
  explore: "Learn & Projects",
  project_detail: "Project Blueprint",
  opportunities: "Opportunity Discovery",
  agent: "Personal AI Career Agent",
  profile: "Profile & Preferences",
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    activeScreen,
    setActiveScreen,
    profile,
    selectedCareerTitle,
    theme,
    toggleTheme,
    aiNotice,
    dismissAiNotice,
  } = useCareer();

  const isNavActive = (id: AppScreen) => {
    if (activeScreen === id) return true;
    if (id === "roadmap" && activeScreen === "milestone_detail") return true;
    if (id === "explore" && (activeScreen === "project_detail" || activeScreen === "career_detail" || activeScreen === "recommendations")) return true;
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 dark:bg-[#070B19] dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B1120] z-30">
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80">
          <button
            onClick={() => setActiveScreen("home")}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md"
          >
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
              CareerOS
            </span>
          </button>
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "bg-violet-600/12 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? "text-violet-600 dark:text-violet-400" : ""}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800/80 space-y-3">
          <div className="px-2">
            <p className="text-xs text-slate-500 dark:text-slate-400">Active Career Goal</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5">
              {selectedCareerTitle}
            </p>
          </div>
          <button
            onClick={() => setActiveScreen("profile")}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-colors text-left ${
              activeScreen === "profile"
                ? "bg-slate-100 dark:bg-slate-800"
                : "hover:bg-slate-100 dark:hover:bg-slate-800/60"
            }`}
          >
            <img
              src="/src/assets/images/careeros_avatar_student_1796302437368.jpg"
              alt={profile.name || "Student profile"}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-lg object-cover shrink-0 bg-slate-800"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                {profile.name || "Guest Student"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {profile.educationLevel} · Guest Mode
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Clean Single-Row Top Bar */}
        <header className="sticky top-0 z-20 h-16 px-4 sm:px-8 flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-[#070B19]/90 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setActiveScreen("home")}
              className="lg:hidden font-display text-base font-bold text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              CareerOS
            </button>
            <span className="lg:hidden text-slate-400 dark:text-slate-600" aria-hidden="true">/</span>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 truncate">
              {SCREEN_TITLES[activeScreen]}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setActiveScreen("profile")}
              aria-label="Open profile and settings"
              className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <User className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveScreen("assessment")}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Career Discovery</span>
            </button>
          </div>
        </header>

        {/* Transparent AI Availability Notice */}
        {aiNotice && (
          <div className="mx-4 sm:mx-8 mt-4 px-4 py-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-200 flex items-start justify-between gap-3 text-sm">
            <p className="leading-relaxed">{aiNotice}</p>
            <button
              onClick={dismissAiNotice}
              aria-label="Dismiss notice"
              className="p-1 rounded-md hover:bg-amber-500/20 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (5 exact destinations, <= 64px height) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-md grid grid-cols-5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              onClick={() => setActiveScreen(item.id)}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                active
                  ? "text-violet-600 dark:text-violet-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-full px-1">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
