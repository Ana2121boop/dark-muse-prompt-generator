import { useState } from "react";
import { cn } from "@/utils/cn";
import { BOOST_OPTIONS, BOOST_CATEGORIES } from "@/data/promptData";

type Props = {
  selected: string[];
  onToggle: (id: string) => void;
};

export function BoostPanel({ selected, onToggle }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>("face");

  const filteredBoosts = BOOST_OPTIONS.filter(
    (b) => b.category === activeCategory
  );
  const totalSelected = selected.length;

  return (
    <div className="bg-white/3 border border-amber-400/20 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-amber-950/40 to-orange-950/30 border-b border-amber-400/15">
        <div className="flex items-center gap-3">
          <span className="text-xl">⚡</span>
          <div>
            <h3 className="text-sm font-black text-amber-200 uppercase tracking-wider">
              Prompt Boosters
            </h3>
            <p className="text-xs text-amber-400/70 mt-0.5">
              Permanently injected into your prompt — select all that apply
            </p>
          </div>
        </div>
        {totalSelected > 0 && (
          <div className="flex items-center gap-2">
            <div className="bg-amber-400/20 border border-amber-400/30 rounded-full px-3 py-1">
              <span className="text-xs font-black text-amber-300">
                {totalSelected} active
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Explanation strip */}
      <div className="px-5 py-3 bg-amber-950/20 border-b border-amber-400/10 flex items-start gap-2.5">
        <span className="text-sm mt-0.5">🧠</span>
        <p className="text-xs text-amber-200/60 leading-relaxed">
          Boosters are appended directly to your prompt text, giving Gemini Pro
          extra instructions for{" "}
          <span className="text-amber-300 font-semibold">
            face detail, skin, lighting, and social media quality
          </span>
          . Toggle any combination — they stack perfectly.
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex overflow-x-auto border-b border-white/8 scrollbar-none">
        {BOOST_CATEGORIES.map((cat) => {
          const count = BOOST_OPTIONS.filter(
            (b) => b.category === cat.id && selected.includes(b.id)
          ).length;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex-shrink-0 flex items-center gap-1.5 px-4 py-3 text-xs font-bold transition-all duration-200 whitespace-nowrap border-b-2 relative",
                activeCategory === cat.id
                  ? "text-amber-300 border-amber-400 bg-amber-950/30"
                  : "text-zinc-500 border-transparent hover:text-zinc-300 hover:bg-white/4"
              )}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
              {count > 0 && (
                <span className="w-4 h-4 rounded-full bg-amber-500/30 border border-amber-400/50 text-amber-300 text-[10px] font-black flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Boost grid */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredBoosts.map((boost) => {
          const isActive = selected.includes(boost.id);
          return (
            <button
              key={boost.id}
              onClick={() => onToggle(boost.id)}
              className={cn(
                "group relative text-left rounded-xl p-3.5 border transition-all duration-200 overflow-hidden",
                isActive
                  ? "bg-gradient-to-br from-amber-900/50 to-orange-900/30 border-amber-400/50 shadow-lg shadow-amber-500/10"
                  : "bg-white/3 border-white/8 hover:bg-white/6 hover:border-white/15"
              )}
            >
              {/* Active shimmer */}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent pointer-events-none" />
              )}

              <div className="relative flex items-start gap-2.5">
                {/* Toggle indicator */}
                <div
                  className={cn(
                    "flex-shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all duration-200",
                    isActive
                      ? "bg-amber-400 border-amber-400 shadow-sm shadow-amber-400/50"
                      : "border-zinc-600 bg-transparent group-hover:border-zinc-400"
                  )}
                >
                  {isActive && (
                    <svg
                      className="w-2.5 h-2.5 text-black"
                      fill="none"
                      viewBox="0 0 12 12"
                    >
                      <path
                        d="M2 6l3 3 5-5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-sm">{boost.emoji}</span>
                    <span
                      className={cn(
                        "text-xs font-bold leading-tight",
                        isActive ? "text-amber-200" : "text-zinc-300"
                      )}
                    >
                      {boost.label}
                    </span>
                  </div>
                  {/* Tip badge */}
                  <span
                    className={cn(
                      "inline-block text-[10px] px-2 py-0.5 rounded-full font-medium",
                      isActive
                        ? "bg-amber-400/15 text-amber-400/90 border border-amber-400/20"
                        : "bg-white/5 text-zinc-500 border border-white/8"
                    )}
                  >
                    {boost.tip}
                  </span>
                </div>
              </div>

              {/* Preview text on hover/active */}
              {isActive && (
                <div className="relative mt-2.5 pt-2.5 border-t border-amber-400/15">
                  <p className="text-[10px] text-amber-300/60 leading-relaxed line-clamp-2 font-mono">
                    "{boost.value.slice(0, 100)}..."
                  </p>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Active boosts summary */}
      {totalSelected > 0 && (
        <div className="mx-4 mb-4 p-3.5 rounded-xl bg-amber-950/30 border border-amber-400/20">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-black text-amber-300 uppercase tracking-wider">
              ⚡ {totalSelected} Booster{totalSelected !== 1 ? "s" : ""} Active
            </p>
            <button
              onClick={() => {
                // clear all — handled by parent via toggling each
                selected.forEach((id) => onToggle(id));
              }}
              className="text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-2"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {selected.map((id) => {
              const boost = BOOST_OPTIONS.find((b) => b.id === id);
              if (!boost) return null;
              return (
                <button
                  key={id}
                  onClick={() => onToggle(id)}
                  className="inline-flex items-center gap-1 text-[10px] bg-amber-400/15 border border-amber-400/30 text-amber-300 px-2 py-1 rounded-full hover:bg-red-500/15 hover:border-red-400/30 hover:text-red-300 transition-all duration-200 font-semibold"
                >
                  {boost.emoji} {boost.label}
                  <span className="text-[9px] opacity-70">✕</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
