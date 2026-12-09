import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { linkClientAccount } from "@/lib/server-fns";
import { useAuth } from "@/lib/AuthContext";

export default function ClientProfileForm({ onDone }) {
  const { user } = useAuth();
  const link = useServerFn(linkClientAccount);
  const [fullName, setFullName] = useState(user?.full_name || "");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const client = await link({
        data: { fullName, mobile, email: user?.email || "" },
      });
      onDone(client);
    } catch (err) {
      setError(err.message || "Could not save your details.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-6">
      <h2 className="font-heading text-xl font-semibold">One more thing</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        We use your mobile number to match walk-in bookings to your account.
      </p>
      <form onSubmit={submit} className="mt-5 space-y-4">
        <div>
          <Label htmlFor="profile-name">Full name</Label>
          <Input
            id="profile-name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-2 h-11"
            required
          />
        </div>
        <div>
          <Label htmlFor="profile-mobile">Mobile number</Label>
          <Input
            id="profile-mobile"
            inputMode="tel"
            placeholder="09XX XXX XXXX"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="mt-2 h-11"
            required
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button className="w-full rounded-xl" disabled={busy}>
          {busy ? "Saving..." : "Continue to booking"}
        </Button>
      </form>
    </div>
  );
}
