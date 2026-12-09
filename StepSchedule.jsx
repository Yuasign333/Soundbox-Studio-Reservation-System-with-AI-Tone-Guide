import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SlotGrid from "@/components/booking/SlotGrid";
import { formatPeso, todayISO } from "@/lib/studio";
import { cn } from "@/lib/utils";

export default function StepSchedule({
  rooms,
  bookings,
  roomId,
  setRoomId,
  date,
  setDate,
  hours,
  setHours,
  startHour,
  setStartHour,
}) {
  return (
    <div className="space-y-6">
      <div>
        <Label>Choose room</Label>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {rooms.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => {
                setRoomId(room.id);
                setStartHour(null);
              }}
              className={cn(
                "rounded-xl border p-3 text-left transition-colors",
                roomId === room.id
                  ? "border-primary bg-primary/15"
                  : "border-white/[0.08] bg-white/[0.03] hover:border-primary/40",
              )}
            >
              <p className="text-sm font-medium text-foreground">{room.name}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {room.size} · {formatPeso(room.rate_per_hour)}/hr
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="booking-date">Date</Label>
          <Input
            id="booking-date"
            type="date"
            min={todayISO()}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setStartHour(null);
            }}
            className="mt-2 h-11"
          />
        </div>
        <div>
          <Label>Hours</Label>
          <div className="mt-2 flex gap-2">
            {[1, 2, 3, 4].map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => {
                  setHours(h);
                  setStartHour(null);
                }}
                className={cn(
                  "h-11 flex-1 rounded-xl border text-sm font-medium transition-colors",
                  hours === h
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-white/[0.08] bg-white/[0.03] text-foreground hover:border-primary/40",
                )}
              >
                {h}h
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label>Start time</Label>
          <span className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" /> Available
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/40" /> Taken
            </span>
          </span>
        </div>
        <SlotGrid
          bookings={bookings}
          roomId={roomId}
          hours={hours}
          startHour={startHour}
          onSelect={setStartHour}
        />
      </div>
    </div>
  );
}
