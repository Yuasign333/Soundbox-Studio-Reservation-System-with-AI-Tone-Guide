import { Checkbox } from "@/components/ui/checkbox";
import ZoomImage from "@/components/ZoomImage";
import { Minus, Plus } from "lucide-react";
import { formatPeso, GEAR_IMAGES } from "@/lib/studio";
import { gearLeft } from "@/lib/booking-logic";
import { cn } from "@/lib/utils";

export default function GearSelector({ gear, bookings, startHour, hours, selected, onChange, excludeId }) {
  return (
    <div className="space-y-2">
      {gear.map((item) => {
        const left = gearLeft(bookings, item, startHour, hours, excludeId);
        const qty = selected[item.id] || 0;
        const out = left <= 0;
        return (
          <div
            key={item.id}
            className={cn(
              "flex items-center gap-3 rounded-xl border px-3 py-2.5",
              out ? "border-white/[0.05] bg-white/[0.02] opacity-60" : "glass-soft",
            )}
          >
            <ZoomImage
              src={item.image_url || GEAR_IMAGES[item.type] || GEAR_IMAGES.Stand}
              alt={item.name}
              wrapClassName="h-11 w-11 shrink-0 rounded-lg bg-white/[0.05]"
              className="h-full w-full object-cover"
            />
            <Checkbox
              id={`gear-${item.id}`}
              checked={qty > 0}
              disabled={out}
              onCheckedChange={(checked) => onChange(item.id, checked ? 1 : 0)}
            />
            <label htmlFor={`gear-${item.id}`} className="flex-1 cursor-pointer">
              <span className="block text-sm text-foreground">{item.name}</span>
              <span className="block text-xs text-muted-foreground">
                {out ? "Not in stock for this slot" : `${left} of ${item.quantity} left`}
              </span>
            </label>
            <span className="text-sm text-primary">
              {item.rental_extra ? `+${formatPeso(item.add_on_price)}` : "Included"}
            </span>
            {qty > 0 && (
              <span className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Fewer"
                  onClick={() => onChange(item.id, Math.max(0, qty - 1))}
                  className="flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-4 text-center text-xs text-foreground">{qty}</span>
                <button
                  type="button"
                  aria-label="More"
                  disabled={qty >= left}
                  onClick={() => onChange(item.id, Math.min(left, qty + 1))}
                  className="flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground disabled:opacity-40"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
