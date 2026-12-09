import ToneSliders from "@/components/tone/ToneSliders";

// One selected song: its genre, and an independent recommendation per assigned instrument.
export default function SongToneCard({ song, index, adjusted, onSetting, onReset }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-heading text-base font-semibold text-foreground">{song.title}</p>
          <p className="truncate text-xs text-muted-foreground">{song.artist || "Not in the studio song list"}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-primary">{song.genre}</span>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-muted-foreground">
            {song.hasProfile ? "Song profile" : "Genre rule"}
          </span>
        </div>
      </div>

      {song.recommendations.length === 0 && (
        <p className="mt-3 text-xs text-muted-foreground">
          No instrument assigned to this song, so there is no tone to show yet.
        </p>
      )}

      <div className="mt-3 space-y-2.5">
        {song.recommendations.map((rec) => {
          const key = `song:${index}:${rec.instrument}`;
          const settings = adjusted[key] || rec.settings;
          return (
            <div key={rec.instrument} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-foreground">{rec.instrument}</span>
                <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {rec.source === "profile" ? "Song profile" : "Genre fallback"}
                </span>
              </div>

              <div className="mt-2">
                <ToneSliders
                  settings={settings}
                  recommended={rec.settings}
                  ranges={rec.ranges}
                  onChange={(field, value) => onSetting(key, rec.settings, field, value)}
                  onReset={() => onReset(key)}
                />
              </div>

              {rec.toneNote && (
                <p className="mt-2 rounded-lg border border-primary/20 bg-primary/[0.06] px-2.5 py-2 text-xs leading-relaxed text-foreground/90">
                  {rec.toneNote}
                </p>
              )}
              <ul className="mt-2 space-y-1 text-[11px] leading-relaxed text-muted-foreground">
                {rec.guidance.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {song.skipped?.length > 0 && (
        <p className="mt-2 text-[11px] text-amber-400">
          No stored {song.skipped.map((i) => i.toLowerCase()).join(", ")} tone rule for {song.genre}, so that
          instrument is left out of this song.
        </p>
      )}
    </div>
  );
}
