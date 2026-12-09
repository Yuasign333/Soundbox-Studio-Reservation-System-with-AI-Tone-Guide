import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatPeso, todayISO } from "@/lib/studio";

const TYPES = ["Amp", "Guitar", "Bass", "Drums", "Mic", "Keys", "Stand"];

export default function GearManager() {
  const [gear, setGear] = useState([]);
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const page = await base44.entities.GearItem.list({ sort: "name", limit: 200 }).catch(() => ({ items: [] }));
    setGear(page.items || []);
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setError("");
    setForm({ name: "", type: "Amp", quantity: 1, add_on_price: 0, rental_extra: false, active: true, image_url: "" });
  }

  function openEdit(item) {
    setError("");
    setForm({ ...item });
  }

  async function save() {
    setError("");
    const name = String(form.name || "").trim();
    if (!name) return setError("Gear name cannot be empty.");
    if (!(Number(form.add_on_price) >= 0)) return setError("Add-on price cannot be negative.");
    if (!(Number(form.quantity) >= 0)) return setError("Quantity must be zero or more.");
    const duplicate = gear.find(
      (g) => g.id !== form.id && String(g.name).trim().toLowerCase() === name.toLowerCase(),
    );
    if (duplicate) return setError("A gear item with that name already exists.");

    setBusy(true);
    try {
      const quantity = Number(form.quantity);
      if (form.id) {
        const upcoming = await base44.entities.Booking.filter(
          { status: { $in: ["Pending", "Confirmed"] }, date: { $gte: todayISO() } },
          { limit: 200 },
        );
        const peak = (upcoming.items || []).reduce((max, b) => {
          const used = (b.gear_selections || [])
            .filter((l) => l.gear_item_id === form.id)
            .reduce((sum, l) => sum + Number(l.quantity || 0), 0);
          return Math.max(max, used);
        }, 0);
        if (quantity < peak) {
          throw new Error(
            `Upcoming bookings need ${peak} unit${peak === 1 ? "" : "s"} of this item. Cancel or move them first.`,
          );
        }
      }
      const payload = {
        name,
        type: form.type,
        quantity,
        add_on_price: Number(form.add_on_price),
        rental_extra: Boolean(form.rental_extra),
        active: Boolean(form.active),
        image_url: String(form.image_url || "").trim(),
      };
      if (form.id) await base44.entities.GearItem.update(form.id, payload);
      else await base44.entities.GearItem.create(payload);
      setForm(null);
      await load();
      toast.success("Gear saved.");
    } catch (e) {
      setError(e.message || "Could not save this gear item.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="font-heading text-base font-semibold">Gear</h2>
        <Button size="sm" className="rounded-full" onClick={openNew}>
          <Plus className="mr-1.5 h-3.5 w-3.5" /> Add gear
        </Button>
      </div>
      <div className="overflow-x-auto border-t border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5 font-medium">Item</th>
              <th className="px-5 py-2.5 font-medium">Type</th>
              <th className="px-5 py-2.5 font-medium">Qty</th>
              <th className="px-5 py-2.5 font-medium">Add-on</th>
              <th className="px-5 py-2.5 font-medium">Status</th>
              <th className="px-5 py-2.5 font-medium text-right">Edit</th>
            </tr>
          </thead>
          <tbody>
            {gear.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-xs text-muted-foreground">
                  No gear yet.
                </td>
              </tr>
            ) : (
              gear.map((item) => (
                <tr key={item.id} className="border-t border-border/60">
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-3">
                      <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white/[0.05]">
                        {item.image_url ? (
                          <Image src={item.image_url} alt={item.name} className="h-full w-full object-cover" />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center text-[10px] text-muted-foreground">
                            No photo
                          </span>
                        )}
                      </span>
                      <span className="truncate">{item.name}</span>
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{item.type}</td>
                  <td className="px-5 py-3">{item.quantity}</td>
                  <td className="px-5 py-3">
                    {item.rental_extra ? `Extra ${formatPeso(item.add_on_price)}` : "Included"}
                  </td>
                  <td className="px-5 py-3">
                    <span className={item.active ? "text-emerald-400" : "text-muted-foreground"}>
                      {item.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Button size="sm" variant="ghost" className="rounded-full" onClick={() => openEdit(item)}>
                      Edit
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={!!form} onOpenChange={(open) => !open && setForm(null)}>
        <DialogContent className="max-w-sm border-border bg-card">
          <DialogHeader>
            <DialogTitle className="font-heading">{form?.id ? "Edit gear" : "Add gear"}</DialogTitle>
          </DialogHeader>
          {form && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="gear-name">Name</Label>
                <Input
                  id="gear-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 h-11"
                />
              </div>
              <div>
                <Label>Type</Label>
                <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                  <SelectTrigger className="mt-2 h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TYPES.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="gear-qty">Quantity</Label>
                  <Input
                    id="gear-qty"
                    type="number"
                    min="0"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="mt-2 h-11"
                  />
                </div>
                <div>
                  <Label htmlFor="gear-price">Add-on (₱)</Label>
                  <Input
                    id="gear-price"
                    type="number"
                    min="0"
                    value={form.add_on_price}
                    onChange={(e) => setForm({ ...form, add_on_price: e.target.value })}
                    className="mt-2 h-11"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="gear-image">Photo URL</Label>
                <Input
                  id="gear-image"
                  value={form.image_url || ""}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  placeholder="https://..."
                  className="mt-2 h-11"
                />
                {form.image_url && (
                  <Image
                    src={form.image_url}
                    alt={form.name || "Gear photo"}
                    className="mt-2 aspect-[4/3] w-full rounded-lg object-cover"
                  />
                )}
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5">
                <span className="text-sm">Rental extra (charged add-on)</span>
                <Switch
                  checked={Boolean(form.rental_extra)}
                  onCheckedChange={(v) => setForm({ ...form, rental_extra: v })}
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5">
                <span className="text-sm">Active</span>
                <Switch
                  checked={Boolean(form.active)}
                  onCheckedChange={(v) => setForm({ ...form, active: v })}
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button className="w-full rounded-xl" disabled={busy} onClick={save}>
                {busy ? "Saving..." : "Save gear"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
