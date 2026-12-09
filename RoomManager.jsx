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

const SIZES = ["Small", "Medium", "Large"];

export default function RoomManager() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const page = await base44.entities.Room.list({ sort: "name", limit: 50 }).catch(() => ({ items: [] }));
    setRooms(page.items || []);
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setError("");
    setForm({ name: "", size: "Small", rate_per_hour: 250, active: true, image_url: "" });
  }

  function openEdit(room) {
    setError("");
    setForm({ ...room });
  }

  async function save() {
    setError("");
    const name = String(form.name || "").trim();
    if (!name) return setError("Room name cannot be empty.");
    if (!(Number(form.rate_per_hour) > 0)) return setError("Rate per hour must be greater than zero.");
    const duplicate = rooms.find(
      (r) => r.id !== form.id && String(r.name).trim().toLowerCase() === name.toLowerCase(),
    );
    if (duplicate) return setError("A room with that name already exists.");

    setBusy(true);
    try {
      if (form.id && form.active === false) {
        const upcoming = await base44.entities.Booking.filter(
          {
            room_id: form.id,
            status: { $in: ["Pending", "Confirmed"] },
            date: { $gte: todayISO() },
          },
          { limit: 100 },
        );
        if ((upcoming.items || []).length) {
          throw new Error("This room has upcoming bookings. Move or cancel them before deactivating.");
        }
      }
      const payload = {
        name,
        size: form.size,
        rate_per_hour: Number(form.rate_per_hour),
        active: Boolean(form.active),
        image_url: String(form.image_url || "").trim(),
      };
      if (form.id) await base44.entities.Room.update(form.id, payload);
      else await base44.entities.Room.create(payload);
      setForm(null);
      await load();
      toast.success("Room saved.");
    } catch (e) {
      setError(e.message || "Could not save the room.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="font-heading text-base font-semibold">Rooms</h2>
        <Button size="sm" className="rounded-full" onClick={openNew}>
          <Plus className="mr-1.5 h-3.5 w-3.5" /> Add room
        </Button>
      </div>
      <div className="overflow-x-auto border-t border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5 font-medium">Name</th>
              <th className="px-5 py-2.5 font-medium">Size</th>
              <th className="px-5 py-2.5 font-medium">Rate</th>
              <th className="px-5 py-2.5 font-medium">Status</th>
              <th className="px-5 py-2.5 font-medium text-right">Edit</th>
            </tr>
          </thead>
          <tbody>
            {rooms.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-xs text-muted-foreground">
                  No rooms yet.
                </td>
              </tr>
            ) : (
              rooms.map((room) => (
                <tr key={room.id} className="border-t border-border/60">
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-3">
                      <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white/[0.05]">
                        {room.image_url ? (
                          <Image src={room.image_url} alt={room.name} className="h-full w-full object-cover" />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center text-[10px] text-muted-foreground">
                            No photo
                          </span>
                        )}
                      </span>
                      <span className="truncate">{room.name}</span>
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{room.size}</td>
                  <td className="px-5 py-3">{formatPeso(room.rate_per_hour)}/hr</td>
                  <td className="px-5 py-3">
                    <span className={room.active ? "text-emerald-400" : "text-muted-foreground"}>
                      {room.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Button size="sm" variant="ghost" className="rounded-full" onClick={() => openEdit(room)}>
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
            <DialogTitle className="font-heading">{form?.id ? "Edit room" : "Add room"}</DialogTitle>
          </DialogHeader>
          {form && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="room-name">Name</Label>
                <Input
                  id="room-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 h-11"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Size</Label>
                  <Select value={form.size} onValueChange={(v) => setForm({ ...form, size: v })}>
                    <SelectTrigger className="mt-2 h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SIZES.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="room-rate">Rate / hr (₱)</Label>
                  <Input
                    id="room-rate"
                    type="number"
                    min="1"
                    value={form.rate_per_hour}
                    onChange={(e) => setForm({ ...form, rate_per_hour: e.target.value })}
                    className="mt-2 h-11"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="room-image">Photo URL</Label>
                <Input
                  id="room-image"
                  value={form.image_url || ""}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  placeholder="https://..."
                  className="mt-2 h-11"
                />
                {form.image_url && (
                  <Image
                    src={form.image_url}
                    alt={form.name || "Room photo"}
                    className="mt-2 aspect-[4/3] w-full rounded-lg object-cover"
                  />
                )}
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
                {busy ? "Saving..." : "Save room"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
