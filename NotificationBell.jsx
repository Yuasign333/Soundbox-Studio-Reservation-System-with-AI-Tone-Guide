import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// Admin-only: new online bookings that need a review. Stored in the database, so unread
// state survives reloads and other devices.
export default function NotificationBell({ userId, className }) {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);

  const refresh = useCallback(
    () =>
      base44.entities.Notification.list({ sort: "-created_date", limit: 20 })
        .then((page) => setItems(page.items || []))
        .catch(() => {}),
    [],
  );

  // Loaded on mount and each time the list is opened: no polling, no live subscription.
  useEffect(() => {
    if (userId) refresh();
  }, [userId, refresh]);

  const unread = items.filter((n) => !n.read).length;

  function openNotification(n) {
    setOpen(false);
    if (!n.read) {
      base44.entities.Notification.update(n.id, { read: true, read_at: new Date().toISOString() }).catch(() => {});
      setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
    }
    navigate({ to: "/admin/bookings", search: { booking: n.booking_id } });
  }

  function markAll() {
    base44.entities.Notification.updateMany({ read: false }, { $set: { read: true } }).catch(() => {});
    setItems((prev) => prev.map((x) => ({ ...x, read: true })));
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) refresh();
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
          className={cn(
            "relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted-foreground transition-colors hover:text-foreground",
            className,
          )}
        >
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 min-w-[18px] rounded-full bg-primary px-1 text-[10px] font-semibold leading-[18px] text-primary-foreground">
              {unread}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border px-3 py-2">
          <p className="text-sm font-medium">Notifications</p>
          {unread > 0 && (
            <button type="button" onClick={markAll} className="text-xs text-primary hover:underline">
              Mark all read
            </button>
          )}
        </div>
        <div className="max-h-80 overflow-y-auto">
          {items.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-muted-foreground">No notifications yet.</p>
          ) : (
            items.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => openNotification(n)}
                className={cn(
                  "block w-full border-b border-border/60 px-3 py-3 text-left transition-colors last:border-0 hover:bg-secondary",
                  n.read ? "text-muted-foreground" : "text-foreground",
                )}
              >
                <p className="text-sm font-medium">{n.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed">{n.message}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {new Date(n.created_date).toLocaleString("en-PH", { timeZone: "Asia/Manila" })}
                </p>
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
