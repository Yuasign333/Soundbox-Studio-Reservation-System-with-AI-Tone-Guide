import { Sparkles } from "lucide-react";

const knobs = (s) => `Gain ${s.gain} · Reverb ${s.reverb} · Delay ${s.delay} · EQ ${s.eq}`;

// The Tone Guide choices kept with a booking, shown on the review and confirmation steps.
export default function ToneSetupSummary({ tone }) {
  if (!tone) return null;
  const songs = (tone.songs || []).filter((song) => (song.parts || []).length > 0);
  const instruments = tone.instruments || [];

  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-left">
      <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
        <Sparkles className="h-3.5 w-3.5" /> Tone Guide
      </p>
      {tone.genre && <p className="mt-1 text-[11px] text-muted-foreground">Primary genre · {tone.genre}</p>}
      <ul className="mt-2 space-y-1.5 text-xs">
        {songs.length > 0
          ? songs.map((song, index) => (
              <li key={`${song.title}-${index}`}>
                <span className="text-foreground">{song.title}</span>
                {song.genre ? <span className="text-muted-foreground"> · {song.genre}</span> : null}
                {song.parts.map((part) => (
                  <span key={part.instrument} className="block pl-2 text-[11px] text-muted-foreground">
                    {part.instrument}: {knobs(part)}
                  </span>
                ))}
              </li>
            ))
          : instruments.map((item) => (
              <li key={item.instrument} className="text-[11px] text-muted-foreground">
                {item.instrument}: {knobs(item)}
              </li>
            ))}
      </ul>
    </div>
  );
}
