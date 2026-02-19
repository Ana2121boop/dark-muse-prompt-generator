import { useState } from "react";
import { cn } from "@/utils/cn";
import { BOOST_OPTIONS } from "@/data/promptData";
import { PhotoshootExpander } from "./PhotoshootExpander";

type Props = {
  prompt: string;
  negativePrompt: string;
  activeBoosts: string[];
  onRegenerate: () => void;
};

const NANO_BANAN_TIPS = [
  {
    icon: "🍌",
    title: "How to Use on Nano Banan",
    steps: [
      'Go to nanobanan.net and click "Generate Image"',
      "Paste the entire positive prompt into the main text field",
      'Select "Photorealistic" or "Realistic" style if prompted',
      "Hit generate — Gemini Pro will interpret the natural language beautifully",
      "Re-generate multiple times for varied results",
    ],
  },
  {
    icon: "💡",
    title: "Gemini Pro Tips",
    steps: [
      "Gemini Pro loves full sentences — our prompts are already optimised this way",
      'Add "portrait aspect ratio" or "vertical 4:5 format" at the end for social',
      'Adding "no watermark, no text" at the end keeps images clean',
      "If a face looks off, add more face detail boosters before regenerating",
      "The negative prompt is optional in Nano Banan — paste if a field is available",
    ],
  },
];

export function PromptOutput({
  prompt,
  negativePrompt,
  activeBoosts,
  onRegenerate,
}: Props) {
  const [copiedMain, setCopiedMain] = useState(false);
  const [copiedNeg, setCopiedNeg] = useState(false);
  const [copiedFull, setCopiedFull] = useState(false);
  const [activeTip, setActiveTip] = useState(0);

  const copy = async (text: string, setter: (v: boolean) => void) => {
    await navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  const fullPrompt = `${prompt}\n\nNegative prompt: ${negativePrompt}`;

  const activeBoostObjects = activeBoosts
    .map((id) => BOOST_OPTIONS.find((b) => b.id === id))
    .filter(Boolean) as typeof BOOST_OPTIONS;

  if (!prompt) return null;

  return (
    <div className="mt-10 space-y-5">
      {/* Section divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
        <span className="text-xs font-black tracking-widest text-violet-400 uppercase">
          Generated Prompt
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      </div>

      {/* Platform label */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 bg-violet-950/50 border border-violet-500/30 rounded-full px-4 py-1.5 text-xs font-bold text-violet-300">
          <span>🍌</span>
          Optimised for Nano Banan · Gemini Pro · Natural Language Format
        </div>
      </div>

      {/* Active Boosters Summary */}
      {activeBoostObjects.length > 0 && (
        <div className="bg-amber-950/30 border border-amber-400/25 rounded-xl px-4 py-3">
          <p className="text-xs font-black text-amber-300 uppercase tracking-wider mb-2">
            ⚡ {activeBoostObjects.length} Booster
            {activeBoostObjects.length !== 1 ? "s" : ""} Injected into Prompt
          </p>
          <div className="flex flex-wrap gap-1.5">
            {activeBoostObjects.map((boost) => (
              <span
                key={boost.id}
                className="inline-flex items-center gap-1 text-[10px] bg-amber-400/15 border border-amber-400/25 text-amber-300 px-2 py-0.5 rounded-full font-semibold"
              >
                {boost.emoji} {boost.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Positive Prompt Box */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
        <div className="relative bg-zinc-900 rounded-2xl border border-white/10 overflow-hidden">
          {/* Header bar */}
          <div className="flex items-center justify-between px-5 py-3 bg-white/4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-violet-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-fuchsia-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-pink-400" />
              </div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                Positive Prompt — Natural Language
              </span>
            </div>
            <button
              onClick={() => copy(prompt, setCopiedMain)}
              className={cn(
                "text-xs px-3 py-1.5 rounded-lg font-bold transition-all duration-200 border",
                copiedMain
                  ? "bg-green-500/20 text-green-400 border-green-500/30"
                  : "bg-white/8 text-zinc-300 hover:bg-violet-500/20 hover:text-violet-300 border-white/10"
              )}
            >
              {copiedMain ? "✓ Copied!" : "Copy"}
            </button>
          </div>
          {/* Prompt text */}
          <div className="p-5">
            <p className="text-sm text-zinc-200 leading-loose font-mono whitespace-pre-wrap">
              {prompt}
            </p>
          </div>
          {/* Footer */}
          <div className="px-5 pb-3 flex justify-between items-center">
            <span className="text-xs text-zinc-600">
              {prompt.length} characters · Natural language paragraph format
            </span>
            <span className="text-xs text-violet-500 font-semibold">
              Gemini Pro ready ✦
            </span>
          </div>
        </div>
      </div>

      {/* Negative Prompt Box */}
      <div className="relative bg-zinc-900/70 rounded-2xl border border-red-500/20 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-2.5 bg-red-950/30 border-b border-red-500/20">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              Negative Prompt
            </span>
            <span className="text-xs text-zinc-600">
              (optional in Nano Banan — paste if field available)
            </span>
          </div>
          <button
            onClick={() => copy(negativePrompt, setCopiedNeg)}
            className={cn(
              "text-xs px-3 py-1.5 rounded-lg font-bold transition-all duration-200 border",
              copiedNeg
                ? "bg-green-500/20 text-green-400 border-green-500/30"
                : "bg-white/8 text-zinc-300 hover:bg-red-500/20 hover:text-red-300 border-white/10"
            )}
          >
            {copiedNeg ? "✓ Copied!" : "Copy"}
          </button>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-400 leading-relaxed font-mono">
            {negativePrompt}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => copy(fullPrompt, setCopiedFull)}
          className={cn(
            "flex-1 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 border",
            copiedFull
              ? "bg-green-500/20 text-green-300 border-green-500/30"
              : "bg-white/5 text-zinc-300 hover:bg-white/8 border-white/10 hover:border-white/20"
          )}
        >
          {copiedFull ? "✓ Full Prompt Copied!" : "📋 Copy Full Prompt"}
        </button>
        <button
          onClick={onRegenerate}
          className="flex-1 py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:from-violet-500 hover:to-fuchsia-500 transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/25"
        >
          ✦ Rebuild Prompt
        </button>
      </div>

      {/* ── PHOTOSHOOT EXPANDER ── */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-fuchsia-500/40 to-transparent" />
          <span className="text-xs font-black tracking-widest text-fuchsia-400 uppercase">
            Expand into a Full Shoot
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-fuchsia-500/40 to-transparent" />
        </div>
        <PhotoshootExpander basePrompt={prompt} />
      </div>

      {/* Nano Banan How-To Guide */}
      <div className="bg-zinc-900/60 border border-white/8 rounded-2xl overflow-hidden">
        <div className="px-5 py-3 bg-white/4 border-b border-white/8 flex items-center gap-2">
          <span className="text-base">🍌</span>
          <h3 className="text-xs font-black text-zinc-200 uppercase tracking-wider">
            Nano Banan Usage Guide
          </h3>
        </div>

        {/* Tab selectors */}
        <div className="flex border-b border-white/8">
          {NANO_BANAN_TIPS.map((tip, i) => (
            <button
              key={i}
              onClick={() => setActiveTip(i)}
              className={cn(
                "flex-1 py-2.5 text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5",
                activeTip === i
                  ? "text-violet-300 border-b-2 border-violet-400 bg-violet-950/30"
                  : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              <span>{tip.icon}</span>
              <span>{tip.title}</span>
            </button>
          ))}
        </div>

        {/* Tip content */}
        <div className="p-5">
          <ol className="space-y-2">
            {NANO_BANAN_TIPS[activeTip].steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-xs text-zinc-400 leading-relaxed"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-violet-900/50 border border-violet-500/30 text-violet-300 text-xs font-black flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Nano Banan CTA */}
        <div className="px-5 pb-5">
          <a
            href="https://nanobanan.net"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-900/50 to-fuchsia-900/50 border border-violet-500/30 text-violet-300 text-xs font-bold hover:from-violet-800/60 hover:to-fuchsia-800/60 hover:border-violet-400/50 transition-all duration-200 hover:text-violet-200"
          >
            <span>🍌</span>
            Open Nano Banan and paste your prompt →
          </a>
        </div>
      </div>

      {/* Why Natural Language */}
      <div className="bg-violet-950/20 border border-violet-500/15 rounded-xl p-4">
        <p className="text-xs font-bold text-violet-400 mb-2 uppercase tracking-wider">
          🧠 Why Natural Language?
        </p>
        <p className="text-xs text-zinc-400 leading-relaxed">
          Nano Banan uses{" "}
          <span className="text-zinc-200 font-semibold">Google Gemini Pro</span>{" "}
          for image generation, which is a language model at heart. It
          understands{" "}
          <span className="text-violet-300 font-semibold">
            full descriptive sentences
          </span>{" "}
          far better than comma-separated tag lists (like Midjourney uses). Our
          prompts — including every booster you activate — are built as flowing
          paragraphs so Gemini Pro can fully understand context, mood, and scene
          for more accurate, photorealistic, and cohesive results.
        </p>
      </div>
    </div>
  );
}
