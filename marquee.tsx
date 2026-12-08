const phrases = ["ROSE SCARF", "SUDANESE ELEGANCE", "PREMIUM QUALITY", "TIMELESS BEAUTY"];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {phrases.map((p) => (
        <span key={p} className="flex items-center">
          <span
            dir="ltr"
            className="brand-script whitespace-nowrap px-10 text-xl tracking-[0.25em] text-gold md:text-2xl"
          >
            {p}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-gold/80" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="marquee-paused overflow-hidden border-y border-gold/40 bg-charcoal py-5"
    >
      <div className="animate-marquee flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
