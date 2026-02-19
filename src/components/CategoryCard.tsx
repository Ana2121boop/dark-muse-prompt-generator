import { cn } from "@/utils/cn";
import type { Category } from "@/data/promptData";

type Props = {
  category: Category;
  selected: string | null;
  onSelect: (categoryId: string, optionId: string) => void;
};

export function CategoryCard({ category, selected, onSelect }: Props) {
  return (
    <div className="space-y-3">
      {/* Category header */}
      <div className="flex items-center gap-2">
        <span className="text-xl">{category.emoji}</span>
        <h3 className="text-sm font-black text-zinc-200 uppercase tracking-wider">
          {category.label}
        </h3>
        {selected && (
          <span className="ml-auto text-xs bg-violet-500/20 text-violet-300 border border-violet-500/25 px-2.5 py-0.5 rounded-full font-semibold">
            ✓ Selected
          </span>
        )}
      </div>

      {/* Options grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {category.options.map((option) => {
          const isSelected = selected === option.id;
          return (
            <button
              key={option.id}
              onClick={() =>
                onSelect(category.id, isSelected ? "" : option.id)
              }
              className={cn(
                "relative text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 border group overflow-hidden",
                isSelected
                  ? "bg-gradient-to-br from-violet-600/40 to-fuchsia-600/30 border-violet-400/50 text-white shadow-lg shadow-violet-500/10"
                  : "bg-white/4 border-white/8 text-zinc-400 hover:bg-white/8 hover:text-zinc-200 hover:border-white/15"
              )}
            >
              {/* Selection dot */}
              {isSelected && (
                <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-violet-400" />
              )}
              {/* Hover shimmer */}
              {!isSelected && (
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 to-fuchsia-600/0 group-hover:from-violet-600/8 group-hover:to-fuchsia-600/5 transition-all duration-300 rounded-xl" />
              )}
              <span className="relative z-10 leading-snug">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
