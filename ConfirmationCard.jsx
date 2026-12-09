import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatusChip from "@/components/StatusChip";
import ToneSetupSummary from "@/components/booking/ToneSetupSummary";
import { formatDate, formatPeso, formatTime } from "@/lib/studio";

export default function ConfirmationCard({ booking, walkIn, onNew, onRecordPayment }) {
  return (
    <div className="glass mx-auto max-w-xl rounded-2xl p-7 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/12">
        <CheckCircle2 className="h-6 w-6 text-primary" />
      </span>
      <h2 className="mt-4 font-heading text-2xl font-semibold">
        {walkIn ? "Walk-in booking saved" : "Booking received"}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {walkIn
          ? "Saved as Confirmed. Record the payment to close this one out."
          : "Payment is made outside the system (GCash, bank transfer or cash). The studio will confirm your booking once your payment is verified."}
      </p>

      <div className="glass-soft mt-6 space-y-2 rounded-xl p-4 text-left text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Room</span>
          <span>{booking.room_name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Date</span>
          <span>{formatDate(booking.date)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Time</span>
          <span>
            {formatTime(`${String(booking.start_hour).padStart(2, "0")}:00`)} · {booking.hours} hr
            {booking.hours > 1 ? "s" : ""}
          </span>
        </div>
        {(booking.gear_selections || []).length > 0 && (
          <div className="flex items-start justify-between gap-4">
            <span className="text-muted-foreground">Gear</span>
            <span className="text-right">
              {booking.gear_selections.map((g) => `${g.name} × ${g.quantity}`).join(", ")}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Total</span>
          <span className="text-primary">{formatPeso(booking.total_price)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Status</span>
          <StatusChip status={booking.status} />
        </div>
      </div>

      {booking.tone_setup && (
        <div className="mt-4">
          <ToneSetupSummary tone={booking.tone_setup} />
        </div>
      )}

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        {walkIn ? (
          <>
            {onRecordPayment && (
              <Button className="flex-1 rounded-full" onClick={onRecordPayment}>
                Record payment
              </Button>
            )}
            <Button variant="outline" className="flex-1 rounded-full" onClick={onNew}>
              New walk-in booking
            </Button>
          </>
        ) : (
          <>
            <Button asChild className="flex-1 rounded-full">
              <Link to="/my-bookings">View my bookings</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 rounded-full">
              <Link to="/">Done</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
