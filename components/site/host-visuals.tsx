import T from "@/components/site/ai-t";

const tile = "h-44 w-full text-brand";

export function ServiceArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 320 160" aria-hidden className={tile} fill="none" stroke="currentColor" strokeWidth={1.5}>
      {name === "Compute" && (<>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${40 + i * 20}H${90 - i * 6}L120 ${60 + i * 10}M320 ${40 + i * 20}H${230 + i * 6}L200 ${60 + i * 10}`} opacity={0.4} />)}
        <rect x="112" y="32" width="96" height="96" rx="16" fill="currentColor" fillOpacity={0.12} />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={130 + (i % 4) * 16} y={50 + Math.floor(i / 4) * 16} width="10" height="10" rx="2" fill="currentColor" stroke="none" opacity={0.3 + ((i * 7) % 10) / 14} />)}
      </>)}
      {name === "VPN" && (<>
        <circle cx="160" cy="80" r="68" fill="currentColor" fillOpacity={0.07} />
        {[20, 44].map((rx) => <ellipse key={rx} cx="160" cy="80" rx={rx} ry="68" opacity={0.4} />)}
        <path d="M92 80H228M102 46H218M102 114H218" opacity={0.3} />
        {["M20 130Q90 0 160 56", "M160 56Q240 0 300 100", "M160 56Q190 160 270 140"].map((d) => <path key={d} d={d} strokeDasharray="4 6" strokeWidth={2} />)}
        {[[20, 130], [160, 56], [300, 100], [270, 140]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="currentColor" />)}
      </>)}
      {name === "Rendering" && Array.from({ length: 50 }, (_, i) => {
        const x = i % 10, y = Math.floor(i / 10), lit = Math.hypot(x - 4.5, (y - 2) * 1.6);
        return <rect key={i} x={50 + x * 22} y={25 + y * 22} width="20" height="20" rx="3" fill="currentColor" stroke="none" opacity={i < 33 ? Math.max(0.12, 1 - lit / 5.5) : 0.06} />;
      })}
      {name === "AI inference" && Array.from({ length: 41 }, (_, i) => {
        const h = 8 + Math.abs(Math.sin(i * 0.55) * Math.sin(i * 0.13 + 1)) * 120;
        return <rect key={i} x={6 + i * 7.6} y={Math.round(80 - h / 2)} width="4" height={Math.round(h)} rx="2" fill="currentColor" stroke="none" opacity={0.35 + (i % 5) / 8} />;
      })}
    </svg>
  );
}

const day = [["Rented", 7, "bg-brand"], ["AI jobs", 3, "bg-foreground"], ["Idle job", 4, "bg-brand/30"], ["Rented", 6, "bg-brand"], ["AI jobs", 4, "bg-foreground"]] as const;

export function DayBar() {
  return (
    <figure className="flex flex-col gap-3">
      <div className="flex h-24 gap-1 sm:h-28">
        {day.map(([label, hours, colour], i) => (
          <div key={i} className="flex min-w-0 flex-col gap-2" style={{ flex: hours }}>
            <span className={`flex-1 rounded-lg ${colour}`} />
            <span className="h-7 text-[11px] leading-tight font-semibold sm:h-auto sm:text-sm"><T>{label}</T></span>
          </div>
        ))}
      </div>
      <figcaption className="text-muted-foreground text-xs"><T>An illustrative day. Real demand varies, and AI jobs are not guaranteed.</T></figcaption>
    </figure>
  );
}
