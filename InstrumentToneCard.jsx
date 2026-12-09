import ToneSliders from "@/components/tone/ToneSliders";

// One instrument across the whole setlist: its own blended settings, note and guidance.
export default function InstrumentToneCard({ item, adjusted, onSetting, onReset }) {
  const key = `inst:${item.instrument}`;

  if (item.unavailable) {
    return (
      <div className="glass rounded-2xl p-4">
        <p className="font-heading text-base font-semibold">{item.instrument}</p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          No stored tone rule matches this instrument for the chosen genre yet. The studio admin can add it in
          the tone rules, or pick another genre.
        </p>
      </div>
    );
  }

  const settings = adjusted[key] || item.settings;

  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-heading text-base font-semibold text-foreground">{item.instrument}</p>
          <p className="text-[11px] text-muted-foreground">
            {item.songs.length > 0 ? item.songs.join(", ") : "No songs assigned · genre rule"}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {item.genres.map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] text-primary"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <ToneSliders
          settings={settings}
          recommended={item.settings}
          ranges={item.ranges}
          onChange={(field, value) => onSetting(key, item.settings, field, value)}
          onReset={() => onReset(key)}
        />
      </div>

      {item.toneNote && (
        <p className="mt-2.5 rounded-lg border border-primary/20 bg-primary/[0.06] px-2.5 py-2 text-xs leading-relaxed text-foreground/90">
          {item.toneNote}
        </p>
      )}
      <ul className="mt-2 space-y-1 text-[11px] leading-relaxed text-muted-foreground">
        {item.guidance.map((line) => (
          <li key={line}>· {line}</li>
        ))}
      </ul>

      {item.skippedGenres.length > 0 && (
        <p className="mt-2 text-[11px] text-amber-400">
          {item.skippedGenres.join(", ")} has no stored {item.instrument.toLowerCase()} rule, so it is left out
          of this mix.
        </p>
      )}
    </div>
  );
}
