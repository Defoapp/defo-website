import React, { useState, useEffect, memo } from 'react';

// Curated high-res backface metadata for each category (optimized resolution for performance)
const BACKFACE_INFO = {
  yoga: {
    backImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=450&q=75",
    badge: "Mindful Flow",
    stat: "Episode 08 • 4.9★",
    accent: "#3ECF7A",
  },
  cooking: {
    backImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=450&q=75",
    badge: "Master Chef",
    stat: "24 Recipes • 4.8★",
    accent: "#f97316",
  },
  coding: {
    backImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=450&q=75",
    badge: "Full-Stack AI",
    stat: "Live Class • 5.0★",
    accent: "#00f6ff",
  },
  magic: {
    backImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=450&q=75",
    badge: "Illusion Secrets",
    stat: "Exclusive • 4.9★",
    accent: "#a855f7",
  },
  dance: {
    backImage: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=450&q=75",
    badge: "Choreography",
    stat: "Pro Level • 4.9★",
    accent: "#fbbf24",
  },
  hairstyle: {
    backImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=450&q=75",
    badge: "Salon Styling",
    stat: "15 Techniques • 4.7★",
    accent: "#ec4899",
  },
  business: {
    backImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=450&q=75",
    badge: "Executive Strategy",
    stat: "Case Studies • 4.9★",
    accent: "#38bdf8",
  },
  photo: {
    backImage: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=450&q=75",
    badge: "Pro Lighting",
    stat: "4K Masterclass • 4.8★",
    accent: "#00f298",
  },
  painting: {
    backImage: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=450&q=75",
    badge: "Canvas Studio",
    stat: "Watercolor • 4.9★",
    accent: "#f43f5e",
  },
};

function FlippingHeroCard({ card, cardIdx, colIdx, isHeroVisible = true }) {
  const canFlip = cardIdx % 2 === 0;
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasFlippedOnce, setHasFlippedOnce] = useState(false);

  // Derive category key from title or id
  const lowerTitle = (card.title || '').toLowerCase();
  const lowerId = (card.id || '').toLowerCase();
  let key = 'yoga';
  if (lowerTitle.includes('cook') || lowerId.includes('cook')) key = 'cooking';
  else if (lowerTitle.includes('cod') || lowerId.includes('cod')) key = 'coding';
  else if (lowerTitle.includes('mag') || lowerId.includes('mag')) key = 'magic';
  else if (lowerTitle.includes('dan') || lowerId.includes('dan')) key = 'dance';
  else if (lowerTitle.includes('hair') || lowerId.includes('hair')) key = 'hairstyle';
  else if (lowerTitle.includes('bus') || lowerId.includes('bus')) key = 'business';
  else if (lowerTitle.includes('photo') || lowerId.includes('photo')) key = 'photo';
  else if (lowerTitle.includes('paint') || lowerId.includes('paint')) key = 'painting';

  const backInfo = BACKFACE_INFO[key] || BACKFACE_INFO.yoga;
  const backImage = card.backImageUrl || backInfo.backImage;

  // Alternate horizontal (Y) and vertical (X) flip axis based on column & card index
  const flipAxis = (colIdx + cardIdx) % 3 === 0 ? 'X' : 'Y';

  useEffect(() => {
    // Only periodically flip a curated subset of cards while the hero is visible
    if (!canFlip || !isHeroVisible) {
      setIsFlipped(false);
      return;
    }

    const initialDelay = 2500 + ((colIdx * 1200 + cardIdx * 800) % 7000);
    const flipDuration = 3200;
    const idlePeriod = 9000;

    let flipTimer;
    let cycleInterval;

    const executeFlip = () => {
      setHasFlippedOnce(true);
      setIsFlipped(true);
      flipTimer = setTimeout(() => {
        setIsFlipped(false);
      }, flipDuration);
    };

    const starterTimer = setTimeout(() => {
      executeFlip();
      cycleInterval = setInterval(executeFlip, flipDuration + idlePeriod);
    }, initialDelay);

    return () => {
      clearTimeout(starterTimer);
      clearTimeout(flipTimer);
      if (cycleInterval) clearInterval(cycleInterval);
    };
  }, [canFlip, cardIdx, colIdx, isHeroVisible]);

  // Compute 3D rotation transform string with physical forward depth pop
  const flipTransform = isFlipped
    ? flipAxis === 'X'
      ? 'rotateX(180deg) translateZ(28px) scale(1.03)'
      : 'rotateY(180deg) translateZ(28px) scale(1.03)'
    : 'rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)';

  return (
    <div
      style={{
        height: `${card.height}px`,
        perspective: '1400px',
        // z-index removed from JS — managed via CSS so no compositor invalidation
      }}
      className="relative w-full rounded-2xl shrink-0 select-none"
    >
      {/* 3D Flippable Inner Container */}
      {/*
        Perf notes:
        - will-change:transform only on cards that CAN flip, so inactive cards skip GPU promotion
        - border & shadow use opacity/var transition, not class switching (avoids style recalc mid-flip)
        - transform transition uses cubic-bezier without box-shadow transition to keep it compositor-only
      */}
      <div
        style={{
          transform: flipTransform,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.85s cubic-bezier(0.34, 1.56, 0.64, 1)',
          willChange: canFlip ? 'transform' : 'auto',
          borderWidth: '1.5px',
          borderStyle: 'solid',
          borderColor: isFlipped ? 'rgba(62,207,122,0.9)' : 'rgba(255,255,255,0.1)',
          boxShadow: isFlipped
            ? '0 15px 40px rgba(62,207,122,0.35)'
            : '0 2px 8px rgba(0,0,0,0.4)',
        }}
        className="relative w-full h-full rounded-2xl"
      >
        {/* ============================================================== */}
        {/* FRONT FACE                                                     */}
        {/* ============================================================== */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden bg-[#0c101c]"
        >
          {/* Main Image with zero CSS filter cost */}
          <img
            src={card.imageUrl}
            alt={card.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />

          {/* High contrast dark scrim overlay replaces expensive CSS filter */}
          <div className="absolute inset-0 bg-black/20 pointer-events-none" />

          {/* Front gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

          {/* Stylized Category Title matching Figma reference */}
          <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
            <span className={`block drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] ${card.fontStyle}`}>
              {card.title}
            </span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BACK FACE (3D FLIPPED) - Lazily mounted only on flippable cards */}
        {/* ============================================================== */}
        {canFlip && (isFlipped || hasFlippedOnce) && (
          <div
            style={{
              transform: flipAxis === 'X' ? 'rotateX(180deg)' : 'rotateY(180deg)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
            className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden bg-[#070b14] flex flex-col justify-between p-4"
          >
            {/* Alternate Back Image with soft blur vignette */}
            <img
              src={backImage}
              alt={`${card.title} preview`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Ambient Dark Overlay */}
            <div className="absolute inset-0 bg-black/45 pointer-events-none" />

            {/* Ambient Glow Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90 pointer-events-none" />

            {/* Top Tag: Defo Original / Live Indicator */}
            <div className="relative z-10 flex items-center justify-between w-full">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/75 border border-white/20 text-[#3ECF7A]">
                <span className={`w-1.5 h-1.5 rounded-full bg-[#3ECF7A] ${isFlipped ? 'animate-ping' : ''}`} />
                Defo 3D
              </span>
              <span className="text-[10px] font-bold text-white/80 bg-white/10 px-2 py-0.5 rounded-full">
                4K HDR
              </span>
            </div>

            {/* Center: Glowing Play Icon */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center">
              <div 
                className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                style={{
                  backgroundColor: `${backInfo.accent}25`,
                  border: `1.5px solid ${backInfo.accent}80`,
                  boxShadow: `0 0 20px ${backInfo.accent}40`
                }}
              >
                <svg className="w-5 h-5 text-white ml-0.5 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="text-xs font-bold text-white mt-2 drop-shadow-md tracking-wide">
                {backInfo.badge}
              </span>
            </div>

            {/* Bottom: Title & Stats */}
            <div className="relative z-10 pt-2 border-t border-white/15">
              <div className="flex items-center justify-between">
                <span 
                  className="text-sm font-extrabold text-white truncate drop-shadow-md capitalize"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {card.title}
                </span>
                <span className="text-[10px] font-semibold text-[#00f6ff] shrink-0 ml-1">
                  {backInfo.stat}
                </span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default memo(FlippingHeroCard);
