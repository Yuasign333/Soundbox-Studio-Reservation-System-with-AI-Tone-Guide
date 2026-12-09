import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Instruments", "Setlist", "Tone & gear"];

// Progress rail for the Tone Guide: where the client is in the three-step flow.
export default function StepRail({ current }) {
  return (
    <ol className="flex flex-wrap items-center gap-1.5">
      {STEPS.map((label, index) => {
        const step = index + 1;
        const done = step < current;
        const active = step === current;
        return (
          <li
            key={label}
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors",
              active
                ? "border-primary/50 bg-primary/10 text-primary"
                : done
                  ? "border-white/10 bg-white/[0.04] text-foreground/70"
                  : "border-white/[0.06] text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "flex h-4 w-4 items-center justify-center rounded-full border text-[9px]",
                active ? "border-primary text-primary" : "border-current",
              )}
            >
              {done ? <Check className="h-2.5 w-2.5" /> : step}
            </span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}
