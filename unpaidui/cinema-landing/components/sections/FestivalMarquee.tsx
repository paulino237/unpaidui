"use client";

const FESTIVALS = [
  "FESTIVAL DE CANNES",
  "SUNDANCE INSTITUTE",
  "A24 FILMS",
  "DOLBY VISION",
  "MUBI CURATED",
  "IMAX 70MM",
  "BERLINALE",
  "MOSTRA DE VENISE",
];

export function FestivalMarquee() {
  return (
    <section
      data-theme="dark"
      className="border-y border-foreground/10 bg-background py-24 overflow-hidden"
    >
      <div className="animate-marquee">
        {[...FESTIVALS, ...FESTIVALS].map((item, idx) => (
          <div key={idx} className="inline-flex items-center pr-48">
            <span className="text-mono-sm tracking-[0.2em] text-foreground-muted whitespace-nowrap">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
