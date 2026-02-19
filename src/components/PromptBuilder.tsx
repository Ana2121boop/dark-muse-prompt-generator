import { useState, useCallback } from "react";
import { cn } from "@/utils/cn";
import {
  ALL_CATEGORIES,
  BASE_SUBJECT,
  QUALITY_SUFFIX,
  QUICK_PRESETS,
  NEGATIVE_PROMPT,
  BOOST_OPTIONS,
  type Category,
} from "@/data/promptData";
import { CategoryCard } from "./CategoryCard";
import { PromptOutput } from "./PromptOutput";
import { BoostPanel } from "./BoostPanel";

type Selections = Record<string, string>;

function buildPrompt(selections: Selections, activeBoosts: string[]): string {
  // Gemini Pro (Nano Banan) responds best to natural flowing sentences
  const parts: string[] = [BASE_SUBJECT];

  for (const cat of ALL_CATEGORIES) {
    const selectedId = selections[cat.id];
    if (selectedId) {
      const option = cat.options.find((o) => o.id === selectedId);
      if (option) {
        parts.push(option.value);
      }
    }
  }

  parts.push(QUALITY_SUFFIX);

  // Append active boosters directly into the prompt
  if (activeBoosts.length > 0) {
    const boostTexts = activeBoosts
      .map((id) => BOOST_OPTIONS.find((b) => b.id === id)?.value)
      .filter(Boolean) as string[];
    if (boostTexts.length > 0) {
      parts.push(...boostTexts);
    }
  }

  return parts.join(" ");
}

function countSelections(selections: Selections): number {
  return Object.values(selections).filter(Boolean).length;
}

export function PromptBuilder() {
  const [selections, setSelections] = useState<Selections>({});
  const [activeBoosts, setActiveBoosts] = useState<string[]>([]);
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [activeTab, setActiveTab] = useState<"presets" | "build">("presets");

  const handleSelect = useCallback((categoryId: string, optionId: string) => {
    setSelections((prev) => ({
      ...prev,
      [categoryId]: optionId,
    }));
    setShowPrompt(false);
  }, []);

  const handleBoostToggle = useCallback((id: string) => {
    setActiveBoosts((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
    setShowPrompt(false);
  }, []);

  const handleGenerate = useCallback(() => {
    const prompt = buildPrompt(selections, activeBoosts);
    setGeneratedPrompt(prompt);
    setShowPrompt(true);
    setTimeout(() => {
      document
        .getElementById("prompt-output")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [selections, activeBoosts]);

  const handlePreset = useCallback(
    (preset: (typeof QUICK_PRESETS)[0]) => {
      setSelections(preset.selections);
      const prompt = buildPrompt(preset.selections, activeBoosts);
      setGeneratedPrompt(prompt);
      setShowPrompt(true);
      setActiveTab("build");
      setTimeout(() => {
        document
          .getElementById("prompt-output")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    },
    [activeBoosts]
  );

  const handleReset = useCallback(() => {
    setSelections({});
    setActiveBoosts([]);
    setGeneratedPrompt("");
    setShowPrompt(false);
  }, []);

  const handleRegenerate = useCallback(() => {
    setShowPrompt(false);
    setTimeout(() => {
      const prompt = buildPrompt(selections, activeBoosts);
      setGeneratedPrompt(prompt);
      setShowPrompt(true);
    }, 200);
  }, [selections, activeBoosts]);

  const selectionCount = countSelections(selections);
  const totalCategories = ALL_CATEGORIES.length;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-60 -right-60 w-[600px] h-[600px] bg-violet-700/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-60 w-[500px] h-[500px] bg-fuchsia-700/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 right-1/4 w-[500px] h-[500px] bg-indigo-700/8 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-10 pb-32">
        {/* ── HEADER ── */}
        <header className="text-center mb-12 space-y-5">
          <div className="inline-flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-violet-300 mb-2">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            Optimized for Nano Banan · Gemini Pro
          </div>

          <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-none">
            <span className="bg-gradient-to-br from-violet-300 via-fuchsia-300 to-violet-400 bg-clip-text text-transparent">
              Dark Muse
            </span>
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Generate perfect photorealistic AI prompts for your{" "}
            <span className="text-fuchsia-300 font-semibold">
              cozy goth platinum blonde alt model
            </span>{" "}
            persona — crafted specifically for{" "}
            <a
              href="https://nanobanan.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-300 font-bold underline underline-offset-2 hover:text-violet-200 transition-colors"
            >
              Nano Banan
            </a>
            's Gemini Pro engine. ✦
          </p>

          <div className="inline-block bg-gradient-to-r from-violet-950/60 to-fuchsia-950/60 border border-violet-500/30 rounded-2xl px-6 py-4 text-left max-w-2xl mx-auto">
            <div className="flex items-start gap-3">
              <span className="text-2xl mt-0.5">🍌</span>
              <div>
                <p className="text-xs font-black text-violet-300 uppercase tracking-wider mb-1">
                  About Nano Banan
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Nano Banan is a free AI image generator powered by{" "}
                  <span className="text-zinc-200 font-semibold">
                    Google Gemini Pro
                  </span>{" "}
                  under the hood. Unlike Midjourney, it reads{" "}
                  <span className="text-violet-300 font-semibold">
                    full natural-language sentences
                  </span>{" "}
                  — not tag lists. Our prompts are formatted exactly the way
                  Gemini Pro understands best for maximum photorealism.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* ── STATS BAR ── */}
        <div className="flex items-center justify-between mb-7 bg-white/4 border border-white/8 rounded-2xl px-5 py-3.5">
          <div className="flex items-center gap-5">
            <div className="text-center">
              <div className="text-2xl font-black text-violet-300">
                {selectionCount}
              </div>
              <div className="text-xs text-zinc-500">Options</div>
            </div>
            <div className="h-9 w-px bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-black text-amber-300">
                {activeBoosts.length}
              </div>
              <div className="text-xs text-zinc-500">Boosters</div>
            </div>
            <div className="h-9 w-px bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-black text-zinc-300">
                {totalCategories}
              </div>
              <div className="text-xs text-zinc-500">Categories</div>
            </div>
            <div className="h-9 w-px bg-white/10" />
            <div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden w-24 sm:w-36">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${(selectionCount / totalCategories) * 100}%`,
                  }}
                />
              </div>
              <div className="text-xs text-zinc-500 mt-1">Prompt richness</div>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-lg"
          >
            Reset All
          </button>
        </div>

        {/* ── TABS ── */}
        <div className="flex gap-2 mb-7 bg-white/4 p-1 rounded-2xl border border-white/8">
          <button
            onClick={() => setActiveTab("presets")}
            className={cn(
              "flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-200",
              activeTab === "presets"
                ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            ⚡ Quick Presets
          </button>
          <button
            onClick={() => setActiveTab("build")}
            className={cn(
              "flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-200",
              activeTab === "build"
                ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            🎛️ Custom Builder
          </button>
        </div>

        {/* ── PRESETS TAB ── */}
        {activeTab === "presets" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <p className="text-xs text-zinc-500 text-center">
              8 curated vibe packs — click any to instantly generate a Gemini
              Pro-optimised prompt
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handlePreset(preset)}
                  className="group relative text-left p-5 rounded-2xl border border-white/10 bg-white/4 hover:border-violet-500/40 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 to-fuchsia-600/0 group-hover:from-violet-600/10 group-hover:to-fuchsia-600/5 transition-all duration-500 rounded-2xl" />
                  <div className="relative">
                    <div className="text-3xl mb-3">{preset.emoji}</div>
                    <div className="font-black text-white text-base mb-1.5">
                      {preset.label}
                    </div>
                    <div className="text-xs text-zinc-400 leading-relaxed">
                      {preset.description}
                    </div>
                    <div className="mt-4 text-xs font-bold text-violet-400 group-hover:text-violet-300 transition-colors flex items-center gap-1">
                      Generate Gemini Pro prompt
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Boost panel also shown in presets so they always apply */}
            <div className="mt-6">
              <BoostPanel
                selected={activeBoosts}
                onToggle={handleBoostToggle}
              />
            </div>
          </div>
        )}

        {/* ── BUILDER TAB ── */}
        {activeTab === "build" && (
          <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <p className="text-xs text-zinc-500 text-center">
              Select options from each category — the more you pick, the richer
              your Gemini Pro prompt becomes ✦
            </p>

            {ALL_CATEGORIES.map((cat: Category) => (
              <div
                key={cat.id}
                className="bg-white/3 border border-white/8 rounded-2xl p-5 hover:border-white/12 transition-colors"
              >
                <CategoryCard
                  category={cat}
                  selected={selections[cat.id] || null}
                  onSelect={handleSelect}
                />
              </div>
            ))}

            {/* ── BOOST PANEL — always visible in builder ── */}
            <div className="mt-2">
              <BoostPanel
                selected={activeBoosts}
                onToggle={handleBoostToggle}
              />
            </div>
          </div>
        )}

        {/* ── GENERATE BUTTON ── */}
        {activeTab === "build" && (
          <div className="mt-8 sticky bottom-6 z-20">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-70 transition duration-500" />
              <button
                onClick={handleGenerate}
                disabled={selectionCount === 0}
                className={cn(
                  "relative w-full py-4 rounded-2xl text-base font-black tracking-wide transition-all duration-200",
                  selectionCount > 0
                    ? "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-700 text-white hover:from-violet-500 hover:via-fuchsia-500 hover:to-violet-600 shadow-2xl"
                    : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                )}
              >
                {selectionCount === 0
                  ? "Select at least one option to generate"
                  : `✦ Generate Gemini Pro Prompt (${selectionCount} options${activeBoosts.length > 0 ? ` + ${activeBoosts.length} boosters` : ""})`}
              </button>
            </div>
          </div>
        )}

        {/* ── OUTPUT ── */}
        <div id="prompt-output">
          {showPrompt && generatedPrompt && (
            <PromptOutput
              prompt={generatedPrompt}
              negativePrompt={NEGATIVE_PROMPT}
              activeBoosts={activeBoosts}
              onRegenerate={handleRegenerate}
            />
          )}
        </div>

        {/* ── FOOTER ── */}
        <footer className="mt-20 text-center text-xs text-zinc-600 space-y-1.5">
          <p className="text-zinc-500 font-semibold">
            ✦ Dark Muse — Built for alt model content creators
          </p>
          <p>
            Prompts optimized for{" "}
            <a
              href="https://nanobanan.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-600 hover:text-violet-400 transition-colors underline underline-offset-2"
            >
              Nano Banan
            </a>{" "}
            · Powered by Google Gemini Pro image generation
          </p>
        </footer>
      </div>
    </div>
  );
}
