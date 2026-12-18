export function Logo({ light = false }: { light?: boolean }) {
  const ink = light ? "text-cream-50" : "text-teal-950";
  return (
    <span className={`inline-flex items-center gap-2.5 ${ink}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
        <path d="M8 24c5-1.5 9-5 12-11 3 6 7 9.5 12 11" fill="none" stroke="#b8955a" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M11 28.5c3 .8 6 .8 9 0s6-.8 9 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="font-serif text-2xl font-semibold tracking-wide">Karaflys</span>
    </span>
  );
}
