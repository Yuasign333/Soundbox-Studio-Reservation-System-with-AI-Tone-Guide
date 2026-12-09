import { SLOT_HOURS, slotLabel } from "@/lib/studio";
import { isRangeFree } from "@/lib/booking-logic";
import { cn } from "@/lib/utils";

export default function SlotGrid({ bookings = [], roomId, hours = 1, startHour, onSelect, excludeId }) {
  return (
    <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
      {SLOT_HOURS.map((hour) => {
        const free = roomId ? isRangeFree(bookings, roomId, hour, hours, excludeId) : true;
        const active = startHour === hour;
        return (
          <button
            key={hour}
            type="button"
            disabled={!free}
            onClick={() => onSelect(hour)}
            className={cn(
              "rounded-xl border px-2 py-2.5 text-xs font-medium transition-colors",
              active
                ? "border-primary bg-primary text-primary-foreground"
                : free
                  ? "border-white/[0.08] bg-white/[0.04] text-foreground hover:border-primary/60"
                  : "cursor-not-allowed border-white/[0.04] bg-white/[0.015] text-muted-foreground/35",
            )}
          >
            {slotLabel(hour)}
          </button>
        );
      })}
    </div>
  );
}
