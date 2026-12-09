import { RotateCcw } from "lucide-react";
import ToneKnob from "@/components/tone/ToneKnob";

const ROWS = [
  ["gain", "Gain"],
  ["reverb", "Reverb"],
  ["delay", "Delay"],
  ["eq", "EQ (Mids)"],
];

// Knobs start at the recommendation and can be experimented with, always inside the stored ranges.
export default function ToneSliders({ settings, recommended, ranges, onChange, onReset }) {
  const dirty = ROWS.some(([key]) => Number(settings[key]) !== Number(recommended[key]));

  return (
    <div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-4 rounded-2xl border border-white/[0.06] bg-black/20 p-3 sm:grid-cols-4">
        {ROWS.map(([key, label]) => (
          <ToneKnob
            key={key}
            label={label}
            value={Number(settings[key])}
            recommended={Number(recommended[key])}
            min={Number(ranges?.[key]?.min ?? 1)}
            max={Number(ranges?.[key]?.max ?? 10)}
            onChange={(v) => onChange(key, v)}
          />
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-[11px] text-muted-foreground">
          {dirty ? "Adjusted · drag a knob or use arrow keys" : "Matches the recommendation · drag a knob to experiment"}
        </span>
        <button
          type="button"
          onClick={onReset}
          disabled={!dirty}
          className="flex items-center gap-1 text-[11px] text-primary transition-opacity disabled:opacity-40"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>
    </div>
  );
}
