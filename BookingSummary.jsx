import { CalendarDays, Clock } from "lucide-react";
import { formatDate, formatPeso, slotLabel } from "@/lib/studio";

export default function BookingSummary({ room, date, startHour, hours, lines, total, children }) {
  const endHour = startHour != null ? Number(startHour) + Number(hours || 0) : null;
  return (
    <aside className="glass h-fit rounded-2xl p-5 lg:sticky lg:top-20">
      <h3 className="font-heading text-base font-semibold">Booking Summary</h3>
      <div className="mt-3 h-px w-10 bg-primary" />

      <div className="mt-4 space-y-1">
        <p className="text-sm font-medium text-foreground">{room?.name || "Choose a room"}</p>
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="h-3.5 w-3.5 text-primary" />
          {date ? formatDate(date) : "No date yet"}
        </p>
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-primary" />
          {startHour != null
            ? `${slotLabel(startHour)} – ${slotLabel(endHour)} · ${hours} hr${hours > 1 ? "s" : ""}`
            : "No time yet"}
        </p>
      </div>

      {lines.length > 0 && (
        <div className="mt-4 space-y-1.5 border-t border-border/70 pt-4">
          {lines.map((line) => (
            <div key={line.gear_item_id} className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                {line.name} × {line.quantity}
              </span>
              <span className="text-foreground">{formatPeso(line.unit_price * line.quantity)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-end justify-between border-t border-border/70 pt-4">
        <span className="text-sm text-muted-foreground">Total</span>
        <span className="font-heading text-2xl font-semibold text-primary">{formatPeso(total)}</span>
      </div>

      <div className="mt-5">{children}</div>
    </aside>
  );
}
