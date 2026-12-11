"use client";

interface SegmentedProps<T extends string> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex gap-1.5 overflow-x-auto">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
          className="min-h-11 shrink-0 rounded-full border border-line bg-card px-3.5 text-sm font-semibold aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}