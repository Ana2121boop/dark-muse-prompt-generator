import { useState } from "react";
import { cn } from "@/utils/cn";
import {
  ALL_VARIATIONS,
  VARIATION_TYPES,
  CAROUSEL_SEQUENCES,
  type Variation,
} from "@/data/variationData";

type GeneratedShot = {
  id: string;
  variation: Variation;
  prompt: string;
  label: string;
  carouselSlot?: string;
  copiedAt?: number;
};

type Props = {
  basePrompt: string;
};

// Inject a variation into the base prompt by appending the pose/angle/emotion override
function buildVariationPrompt(basePrompt: string, variation: Variation): string {
  // We append the variation injection as a clear override instruction at the end,
  // before the quality suffix area. Gemini Pro will naturally resolve the most
  // recently described pose/angle as the dominant instruction.
  return `${basePrompt} For this specific shot: ${variation.injection} Keep all other details — outfit, location, lighting, hair, makeup, and aesthetic — exactly the same as described above.`;
}

export function PhotoshootExpander({ basePrompt }: Props) {
  const [activeTypeTab, setActiveTypeTab] = useState<string>("pose");
  const [generatedShots, setGeneratedShots] = useState<GeneratedShot[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [expandedPreview, setExpandedPreview] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<"mix" | "sequence">("mix");
  const [appliedSequence, setAppliedSequence] = useState<string | null>(null);

  const filteredVariations = ALL_VARIATIONS.filter(
    (v) => v.type === activeTypeTab
  );

  const isAdded = (variationId: string) =>
    generatedShots.some((s) => s.variation.id === variationId);

  const addVariation = (variation: Variation) => {
    if (isAdded(variation.id)) {
      // Remove it
      setGeneratedShots((prev) =>
        prev.filter((s) => s.variation.id !== variation.id)
      );
      return;
    }
    const prompt = buildVariationPrompt(basePrompt, variation);
    const newShot: GeneratedShot = {
      id: `${variation.id}_${Date.now()}`,
      variation,
      prompt,
      label: variation.label,
      carouselSlot: variation.carouselPosition,
    };
    setGeneratedShots((prev) => [...prev, newShot]);
  };

  const applySequence = (sequenceId: string) => {
    const sequence = CAROUSEL_SEQUENCES.find((s) => s.id === sequenceId);
    if (!sequence) return;
    setAppliedSequence(sequenceId);
    const shots: GeneratedShot[] = sequence.variationIds.map((vid, i) => {
      const variation = ALL_VARIATIONS.find((v) => v.id === vid)!;
      return {
        id: `${vid}_seq_${Date.now()}_${i}`,
        variation,
        prompt: buildVariationPrompt(basePrompt, variation),
        label: `${sequence.label} — Shot ${i + 1}`,
        carouselSlot: variation.carouselPosition,
      };
    });
    setGeneratedShots(shots);
  };

  const copyPrompt = async (shot: GeneratedShot) => {
    await navigator.clipboard.writeText(shot.prompt);
    setCopiedId(shot.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copyAllPrompts = async () => {
    const allText = generatedShots
      .map((shot, i) => `=== SHOT ${i + 1}: ${shot.label} ===\n${shot.prompt}`)
      .join("\n\n---\n\n");
    await navigator.clipboard.writeText(allText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2500);
  };

  const removeShot = (id: string) => {
    setGeneratedShots((prev) => prev.filter((s) => s.id !== id));
  };

  const clearAll = () => {
    setGeneratedShots([]);
    setAppliedSequence(null);
  };

  return (
    <div className="mt-6 space-y-0 rounded-2xl overflow-hidden border border-fuchsia-500/25 bg-zinc-950/80">
      {/* ── HEADER ── */}
      <div className="bg-gradient-to-r from-fuchsia-950/80 via-violet-950/80 to-fuchsia-950/80 border-b border-fuchsia-500/20 px-5 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="text-2xl">🎬</span>
              <h3 className="text-base font-black text-white tracking-tight">
                Photoshoot Expander
              </h3>
              <span className="text-[10px] font-black uppercase tracking-widest text-fuchsia-400 bg-fuchsia-500/15 border border-fuchsia-500/30 px-2.5 py-0.5 rounded-full">
                NEW
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
              Generate a full photoshoot or Instagram carousel from your prompt. Every variation keeps{" "}
              <span className="text-fuchsia-300 font-semibold">
                100% of your original details
              </span>{" "}
              — outfit, location, lighting, hair & makeup — and only swaps the{" "}
              <span className="text-violet-300 font-semibold">
                pose, angle, or emotion
              </span>
              .
            </p>
          </div>
          {generatedShots.length > 0 && (
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="text-right">
                <div className="text-2xl font-black text-fuchsia-300">
                  {generatedShots.length}
                </div>
                <div className="text-[10px] text-zinc-500">shots ready</div>
              </div>
            </div>
          )}
        </div>

        {/* View toggle */}
        <div className="flex gap-1.5 mt-4 bg-black/30 p-1 rounded-xl border border-white/8 w-fit">
          <button
            onClick={() => setActiveView("mix")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200",
              activeView === "mix"
                ? "bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-lg"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            🎛️ Mix & Match
          </button>
          <button
            onClick={() => setActiveView("sequence")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200",
              activeView === "sequence"
                ? "bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-lg"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            🖼️ Carousel Sequences
          </button>
        </div>
      </div>

      {/* ── MIX & MATCH VIEW ── */}
      {activeView === "mix" && (
        <div>
          {/* Type tabs */}
          <div className="flex border-b border-white/8 overflow-x-auto scrollbar-none">
            {VARIATION_TYPES.map((type) => {
              const count = generatedShots.filter(
                (s) => s.variation.type === type.id
              ).length;
              return (
                <button
                  key={type.id}
                  onClick={() => setActiveTypeTab(type.id)}
                  className={cn(
                    "flex-shrink-0 flex items-center gap-2 px-5 py-3.5 text-xs font-bold transition-all duration-200 border-b-2 whitespace-nowrap",
                    activeTypeTab === type.id
                      ? "text-fuchsia-300 border-fuchsia-400 bg-fuchsia-950/30"
                      : "text-zinc-500 border-transparent hover:text-zinc-300 hover:bg-white/4"
                  )}
                >
                  <span className="text-base">{type.emoji}</span>
                  <span>{type.label}</span>
                  {count > 0 && (
                    <span className="w-5 h-5 rounded-full bg-fuchsia-500/30 border border-fuchsia-400/50 text-fuchsia-300 text-[10px] font-black flex items-center justify-center">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Variation cards */}
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredVariations.map((variation) => {
              const added = isAdded(variation.id);
              const isExpanded = expandedPreview === variation.id;
              return (
                <div
                  key={variation.id}
                  className={cn(
                    "rounded-xl border transition-all duration-200 overflow-hidden",
                    added
                      ? "border-fuchsia-400/50 bg-gradient-to-br from-fuchsia-950/60 to-violet-950/40 shadow-lg shadow-fuchsia-500/10"
                      : "border-white/8 bg-white/3 hover:border-white/15 hover:bg-white/5"
                  )}
                >
                  <button
                    onClick={() => addVariation(variation)}
                    className="w-full text-left p-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      {/* Toggle circle */}
                      <div
                        className={cn(
                          "flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all duration-200",
                          added
                            ? "bg-fuchsia-400 border-fuchsia-400 shadow-sm shadow-fuchsia-400/40"
                            : "border-zinc-600 bg-transparent"
                        )}
                      >
                        {added && (
                          <svg
                            className="w-3 h-3 text-black"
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
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-base">{variation.emoji}</span>
                          <span
                            className={cn(
                              "text-xs font-bold",
                              added ? "text-fuchsia-200" : "text-zinc-200"
                            )}
                          >
                            {variation.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={cn(
                              "text-[10px] px-2 py-0.5 rounded-full font-semibold border",
                              added
                                ? "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/25"
                                : "bg-white/5 text-zinc-500 border-white/8"
                            )}
                          >
                            {variation.shortDesc}
                          </span>
                          {variation.carouselPosition && (
                            <span className="text-[10px] text-zinc-600">
                              📌 {variation.carouselPosition}
                            </span>
                          )}
                        </div>
                      </div>

                      <span
                        className={cn(
                          "flex-shrink-0 text-xs font-black px-2.5 py-1 rounded-lg transition-all duration-200",
                          added
                            ? "text-fuchsia-300 bg-fuchsia-500/20"
                            : "text-zinc-500 bg-white/5"
                        )}
                      >
                        {added ? "Added ✓" : "+ Add"}
                      </span>
                    </div>
                  </button>

                  {/* Preview prompt toggle */}
                  {added && (
                    <div className="border-t border-fuchsia-400/15">
                      <button
                        onClick={() =>
                          setExpandedPreview(isExpanded ? null : variation.id)
                        }
                        className="w-full px-3.5 py-2 text-left flex items-center justify-between text-[10px] text-fuchsia-400/70 hover:text-fuchsia-300 transition-colors"
                      >
                        <span>
                          {isExpanded ? "▾ Hide prompt preview" : "▸ Preview injected prompt"}
                        </span>
                        <span className="text-zinc-600">
                          {variation.injection.length} chars
                        </span>
                      </button>
                      {isExpanded && (
                        <div className="px-3.5 pb-3.5">
                          <p className="text-[10px] text-fuchsia-300/60 font-mono leading-relaxed bg-fuchsia-950/30 rounded-lg p-2.5 border border-fuchsia-500/15">
                            "…{variation.injection}"
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── CAROUSEL SEQUENCES VIEW ── */}
      {activeView === "sequence" && (
        <div className="p-4 space-y-3">
          <p className="text-xs text-zinc-500 text-center pb-2">
            One-click photoshoot sequences — applies a curated set of variations as a complete shoot plan
          </p>
          {CAROUSEL_SEQUENCES.map((seq) => {
            const isActive = appliedSequence === seq.id;
            return (
              <button
                key={seq.id}
                onClick={() => applySequence(seq.id)}
                className={cn(
                  "w-full text-left rounded-xl border p-4 transition-all duration-300 group",
                  isActive
                    ? "border-fuchsia-400/50 bg-gradient-to-br from-fuchsia-950/60 to-violet-950/40 shadow-lg shadow-fuchsia-500/15"
                    : "border-white/8 bg-white/3 hover:border-fuchsia-400/25 hover:bg-white/5"
                )}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl mt-0.5">{seq.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={cn(
                          "text-sm font-black",
                          isActive ? "text-fuchsia-200" : "text-white"
                        )}
                      >
                        {seq.label}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-black text-fuchsia-300 bg-fuchsia-500/20 border border-fuchsia-400/30 px-2 py-0.5 rounded-full">
                          Active ✓
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {seq.description}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {seq.variationIds.map((vid, i) => {
                        const v = ALL_VARIATIONS.find((v) => v.id === vid);
                        if (!v) return null;
                        return (
                          <span
                            key={vid}
                            className={cn(
                              "text-[10px] px-2 py-0.5 rounded-full font-semibold border",
                              isActive
                                ? "bg-fuchsia-400/15 text-fuchsia-300 border-fuchsia-400/20"
                                : "bg-white/5 text-zinc-500 border-white/8"
                            )}
                          >
                            {i + 1}. {v.emoji} {v.shortDesc}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <div
                    className={cn(
                      "flex-shrink-0 text-xs font-black px-3 py-1.5 rounded-lg transition-all",
                      isActive
                        ? "bg-fuchsia-500/20 text-fuchsia-300"
                        : "bg-white/8 text-zinc-400 group-hover:bg-fuchsia-500/15 group-hover:text-fuchsia-300"
                    )}
                  >
                    {isActive ? "Applied ✓" : "Apply →"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ── GENERATED SHOTS ── */}
      {generatedShots.length > 0 && (
        <div className="border-t border-white/8">
          {/* Shots header */}
          <div className="px-5 py-4 bg-white/3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-sm font-black text-white">
                  📸 Your Photoshoot —{" "}
                  <span className="text-fuchsia-300">
                    {generatedShots.length} Shot
                    {generatedShots.length !== 1 ? "s" : ""}
                  </span>
                </p>
                <p className="text-xs text-zinc-500">
                  All prompts share 100% of your base setup — only pose/angle/emotion varies
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearAll}
                className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors border border-white/8 px-2.5 py-1.5 rounded-lg"
              >
                Clear all
              </button>
              <button
                onClick={copyAllPrompts}
                className={cn(
                  "text-xs font-bold px-3.5 py-2 rounded-lg border transition-all duration-200",
                  copiedAll
                    ? "bg-green-500/20 text-green-300 border-green-500/30"
                    : "bg-fuchsia-600/20 text-fuchsia-300 border-fuchsia-500/30 hover:bg-fuchsia-600/30"
                )}
              >
                {copiedAll ? "✓ All Copied!" : "📋 Copy All Prompts"}
              </button>
            </div>
          </div>

          {/* Shot cards */}
          <div className="p-4 space-y-3">
            {generatedShots.map((shot, i) => (
              <div
                key={shot.id}
                className="bg-zinc-900/60 border border-white/8 rounded-xl overflow-hidden hover:border-fuchsia-500/20 transition-colors"
              >
                {/* Shot header */}
                <div className="flex items-center gap-3 px-4 py-3 bg-white/3 border-b border-white/8">
                  {/* Shot number */}
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-fuchsia-600 to-violet-600 flex items-center justify-center text-xs font-black text-white shadow-md shadow-fuchsia-500/20">
                    {i + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm">{shot.variation.emoji}</span>
                      <span className="text-xs font-bold text-white">
                        {shot.variation.label}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full font-semibold border",
                          shot.variation.type === "pose"
                            ? "bg-violet-500/15 text-violet-300 border-violet-500/20"
                            : shot.variation.type === "angle"
                            ? "bg-blue-500/15 text-blue-300 border-blue-500/20"
                            : shot.variation.type === "emotion"
                            ? "bg-pink-500/15 text-pink-300 border-pink-500/20"
                            : "bg-teal-500/15 text-teal-300 border-teal-500/20"
                        )}
                      >
                        {shot.variation.typeLabel}
                      </span>
                    </div>
                    {shot.carouselSlot && (
                      <p className="text-[10px] text-zinc-600 mt-0.5">
                        📌 {shot.carouselSlot}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => copyPrompt(shot)}
                      className={cn(
                        "text-xs font-bold px-3 py-1.5 rounded-lg border transition-all duration-200",
                        copiedId === shot.id
                          ? "bg-green-500/20 text-green-300 border-green-500/30"
                          : "bg-fuchsia-600/15 text-fuchsia-300 border-fuchsia-500/25 hover:bg-fuchsia-600/25"
                      )}
                    >
                      {copiedId === shot.id ? "✓" : "Copy"}
                    </button>
                    <button
                      onClick={() => removeShot(shot.id)}
                      className="text-xs text-zinc-600 hover:text-red-400 transition-colors px-2 py-1.5 rounded-lg hover:bg-red-500/10 border border-transparent hover:border-red-500/20"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Prompt preview — compact */}
                <div className="px-4 py-3">
                  <p className="text-[11px] text-zinc-400 font-mono leading-relaxed line-clamp-3">
                    {shot.prompt}
                  </p>
                  <p className="text-[10px] text-zinc-700 mt-1.5">
                    {shot.prompt.length} chars · Gemini Pro ready ✦
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer CTA */}
          <div className="px-4 pb-4">
            <div className="bg-fuchsia-950/30 border border-fuchsia-500/20 rounded-xl p-4 flex items-start gap-3">
              <span className="text-xl">🍌</span>
              <div>
                <p className="text-xs font-bold text-fuchsia-300 mb-1">
                  Ready to shoot your carousel?
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Copy each prompt individually or use{" "}
                  <span className="text-white font-semibold">
                    "Copy All Prompts"
                  </span>{" "}
                  to get the full photoshoot at once. Paste each one into{" "}
                  <a
                    href="https://nanobanan.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fuchsia-300 underline underline-offset-2 hover:text-fuchsia-200"
                  >
                    Nano Banan
                  </a>{" "}
                  separately to generate each shot. Since all prompts share the
                  same base, your carousel will feel like a{" "}
                  <span className="text-fuchsia-300 font-semibold">
                    real cohesive photoshoot
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
