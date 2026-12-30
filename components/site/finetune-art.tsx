import MiningGpuModel from "@/components/site/mining-gpu-model";

// Data blocks stream into the GPU and an adapter comes out.
export function Pipeline() {
  const inputs = [70, 140, 210, 280].map((y) => `M70 ${y}C140 ${y} 130 200 200 200`);
  return (
    <div aria-hidden className="relative aspect-[3/2] w-full">
      <svg viewBox="0 0 600 400" className="text-brand absolute inset-0 size-full" fill="none" stroke="currentColor">
        {inputs.map((d, i) => (
          <g key={d}>
            <path d={d} opacity=".25" />
            <rect x="-5" y="-5" width="10" height="10" rx="2" fill="currentColor" stroke="none">
              <animateMotion path={d} dur="2.4s" begin={`${-i * 0.6}s`} repeatCount="indefinite" />
            </rect>
            <rect x="20" y={52 + i * 70} width="50" height="36" rx="8" opacity=".6" />
            <path d={`M30 ${64 + i * 70}h30M30 ${76 + i * 70}h20`} opacity=".6" />
          </g>
        ))}
        <ellipse cx="300" cy="300" rx="130" ry="30" opacity=".35" strokeDasharray="3 7" />
        <path d="M400 200H500" opacity=".25" />
        <circle r="5" fill="currentColor"><animateMotion path="M400 200H500" dur="1.2s" repeatCount="indefinite" /></circle>
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={502 + (i % 4) * 22} y={158 + Math.floor(i / 4) * 22} width="18" height="18" rx="4" fill="currentColor" stroke="none">
            <animate attributeName="opacity" values=".12;1;.45" dur="3.2s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
          </rect>
        ))}
      </svg>
      {/* The card is about twice as wide as tall, so zoom out to fit this narrow slot. */}
      <div className="absolute inset-y-[12%] left-[24%] w-[52%]"><MiningGpuModel zoom={0.72} /></div>
    </div>
  );
}

// Which weights each method trains: lit cells change, dim cells stay frozen.
export function Weights({ method }: { method: number }) {
  return (
    <svg viewBox="0 0 248 130" aria-hidden className="text-brand w-full" fill="currentColor">
      {Array.from({ length: 60 }, (_, i) => {
        const x = i % 10;
        const lit = method === 2;
        return (
          <rect key={i} x={x * (method === 1 ? 14 : 20)} y={Math.floor(i / 10) * 22} width={method === 1 ? 11 : 17} height="17" rx="3" opacity={lit ? 0.9 : 0.14}>
            {lit && <animate attributeName="opacity" values=".35;1;.35" dur="2.5s" begin={`${(i % 7) * 0.25}s`} repeatCount="indefinite" />}
          </rect>
        );
      })}
      {method < 2 &&
        Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={(method === 1 ? 160 : 208) + (i % 2) * 20} y={Math.floor(i / 2) * 22} width="17" height="17" rx="3">
            <animate attributeName="opacity" values=".35;1;.35" dur="2.5s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
          </rect>
        ))}
    </svg>
  );
}

// One cell per 8 GB, on a shared 96 GB scale so cards compare at a glance.
export function Memory({ gb }: { gb: number }) {
  return (
    <div aria-hidden className="grid grid-cols-12 gap-1">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className={`h-8 rounded-sm ${i < gb / 8 ? "bg-brand" : "bg-foreground/10"}`} />
      ))}
    </div>
  );
}
