interface Props {
  pct: number;
  muted?: boolean;
}

/** 20-segment progress bar; the percentage itself is shown as text next to it. */
export function Segments({ pct, muted = false }: Props) {
  const filled = Math.round(pct / 5);
  return (
    <div className="grid grid-cols-20 gap-0.5" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} className="h-2.5 bg-line">
          {i < filled && (
            <span
              className={`anim-grow-x block h-full ${muted ? "bg-[#bdbdb8]" : "bg-ink"}`}
              style={{ animationDelay: `${250 + i * 25}ms` }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
