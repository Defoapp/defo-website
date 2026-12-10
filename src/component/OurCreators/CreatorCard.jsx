import React, { useState, memo } from "react";

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.15 1.45a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
  </svg>
);

const YouTubeIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
  </svg>
);

function CreatorCard({ creator }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const initials = (creator.name || "C")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      onClick={() => setIsExpanded((prev) => !prev)}
      className={`group relative w-full h-[390px] sm:h-[410px] rounded-3xl overflow-hidden border transition-all duration-300 ease-out cursor-pointer select-none ${
        isExpanded
          ? "border-[#00f298]/80 shadow-[0_28px_60px_-12px_rgba(0,242,152,0.38),0_16px_32px_-8px_rgba(0,0,0,0.45)] -translate-y-2 scale-[1.03] z-20 ring-2 ring-[#00f298]/30"
          : "border-white/20 dark:border-white/10 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.28)] dark:shadow-[0_16px_38px_-10px_rgba(0,0,0,0.65)] hover:border-white/40"
      }`}
    >
      {/* Full-Bleed Portrait Image with Face-Centered Framing */}
      {!imgError && creator.creatorimage ? (
        <img
          src={creator.creatorimage}
          alt={`${creator.name} - ${creator.profession}`}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className={`absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-transform duration-500 ease-out ${
            isExpanded ? "scale-110" : "scale-100"
          }`}
        />
      ) : (
        <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 via-emerald-900 to-slate-900">
          <span
            className="text-5xl font-black text-white/90 drop-shadow"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            {initials}
          </span>
        </div>
      )}

      {/* Subtle Top Scrim + Smooth Bottom Dark Gradient Scrim */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
          isExpanded ? "opacity-100" : "opacity-90"
        }`}
        style={{
          background: isExpanded
            ? "linear-gradient(180deg, rgba(6,8,14,0.38) 0%, rgba(6,8,14,0.18) 32%, rgba(6,8,14,0.82) 62%, rgba(6,8,14,0.97) 100%)"
            : "linear-gradient(180deg, rgba(6,8,14,0.32) 0%, rgba(6,8,14,0.05) 42%, rgba(6,8,14,0.72) 74%, rgba(6,8,14,0.94) 100%)",
        }}
      />

      {/* Top Accent Bar */}
      <div
        className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#00f298] via-cyan-400 to-purple-500 transition-opacity duration-300 z-20 ${
          isExpanded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Top Row: Trending Badge + Followers Pill */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10 pointer-events-none">
        {creator.isTrending ? (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-black/55 backdrop-blur-md text-[#00f298] border border-[#00f298]/40 shadow-md">
            <span>🔥</span>
            <span>#{creator.trendingRank} Trending</span>
          </span>
        ) : (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-black/55 backdrop-blur-md text-slate-100 border border-white/15">
            {creator.category}
          </span>
        )}

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-black/55 backdrop-blur-md text-white border border-white/15">
          <span>{creator.followersLabel}</span>
          <span className="text-white/40">•</span>
          <span>{creator.videosCount} reels</span>
        </span>
      </div>

      {/* Bottom Sliding Content Stage (Never breaks grid row alignment!) */}
      <div className="absolute inset-x-0 bottom-0 p-5 z-10 flex flex-col justify-end">
        {/* Name + Verified Badge + Profession */}
        <div className="transition-transform duration-300 ease-out">
          <div className="flex items-center gap-2">
            <h3
              className="stay-white text-xl sm:text-2xl font-extrabold tracking-tight text-white truncate drop-shadow-sm"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              {creator.name}
            </h3>
            {creator.verified && (
              <span
                title="Verified Defo Creator"
                className="w-5 h-5 rounded-full bg-[#00f298] text-slate-950 flex items-center justify-center shrink-0 shadow-md"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </span>
            )}
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 backdrop-blur-md text-[#00f298] border border-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f298]" />
              {creator.profession}
            </span>

            <span
              className={`text-[11px] font-medium text-white/70 transition-opacity duration-200 ${
                isExpanded ? "opacity-0" : "opacity-100"
              }`}
            >
              Hover to connect →
            </span>
          </div>
        </div>

        {/* Smooth Expandable Bio + Instagram & YouTube Buttons */}
        <div
          className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
            isExpanded ? "grid-rows-[1fr] opacity-100 mt-3.5" : "grid-rows-[0fr] opacity-0 mt-0"
          }`}
        >
          <div className="overflow-hidden">
            {creator.bio && (
              <p className="text-xs text-slate-200 leading-relaxed mb-3.5 line-clamp-2">
                {creator.bio}
              </p>
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-2.5 border-t border-white/15">
              <a
                href={creator.instalink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold !text-white bg-gradient-to-r from-fuchsia-600 via-pink-600 to-amber-500 hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-pink-500/25"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>Instagram</span>
              </a>

              <a
                href={creator.youtubelink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold !text-white bg-red-600 hover:bg-red-500 active:scale-95 transition-all shadow-lg shadow-red-600/30"
              >
                <YouTubeIcon className="w-4 h-4 shrink-0" />
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(CreatorCard);
