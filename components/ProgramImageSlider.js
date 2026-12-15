import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

export default function ProgramImageSlider({
  images = [],
  isDark = false,
  onImageClick,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Responsive visible cards: 1 on mobile, 2 on tablet, 2 or 3 on desktop
  // (using 2 on desktop when total <= 3 so even 3-photo programs slide smoothly)
  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setVisibleCount(1);
      } else if (width < 1024) {
        setVisibleCount(Math.min(2, images.length || 1));
      } else {
        const desktopCap = images.length <= 3 ? 2 : 3;
        setVisibleCount(Math.min(desktopCap, images.length || 1));
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [images.length]);

  const maxIndex = Math.max(0, images.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  // Automatic sideways slide every 3.5 seconds when not paused
  useEffect(() => {
    if (isPaused || maxIndex <= 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const stepDots = useMemo(
    () => Array.from({ length: maxIndex + 1 }, (_, i) => i),
    [maxIndex]
  );

  if (!images.length) return null;

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Viewport */}
      <div className="overflow-hidden rounded-3xl py-2">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translateX(-${(currentIndex * 100) / visibleCount}%)`,
          }}
        >
          {images.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              className="shrink-0 px-2"
              style={{ width: `${100 / visibleCount}%` }}
            >
              <button
                type="button"
                onClick={() => onImageClick && onImageClick(idx)}
                className={`group relative block w-full h-[300px] sm:h-[330px] rounded-2xl overflow-hidden shadow-md text-left transition-all duration-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#edffaa] ${
                  isDark
                    ? "border border-white/15 bg-[#0e1c11]"
                    : "border border-green-900/15 bg-[#0e1c11]"
                }`}
                aria-label={`View photo ${idx + 1}: ${item.caption || item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Photo index & expand badge */}
                <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-semibold backdrop-blur-sm">
                  {idx + 1} / {images.length}
                </span>
                <span className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                  <Expand className="w-4 h-4" />
                </span>

                {/* Curved bottom caption overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#162b1b] via-[#162b1b]/90 to-transparent pt-12 pb-4 px-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-xs sm:text-sm font-light font-manrope leading-relaxed text-white line-clamp-2">
                    {item.caption || item.alt}
                  </p>
                  <span className="mt-1.5 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#edffaa] opacity-90">
                    Click to enlarge
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Controls: Prev / Dots / Next */}
      {maxIndex > 0 && (
        <div className="mt-5 flex items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-2 flex-wrap">
            {stepDots.map((dotIdx) => {
              const isActive = dotIdx === currentIndex;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setCurrentIndex(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? isDark
                        ? "w-7 bg-[#edffaa]"
                        : "w-7 bg-green-800"
                      : isDark
                      ? "w-2.5 bg-white/30 hover:bg-white/50"
                      : "w-2.5 bg-green-900/25 hover:bg-green-900/45"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photos"
              className={`p-2.5 rounded-full border transition-colors ${
                isDark
                  ? "border-white/25 text-white hover:bg-[#edffaa] hover:text-[#162b1b] hover:border-[#edffaa]"
                  : "border-green-900/25 text-green-900 bg-white hover:bg-green-800 hover:text-white hover:border-green-800"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photos"
              className={`p-2.5 rounded-full border transition-colors ${
                isDark
                  ? "border-white/25 text-white hover:bg-[#edffaa] hover:text-[#162b1b] hover:border-[#edffaa]"
                  : "border-green-900/25 text-green-900 bg-white hover:bg-green-800 hover:text-white hover:border-green-800"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
