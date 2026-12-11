import React, { useState, useMemo } from "react";
import Navbar from "../component/Navbar/Navbar";
import Footer from "../component/footer/Footer";
import { creatorsData } from "../constants/map";
import { useTheme } from "../context/ThemeContext";
import AmbientDecorations from "./Common/AmbientDecorations";
import CreatorCard from "./OurCreators/CreatorCard";

const CATEGORY_TABS = [
  { id: "all", label: "All Creators" },
  { id: "Art & Drawing", label: "Art & Drawing" },
  { id: "Mehandi & Crafts", label: "Mehandi & Crafts" },
  { id: "Photo & Video", label: "Photo & Video" },
  { id: "Tech & Design", label: "Tech & Design" },
  { id: "Lifestyle & Food", label: "Lifestyle & Food" },
];

const SORT_OPTIONS = [
  { id: "trending", label: "Trending (Top Ranked)" },
  { id: "followers_desc", label: "Most Followers" },
  { id: "videos_desc", label: "Most Videos" },
  { id: "name_asc", label: "Name (A → Z)" },
  { id: "name_desc", label: "Name (Z → A)" },
];

const OurCreators = () => {
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProfession, setSelectedProfession] = useState("all");
  const [sortBy, setSortBy] = useState("trending");
  const [onlyTrending, setOnlyTrending] = useState(false);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [showFiltersPanel, setShowFiltersPanel] = useState(true);
  const [showItems, setShowItems] = useState(6);

  // Unique professions list for profession filter dropdown
  const professionsList = useMemo(() => {
    const unique = Array.from(new Set(creatorsData.map((c) => c.profession)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, []);

  // Filter + Sort pipeline
  const filteredAndSortedCreators = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = creatorsData.filter((creator) => {
      const matchesSearch =
        !q ||
        creator.name.toLowerCase().includes(q) ||
        creator.profession.toLowerCase().includes(q) ||
        creator.category.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === "all" || creator.category === selectedCategory;

      const matchesProfession =
        selectedProfession === "all" || creator.profession === selectedProfession;

      const matchesTrending = !onlyTrending || creator.isTrending;
      const matchesVerified = !onlyVerified || creator.verified;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesProfession &&
        matchesTrending &&
        matchesVerified
      );
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "followers_desc":
          return b.followersCount - a.followersCount;
        case "videos_desc":
          return b.videosCount - a.videosCount;
        case "name_asc":
          return a.name.localeCompare(b.name);
        case "name_desc":
          return b.name.localeCompare(a.name);
        case "trending":
        default:
          return a.trendingRank - b.trendingRank;
      }
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedProfession,
    sortBy,
    onlyTrending,
    onlyVerified,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedProfession !== "all" ||
    onlyTrending ||
    onlyVerified ||
    sortBy !== "trending";

  const resetAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedProfession("all");
    setSortBy("trending");
    setOnlyTrending(false);
    setOnlyVerified(false);
    setShowItems(6);
  };

  // When searching or filtering, show all matching creators immediately; otherwise paginate
  const visibleCreators = hasActiveFilters
    ? filteredAndSortedCreators
    : filteredAndSortedCreators.slice(0, showItems);

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between transition-colors duration-300 overflow-x-hidden sparkle-page-bg text-slate-900 dark:text-white">
      <Navbar />

      <main className="relative w-full flex-1 overflow-hidden">
        {/* Ambient Pure Radial Gradient Mesh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[500px] sm:h-[650px] rounded-full opacity-70 dark:opacity-25"
            style={{
              background:
                "radial-gradient(circle, rgba(0,242,152,0.24) 0%, rgba(56,189,248,0.10) 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute top-1/4 -left-20 sm:left-[5%] w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full opacity-60 dark:opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(192,132,252,0.22) 0%, rgba(236,72,153,0.10) 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute top-1/3 -right-20 sm:right-[5%] w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full opacity-60 dark:opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(14,165,233,0.10) 45%, transparent 72%)",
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

        <AmbientDecorations variant="showcase" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20">
          {/* Hero Header */}
          <section className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono mb-4 backdrop-blur-md shadow-sm ${
                isDark
                  ? "bg-white/5 border-white/10 text-[#00f298]"
                  : "bg-emerald-50 border-emerald-200 text-emerald-700"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#00f298] animate-pulse" />
              <span>Trending Creators • Defo Community</span>
            </div>

            <h1
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12] mb-4 text-slate-900 dark:text-white"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Meet Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 dark:from-[#00f298] dark:to-cyan-400">
                Trending Creators
              </span>
            </h1>

            <p
              className={`text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Discover talented drawing artists, mehandi designers, educators, and visual storytellers. Hover or tap any creator card to expand and connect on Instagram or YouTube.
            </p>
          </section>

          {/* Top Search Bar + Filter & Sort Control Panel */}
          <section
            className={`w-full rounded-3xl p-4 sm:p-6 border backdrop-blur-xl mb-10 transition-colors ${
              isDark
                ? "bg-slate-900/75 border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
                : "bg-white/90 border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
            }`}
          >
            {/* Top Search Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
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
                  placeholder="Search creators by name or profession (e.g. Drawing Artist, Mehandi Artist)..."
                  aria-label="Search creators by name or profession"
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
                        ? "bg-white/10 text-slate-300 hover:text-white"
                        : "bg-slate-100 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Filter Drawer Toggle Button */}
              <button
                type="button"
                onClick={() => setShowFiltersPanel((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer whitespace-nowrap ${
                  showFiltersPanel
                    ? isDark
                      ? "bg-[#00f298]/15 border-[#00f298]/40 text-[#00f298]"
                      : "bg-emerald-50 border-emerald-300 text-emerald-700"
                    : isDark
                    ? "bg-white/5 border-white/15 text-slate-200 hover:bg-white/10"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
                <span>Filters & Sort</span>
              </button>
            </div>

            {/* Expandable Filter & Sort Bar */}
            {showFiltersPanel && (
              <div className="mt-4 pt-4 border-t border-slate-200/70 dark:border-white/10 space-y-4">
                {/* Category Filter Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {CATEGORY_TABS.map((tab) => {
                    const active = selectedCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedCategory(tab.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-[#00f298] to-cyan-400 text-slate-950 font-bold shadow-md shadow-emerald-500/20 scale-105"
                            : isDark
                            ? "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Sort By + Profession Filter + Quick Toggles */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {/* Sort Option */}
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor="creator-sort"
                        className={`text-xs font-semibold whitespace-nowrap ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        Sort by:
                      </label>
                      <select
                        id="creator-sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none focus:ring-2 cursor-pointer ${
                          isDark
                            ? "bg-slate-950 border-white/15 text-white focus:border-[#00f298] focus:ring-[#00f298]/20"
                            : "bg-white border-slate-300 text-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                        }`}
                      >
                        {SORT_OPTIONS.map((opt) => (
                          <option
                            key={opt.id}
                            value={opt.id}
                            className={isDark ? "bg-slate-900 text-white" : "bg-white text-slate-900"}
                          >
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Profession Filter */}
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor="creator-profession"
                        className={`text-xs font-semibold whitespace-nowrap ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        Profession:
                      </label>
                      <select
                        id="creator-profession"
                        value={selectedProfession}
                        onChange={(e) => setSelectedProfession(e.target.value)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none focus:ring-2 cursor-pointer ${
                          isDark
                            ? "bg-slate-950 border-white/15 text-white focus:border-[#00f298] focus:ring-[#00f298]/20"
                            : "bg-white border-slate-300 text-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                        }`}
                      >
                        <option
                          value="all"
                          className={isDark ? "bg-slate-900 text-white" : "bg-white text-slate-900"}
                        >
                          All Professions
                        </option>
                        {professionsList.map((prof) => (
                          <option
                            key={prof}
                            value={prof}
                            className={isDark ? "bg-slate-900 text-white" : "bg-white text-slate-900"}
                          >
                            {prof}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Other Filter Toggle Pills */}
                    <button
                      type="button"
                      onClick={() => setOnlyTrending((prev) => !prev)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                        onlyTrending
                          ? "bg-amber-500/20 border-amber-400 text-amber-400"
                          : isDark
                          ? "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <span>🔥</span>
                      <span>Trending Only</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOnlyVerified((prev) => !prev)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                        onlyVerified
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-400"
                          : isDark
                          ? "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <span>✓</span>
                      <span>Verified Only</span>
                    </button>
                  </div>

                  {/* Results Count & Reset */}
                  <div className="flex items-center justify-between md:justify-end gap-3">
                    <span
                      className={`text-xs font-mono ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Showing {visibleCreators.length} of {filteredAndSortedCreators.length} creator
                      {filteredAndSortedCreators.length === 1 ? "" : "s"}
                    </span>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="text-xs font-bold text-emerald-500 hover:underline cursor-pointer"
                      >
                        Reset all
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Creators Grid */}
          {visibleCreators.length > 0 ? (
            <section>
              <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
                {visibleCreators.map((creator) => (
                  <CreatorCard key={creator.id} creator={creator} />
                ))}
              </div>

              {/* Show More / Show Less Pagination (when not actively filtering) */}
              {!hasActiveFilters && filteredAndSortedCreators.length > 6 && (
                <div className="flex justify-center mt-10">
                  {showItems < filteredAndSortedCreators.length ? (
                    <button
                      type="button"
                      onClick={() => setShowItems((prev) => prev + 6)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-gradient-to-r from-[#00f298] to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      <span>Show More Creators</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowItems(6)}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold border transition-all cursor-pointer ${
                        isDark
                          ? "bg-white/10 hover:bg-white/15 border-white/15 text-white"
                          : "bg-white hover:bg-slate-100 border-slate-300 text-slate-800 shadow-sm"
                      }`}
                    >
                      <span>Show Less</span>
                      <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  )}
                </div>
              )}
            </section>
          ) : (
            /* Empty Search / Filter State */
            <section
              className={`w-full py-16 px-6 rounded-3xl border text-center ${
                isDark
                  ? "bg-slate-900/60 border-white/10"
                  : "bg-white/90 border-slate-200 shadow-sm"
              }`}
            >
              <div className="text-4xl mb-3">🎨</div>
              <h2 className="text-xl font-bold mb-1">No matching creators found</h2>
              <p className={`text-sm mb-5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                Try searching a different name or profession (like &ldquo;Drawing Artist&rdquo; or &ldquo;Mehandi Artist&rdquo;) or reset filters.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#00f298] to-cyan-400 text-slate-950 shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                Reset Filters
              </button>
            </section>
          )}

          {/* Join Creator CTA Banner */}
          <section className="preserve-dark mt-16 sm:mt-20 rounded-3xl overflow-hidden p-8 sm:p-12 text-center bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 text-white shadow-2xl relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.22),_transparent_70%)] pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-block text-xs uppercase tracking-widest font-extrabold px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md mb-4 border border-white/25">
                Creator Studio
              </span>
              <h2
                className="text-2xl sm:text-4xl font-black tracking-tight mb-3 !text-white"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Share Your Craft With Millions on Defo
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base font-medium mb-7 leading-relaxed">
                Are you a drawing artist, mehandi designer, educator, or creative storyteller? Join the Defo creator community today.
              </p>
              <a
                href="https://creator.yesdefo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-sm sm:text-base shadow-lg hover:scale-105 transition-all cursor-pointer"
              >
                <span>Join as Creator</span>
                <span className="text-emerald-600">→</span>
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OurCreators;
