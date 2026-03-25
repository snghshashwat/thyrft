"use client";

import { cn } from "@/lib/utils";

type FilterChipsProps = {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
};

export function FilterChips({
  label,
  options,
  selected,
  onToggle,
}: FilterChipsProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => onToggle(option)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                isSelected
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-500",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
