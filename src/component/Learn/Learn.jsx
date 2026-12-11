import React, { useState, useMemo, useEffect } from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../footer/Footer";
import { LEARN_ARTICLES, ROADMAP_TRACKS } from "./learnData";
import LearnArticleModal from "./LearnArticleModal";
import LiveCssPlayground from "./LiveCssPlayground";
import CodeRunnerSandbox from "./CodeRunnerSandbox";
import FlexboxGridArchitect from "./FlexboxGridArchitect";
import CubicBezierMotionStudio from "./CubicBezierMotionStudio";
import ColorHarmonyValidator from "./ColorHarmonyValidator";
import { useTheme } from "../../context/ThemeContext";
import AmbientDecorations from "../Common/AmbientDecorations";

const WORKSPACE_TABS = [
  { id: "modules", label: "Learning Modules", icon: "📚" },
  { id: "labs", label: "Interactive Labs", icon: "🧪", badge: "5" },
  { id: "roadmaps", label: "Roadmaps & Stack", icon: "🗺️" },
];

const LAB_TOOLS = [
  { id: "flex-grid", label: "Flexbox & Grid", icon: "📐", desc: "Visual layout & CSS grid generator" },
  { id: "motion", label: "Motion Studio", icon: "🚀", desc: "Cubic-bezier timing curve editor" },
  { id: "color", label: "Color Harmony", icon: "🎨", desc: "Palette & WCAG contrast checker" },
  { id: "glass", label: "3D Glass Lab", icon: "✨", desc: "Glassmorphism & blur physics lab" },
  { id: "runner", label: "Code Runner", icon: "⚡", desc: "Multi-language execution sandbox" },
];

const CATEGORIES = [
  { id: "all", label: "All Topics" },
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "html", label: "HTML5" },
  { id: "css", label: "CSS3" },
  { id: "javascript", label: "JavaScript" },
  { id: "backend", label: "Databases & SQL" },
];

const STACK_MATRIX = [
  {
    name: "Python",
    dotClass: "bg-cyan-400",
    nameClass: "text-cyan-500",
    paradigm: "Multi-paradigm (OOP, Functional)",
    superpower: "AI, Data Science, Clean APIs",
    perf: "Dynamic / Fast prototyping (JIT / C-libs)",
    ecosystem: "PyTorch, FastAPI, Pandas, Django",
  },
  {
    name: "Java",
    dotClass: "bg-amber-400",
    nameClass: "text-amber-500",
    paradigm: "Strict OOP, Static Typing",
    superpower: "Enterprise Backends, Banking, Android",
    perf: "High-throughput JVM JIT (Microseconds)",
    ecosystem: "Spring Boot, Kafka, Android, Hibernate",
  },
  {
    name: "HTML5",
    dotClass: "bg-rose-400",
    nameClass: "text-rose-500",
    paradigm: "Declarative Markup & Semantics",
    superpower: "Document Structure, SEO, Accessibility",
    perf: "Instant Browser DOM Parse",
    ecosystem: "DOM API, Canvas 2D/WebGL, Web Audio",
  },
  {
    name: "CSS3",
    dotClass: "bg-blue-400",
    nameClass: "text-blue-500",
    paradigm: "Declarative Rule-Based Styling",
    superpower: "3D Transforms, Glassmorphism, Layouts",
    perf: "60 FPS Hardware GPU Composited",
    ecosystem: "TailwindCSS, CSS Grid, PostCSS",
  },
  {
    name: "JavaScript",
    dotClass: "bg-yellow-400",
    nameClass: "text-yellow-500",
    paradigm: "Event-Driven, Prototype OOP",
    superpower: "Fullstack Web, Interactive UIs",
    perf: "Single-Threaded Non-blocking V8 JIT",
    ecosystem: "React, Node.js, Next.js, TypeScript",
  },
  {
    name: "Databases / SQL",
    dotClass: "bg-emerald-400",
    nameClass: "text-emerald-500",
    paradigm: "Relational & Document Storage",
    superpower: "ACID Consistency, In-memory Caching",
    perf: "Indexed B-Tree lookups (0.1ms)",
    ecosystem: "PostgreSQL, MongoDB, Redis, Prisma",
  },
];

const Learn = () => {
  const { isDark } = useTheme();
  const [activeWorkspace, setActiveWorkspace] = useState("modules");
  const [activeLab, setActiveLab] = useState("flex-grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalArticle, setActiveModalArticle] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 320);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEARN_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "all" || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.name.toLowerCase().includes(q) ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.badge.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleNextArticle = () => {
    if (!activeModalArticle) return;
    const currentIndex = LEARN_ARTICLES.findIndex(
      (a) => a.id === activeModalArticle.id
    );
    const nextIndex = (currentIndex + 1) % LEARN_ARTICLES.length;
    setActiveModalArticle(LEARN_ARTICLES[nextIndex]);
  };

  const openLabTool = (labId) => {
    setActiveWorkspace("labs");
    setActiveLab(labId);
  };

  return (
    <div className="min-h-screen font-inter flex flex-col justify-between transition-colors duration-300 sparkle-page-bg text-slate-900 dark:text-white overflow-x-hidden">
      <Navbar />

      <div className="relative w-full flex-1 overflow-hidden">
        {/* Ambient Pure Radial Gradient Mesh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[500px] sm:h-[650px] rounded-full opacity-70 dark:opacity-25"
            style={{
              background:
                "radial-gradient(circle, rgba(0,242,152,0.22) 0%, rgba(56,189,248,0.10) 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute top-1/4 -left-20 sm:left-[5%] w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full opacity-60 dark:opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(192,132,252,0.20) 0%, rgba(236,72,153,0.09) 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute top-1/3 -right-20 sm:right-[5%] w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full opacity-60 dark:opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.20) 0%, rgba(14,165,233,0.09) 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.035] dark:opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(15, 23, 42, 0.8) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        <AmbientDecorations variant="learn" />

        <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20">
          {/* Clean Hero Header */}
          <section className="text-center max-w-3xl mx-auto mb-10">
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono mb-4 backdrop-blur-md shadow-sm ${
                isDark
                  ? "bg-white/5 border-white/10 text-[#00f298]"
                  : "bg-emerald-50 border-emerald-200 text-emerald-700"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#00f298] animate-pulse" />
              <span>Defo Academy • Modules, Studios & Roadmaps</span>
            </div>

            <h1
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12] mb-4 text-slate-900 dark:text-white"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Learn Code &amp; Design{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 dark:from-[#00f298] dark:to-cyan-400">
                Interactively
              </span>
            </h1>

            <p
              className={`text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Explore bite-sized engineering blueprints, experiment inside visual CSS &amp; code sandboxes, or follow structured developer roadmaps.
            </p>
          </section>

          {/* Clean Segmented Workspace Switcher */}
          <div className="flex justify-center mb-10">
            <div
              className={`inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl border backdrop-blur-xl ${
                isDark
                  ? "bg-slate-900/80 border-white/10 shadow-xl"
                  : "bg-white/90 border-slate-200 shadow-md"
              }`}
            >
              {WORKSPACE_TABS.map((tab) => {
                const isActive = activeWorkspace === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveWorkspace(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-[#00f298] to-cyan-400 text-slate-950 shadow-md shadow-emerald-500/20"
                        : isDark
                        ? "text-slate-300 hover:text-white hover:bg-white/5"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                          isActive
                            ? "bg-slate-950/15 text-slate-950"
                            : isDark
                            ? "bg-white/10 text-emerald-300"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ================================================================= */}
          {/* TAB 1: LEARNING MODULES (NEAT, BREATHABLE CARDS + QUICK LAB STRIP) */}
          {/* ================================================================= */}
          {activeWorkspace === "modules" && (
            <div className="space-y-12">
              {/* Unified Search & Category Filter Card */}
              <div
                className={`w-full max-w-4xl mx-auto rounded-3xl p-4 sm:p-5 border backdrop-blur-xl ${
                  isDark
                    ? "bg-slate-900/75 border-white/10 shadow-lg"
                    : "bg-white/90 border-slate-200/90 shadow-sm"
                }`}
              >
                <div className="relative mb-4">
                  <svg
                    className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tutorials (e.g. Python, Java, CSS, Event Loop, Flexbox, SQL)..."
                    className={`w-full pl-11 pr-20 py-3 rounded-2xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                      isDark
                        ? "bg-slate-950/90 border-white/15 text-white placeholder-slate-400 focus:border-[#00f298] focus:ring-[#00f298]/20"
                        : "bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:ring-emerald-500/20"
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold px-2.5 py-1 rounded-lg cursor-pointer ${
                        isDark
                          ? "text-slate-300 hover:text-white bg-white/10"
                          : "text-slate-600 hover:text-slate-900 bg-slate-100"
                      }`}
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {CATEGORIES.map((cat) => {
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "bg-gradient-to-r from-[#00f298] to-cyan-400 text-slate-950 font-bold shadow-md shadow-emerald-500/20"
                            : isDark
                            ? "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modules Section Header */}
              <section id="articles-grid">
                <div
                  className={`flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7 pb-4 border-b ${
                    isDark ? "border-white/10" : "border-slate-200"
                  }`}
                >
                  <div>
                    <h2
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      Featured Learning Modules
                    </h2>
                    <p
                      className={`text-xs sm:text-sm mt-1 ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      Click any module card to read the interactive guide, code snippets, and practice quiz.
                    </p>
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold ${
                      isDark ? "text-[#00f298]" : "text-emerald-700"
                    }`}
                  >
                    Showing {filteredArticles.length} topic{filteredArticles.length === 1 ? "" : "s"}
                  </span>
                </div>

                {filteredArticles.length === 0 ? (
                  <div
                    className={`text-center py-16 rounded-3xl border p-8 ${
                      isDark
                        ? "bg-slate-900/60 border-white/10"
                        : "bg-white/90 border-slate-200 shadow-sm"
                    }`}
                  >
                    <p
                      className={`text-base mb-4 ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      No modules matched &ldquo;{searchQuery}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("all");
                      }}
                      className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00f298] to-cyan-400 text-slate-950 font-bold text-xs shadow-md hover:scale-105 transition-transform cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                    {filteredArticles.map((article) => (
                      <div
                        key={article.id}
                        onClick={() => setActiveModalArticle(article)}
                        className={`group relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 cursor-pointer overflow-hidden border ${
                          isDark
                            ? "bg-slate-900/80 border-white/10 hover:border-emerald-400/50 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.55)]"
                            : "bg-white/95 border-slate-200/90 hover:border-emerald-400/60 shadow-[0_10px_28px_-8px_rgba(15,23,42,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(16,185,129,0.18)]"
                        }`}
                      >
                        {/* Top Accent Line */}
                        <div
                          className="absolute top-0 inset-x-0 h-1 opacity-75 group-hover:opacity-100 transition-opacity"
                          style={{ background: article.glowColor }}
                        />

                        <div>
                          {/* Header Metadata */}
                          <div className="flex items-center justify-between gap-2 mb-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${article.iconBg}`}
                            >
                              {article.name}
                            </span>
                            <div className="flex items-center gap-2 text-[11px]">
                              <span
                                className={`font-mono ${
                                  isDark ? "text-slate-400" : "text-slate-500"
                                }`}
                              >
                                {article.readTime}
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full border font-medium ${
                                  isDark
                                    ? "bg-white/5 text-slate-300 border-white/10"
                                    : "bg-slate-100 text-slate-700 border-slate-200"
                                }`}
                              >
                                {article.level}
                              </span>
                            </div>
                          </div>

                          {/* Title */}
                          <h3
                            className={`text-lg sm:text-xl font-extrabold mb-2.5 group-hover:text-emerald-500 transition-colors tracking-tight line-clamp-2 ${
                              isDark ? "text-white" : "text-slate-900"
                            }`}
                            style={{ fontFamily: "Outfit, sans-serif" }}
                          >
                            {article.title}
                          </h3>

                          {/* Summary */}
                          <p
                            className={`text-xs sm:text-sm leading-relaxed mb-5 line-clamp-3 ${
                              isDark ? "text-slate-300" : "text-slate-600"
                            }`}
                          >
                            {article.summary}
                          </p>

                          {/* Clean Key Takeaways */}
                          <ul className="space-y-2 mb-6">
                            {article.quickTakeaways.slice(0, 2).map((pt, i) => (
                              <li
                                key={i}
                                className={`flex items-start gap-2 text-xs ${
                                  isDark ? "text-slate-300" : "text-slate-600"
                                }`}
                              >
                                <span className="text-emerald-500 font-bold shrink-0">✓</span>
                                <span className="line-clamp-1">{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Clean Footer */}
                        <div
                          className={`pt-4 border-t flex items-center justify-between text-xs ${
                            isDark ? "border-white/10" : "border-slate-100"
                          }`}
                        >
                          <span
                            className={`font-semibold transition-colors ${
                              isDark
                                ? "text-slate-300 group-hover:text-[#00f298]"
                                : "text-slate-700 group-hover:text-emerald-600"
                            }`}
                          >
                            Read Guide &amp; Code
                          </span>
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                              isDark
                                ? "bg-white/10 group-hover:bg-[#00f298] group-hover:text-slate-950"
                                : "bg-slate-100 group-hover:bg-emerald-500 group-hover:text-white"
                            }`}
                          >
                            <svg
                              className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Quick Launch Strip for Interactive Studios */}
              <section
                className={`rounded-3xl p-6 sm:p-8 border ${
                  isDark
                    ? "bg-slate-900/70 border-white/10"
                    : "bg-white/90 border-slate-200/90 shadow-sm"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                  <div>
                    <h3
                      className="text-xl font-extrabold tracking-tight"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      Hands-On Interactive Studios
                    </h3>
                    <p className={`text-xs sm:text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Jump directly into any visual playground without scrolling.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveWorkspace("labs")}
                    className="text-xs font-bold text-emerald-500 hover:underline self-start sm:self-auto cursor-pointer"
                  >
                    Open Labs Workspace →
                  </button>
                </div>

                <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {LAB_TOOLS.map((lab) => (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => openLabTool(lab.id)}
                      className={`p-4 rounded-2xl border text-left transition-all duration-200 hover:-translate-y-1 cursor-pointer ${
                        isDark
                          ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-[#00f298]/50"
                          : "bg-slate-50/90 hover:bg-emerald-50/60 border-slate-200 hover:border-emerald-400"
                      }`}
                    >
                      <div className="text-2xl mb-2">{lab.icon}</div>
                      <div className="text-sm font-bold mb-0.5">{lab.label}</div>
                      <div className={`text-[11px] leading-snug ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        {lab.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ================================================================= */}
          {/* TAB 2: INTERACTIVE LABS (ONE FOCUSED STUDIO AT A TIME)             */}
          {/* ================================================================= */}
          {activeWorkspace === "labs" && (
            <section className="space-y-6">
              {/* Lab Selector Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {LAB_TOOLS.map((lab) => {
                  const isSelected = activeLab === lab.id;
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => setActiveLab(lab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-gradient-to-r from-[#00f298] to-cyan-400 text-slate-950 border-transparent shadow-md shadow-emerald-500/20"
                          : isDark
                          ? "bg-slate-900/75 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm"
                      }`}
                    >
                      <span>{lab.icon}</span>
                      <span>{lab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Studio Stage */}
              <div>
                {activeLab === "flex-grid" && <FlexboxGridArchitect />}
                {activeLab === "motion" && <CubicBezierMotionStudio />}
                {activeLab === "color" && <ColorHarmonyValidator />}
                {activeLab === "glass" && <LiveCssPlayground />}
                {activeLab === "runner" && <CodeRunnerSandbox />}
              </div>
            </section>
          )}

          {/* ================================================================= */}
          {/* TAB 3: ROADMAPS & TECH STACK MATRIX                               */}
          {/* ================================================================= */}
          {activeWorkspace === "roadmaps" && (
            <div className="space-y-14">
              {/* Learning Pathways / Roadmaps */}
              <section id="roadmap-tracks">
                <div className="text-center mb-10">
                  <h2
                    className={`text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Recommended Developer Roadmaps
                  </h2>
                  <p
                    className={`text-xs sm:text-base max-w-xl mx-auto ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    Follow a battle-tested milestone path to master frontend, backend, or full-stack engineering.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {ROADMAP_TRACKS.map((track, idx) => (
                    <div
                      key={idx}
                      className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 ${
                        isDark
                          ? "bg-slate-900/75 border-white/10 hover:border-white/20"
                          : "bg-white border-slate-200 hover:border-slate-300 shadow-md"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${track.color}`} />
                        <h3
                          className={`text-lg sm:text-xl font-bold tracking-tight ${
                            isDark ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {track.title}
                        </h3>
                      </div>

                      <div className="space-y-3.5">
                        {track.steps.map((step, sIdx) => (
                          <div
                            key={sIdx}
                            className={`p-3.5 rounded-xl border flex items-start gap-3.5 transition-colors ${
                              isDark
                                ? "bg-white/[0.03] border-white/5 hover:bg-white/[0.06]"
                                : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                            }`}
                          >
                            <span className="w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-500 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                              {sIdx + 1}
                            </span>
                            <div>
                              <h4
                                className={`text-sm font-semibold ${
                                  isDark ? "text-white" : "text-slate-900"
                                }`}
                              >
                                {step.name}
                              </h4>
                              <p
                                className={`text-xs mt-0.5 ${
                                  isDark ? "text-slate-400" : "text-slate-600"
                                }`}
                              >
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Tech Stack Comparison Matrix */}
              <section
                className={`p-6 sm:p-8 rounded-3xl border transition-colors ${
                  isDark
                    ? "bg-slate-900/75 border-white/10"
                    : "bg-white border-slate-200 shadow-md text-slate-800"
                }`}
              >
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-500 text-xs font-mono mb-2">
                    <span>Architectural Overview</span>
                  </div>
                  <h3
                    className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Tech Stack Architecture Matrix
                  </h3>
                  <p className={`text-xs sm:text-sm mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    Comparing paradigms, runtime speeds, and optimal industry use cases for each technology.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr
                        className={`border-b font-mono text-[11px] uppercase ${
                          isDark ? "border-white/10 text-slate-400" : "border-slate-200 text-slate-500"
                        }`}
                      >
                        <th className="py-3 px-4">Technology</th>
                        <th className="py-3 px-4">Core Paradigm</th>
                        <th className="py-3 px-4">Primary Superpower</th>
                        <th className="py-3 px-4">Performance Profile</th>
                        <th className="py-3 px-4">Premier Ecosystem</th>
                      </tr>
                    </thead>
                    <tbody
                      className={`divide-y ${
                        isDark ? "divide-white/5 text-slate-300" : "divide-slate-200 text-slate-700"
                      }`}
                    >
                      {STACK_MATRIX.map((row) => (
                        <tr
                          key={row.name}
                          className={isDark ? "hover:bg-white/[0.02]" : "hover:bg-slate-50"}
                        >
                          <td className={`py-3.5 px-4 font-semibold flex items-center gap-2 ${row.nameClass}`}>
                            <span className={`w-2 h-2 rounded-full ${row.dotClass}`} />
                            {row.name}
                          </td>
                          <td className="py-3.5 px-4">{row.paradigm}</td>
                          <td className="py-3.5 px-4">{row.superpower}</td>
                          <td className="py-3.5 px-4">{row.perf}</td>
                          <td className="py-3.5 px-4">{row.ecosystem}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* Bottom CTA Banner */}
          <section className="preserve-dark mt-16 rounded-3xl overflow-hidden p-8 sm:p-12 text-center bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 text-white shadow-2xl relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.22),_transparent_70%)] pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h3
                className="text-2xl sm:text-4xl font-extrabold !text-white mb-4 tracking-tight"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Ready to Build the Future with Defo?
              </h3>
              <p className="text-emerald-100 text-sm sm:text-base mb-8 font-medium">
                Experience the seamless synergy of top-tier coding design, high-frequency performance, and creative storytelling on Defo.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="https://play.google.com/store/apps/details?id=dev.lowpow.defo&pli=1"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-full bg-slate-950 text-white font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg"
                >
                  Get Defo on Google Play
                </a>
                <a
                  href="https://creator.yesdefo.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-full bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm transition-all shadow-lg hover:scale-105"
                >
                  Join as Creator
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>

      {activeModalArticle && (
        <LearnArticleModal
          article={activeModalArticle}
          onClose={() => setActiveModalArticle(null)}
          onSelectNext={handleNextArticle}
        />
      )}

      <Footer />

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
        className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 p-3.5 sm:p-4 rounded-full shadow-2xl backdrop-blur-xl transition-all duration-300 flex items-center justify-center group cursor-pointer ${
          showScrollTop
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-6 scale-75 pointer-events-none"
        } ${
          isDark
            ? "bg-[#0f172a]/90 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/30 hover:border-emerald-400 shadow-emerald-950/50"
            : "bg-white/95 hover:bg-emerald-500 text-slate-700 hover:text-white border border-slate-200 shadow-xl shadow-emerald-500/15"
        } hover:shadow-emerald-500/40 hover:-translate-y-1 active:scale-90`}
      >
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:-translate-y-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0l-7 7m7-7l7 7" />
        </svg>
      </button>
    </div>
  );
};

export default Learn;
