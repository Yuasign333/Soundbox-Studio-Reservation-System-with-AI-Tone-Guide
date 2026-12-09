import { Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import { INSTRUMENTS, INSTRUMENT_BLURBS, INSTRUMENT_IMAGES } from "@/lib/studio";
import { cn } from "@/lib/utils";

// Image-based instrument cards. One or several instruments can be active at once.
export default function InstrumentPicker({ value, onChange }) {
  const toggle = (name) =>
    onChange(value.includes(name) ? value.filter((item) => item !== name) : [...value, name]);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {INSTRUMENTS.map((name) => {
        const active = value.includes(name);
        return (
          <button
            key={name}
            type="button"
            aria-pressed={active}
            onClick={() => toggle(name)}
            className={cn(
              "group relative overflow-hidden rounded-2xl border text-left transition-all duration-300",
              active
                ? "border-primary shadow-[0_18px_40px_-24px_hsl(var(--primary)/0.9)] ring-2 ring-primary/40"
                : "border-white/[0.08] hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_18px_36px_-28px_rgba(0,0,0,0.9)]",
            )}
          >
            <Image
              src={INSTRUMENT_IMAGES[name]}
              alt={`${name} at Soundbox Studio`}
              className={cn(
                "aspect-[4/3] w-full transition-transform duration-500",
                active ? "scale-[1.04]" : "group-hover:scale-[1.04]",
              )}
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <span
              className={cn(
                "absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300",
                active
                  ? "scale-100 border-primary bg-primary text-primary-foreground opacity-100"
                  : "scale-75 border-white/40 text-transparent opacity-0 group-hover:opacity-100",
              )}
            >
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="absolute inset-x-0 bottom-0 px-2.5 py-2">
              <span className="block text-sm font-medium text-white drop-shadow">{name}</span>
              <span className="mt-0.5 hidden text-[10px] leading-snug text-white/70 sm:block">
                {INSTRUMENT_BLURBS[name]}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
