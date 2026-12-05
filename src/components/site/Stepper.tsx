import { Minus, Plus } from "lucide-react";

type Props = { id: string; value: number; min: number; max?: number; onChange: (v: number) => void; label: string };

/** Traveller quantity selector with large touch targets. */
export function Stepper({ id, value, min, max = 50, onChange, label }: Props) {
  return (
    <div className="flex h-12 items-center justify-between rounded-md border border-input bg-background">
      <button
        type="button"
        aria-label={`Fewer ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="inline-flex size-12 items-center justify-center rounded-l-md hover:bg-accent disabled:opacity-40"
      >
        <Minus className="size-4" />
      </button>
      <output id={id} aria-live="polite" className="min-w-8 text-center text-base font-medium">
        {value}
      </output>
      <button
        type="button"
        aria-label={`More ${label}`}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="inline-flex size-12 items-center justify-center rounded-r-md hover:bg-accent disabled:opacity-40"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
