import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { recordPayment } from "@/lib/server-fns";
import { PAYMENT_METHODS, formatPeso } from "@/lib/studio";

export default function RecordPaymentDialog({ booking, open, onOpenChange, onDone }) {
  const save = useServerFn(recordPayment);
  const [amount, setAmount] = useState(String(booking?.total_price || ""));
  const [method, setMethod] = useState("Cash");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const needsReference = method !== "Cash";

  async function submit() {
    setError("");
    if (needsReference && !reference.trim()) {
      setError(`Enter the ${method} reference number.`);
      return;
    }
    setBusy(true);
    try {
      await save({
        data: { bookingId: booking.id, amount: Number(amount), method, reference },
      });
      onOpenChange(false);
      onDone();
    } catch (e) {
      setError(e.message || "Could not record the payment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm border-border bg-card">
        <DialogHeader>
          <DialogTitle className="font-heading">Record payment</DialogTitle>
          <DialogDescription>
            {booking?.client_name} · {booking?.room_name} · total {formatPeso(booking?.total_price)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="payment-amount">Amount received (₱)</Label>
            <Input
              id="payment-amount"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-2 h-11"
            />
          </div>
          <div>
            <Label>Method</Label>
            <Select value={method} onValueChange={setMethod}>
              <SelectTrigger className="mt-2 h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_METHODS.map((m) => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="payment-reference">
              Reference number{needsReference ? "" : " (optional)"}
            </Label>
            <Input
              id="payment-reference"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder={needsReference ? `${method} reference` : "Optional for cash"}
              className="mt-2 h-11"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button
            className="w-full rounded-xl"
            disabled={busy || !(Number(amount) > 0)}
            onClick={submit}
          >
            {busy ? "Saving..." : "Save payment"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
