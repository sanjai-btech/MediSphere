import { useState } from "react";
import { Panel, SectionTitle, StatusDot } from "./Panel";
import { hospitals, networkEdges, edgeColor, statusColor } from "@/lib/medisphere-data";
import { Activity, BedDouble, Brain, Clock, HeartPulse, Hospital } from "lucide-react";

const metrics = [
  { label: "Hospitals Connected", value: "18", sub: "Chennai metro grid", pct: 100, tone: "safe" as const, icon: Hospital },
  { label: "Bed Utilization", value: "82%", sub: "2657 / 3240 occupied", pct: 82, tone: "warning" as const, icon: BedDouble },
  { label: "ICU Utilization", value: "74%", sub: "146 ICU beds free", pct: 74, tone: "warning" as const, icon: Activity },
  { label: "Emergency Cases", value: "126", sub: "+18% vs yesterday", pct: 68, tone: "critical" as const, icon: HeartPulse },
  { label: "Average Waiting Time", value: "12 min", sub: "target < 15 min", pct: 55, tone: "safe" as const, icon: Clock },
  { label: "AI Confidence", value: "97%", sub: "model v4.2 · stable", pct: 97, tone: "safe" as const, icon: Brain },
];

export function NetworkOverview() {
  return (
    <section>
      <SectionTitle index="01" title="Healthcare Network Overview" subtitle="Live regional telemetry · refreshed every 2 seconds" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((m, i) => (
          <Panel key={m.label} className="animate-float" >
            <div style={{ animationDelay: `${i * 90}ms` }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{m.label}</p>
                  <p className="font-display mt-1 text-3xl font-bold text-foreground">{m.value}</p>
                </div>
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl border"
                  style={{ borderColor: statusColor[m.tone], background: `color-mix(in oklab, ${statusColor[m.tone]} 14%, transparent)` }}
                >
                  <m.icon className="h-5 w-5" style={{ color: statusColor[m.tone] }} />
                </div>
              </div>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-background/70">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ width: `${m.pct}%`, background: statusColor[m.tone], boxShadow: `0 0 12px ${statusColor[m.tone]}` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">{m.sub}</p>
            </div>
          </Panel>
        ))}
      </div>
    </section>
  );
}

export function HospitalMap() {
  const [selected, setSelected] = useState<string | null>("apollo");
  const active = hospitals.find((h) => h.id === selected) ?? null;

  return (
    <section>
      <SectionTitle
        index="02"
        title="Interactive Chennai Hospital Map"
        subtitle="Click any marker for live capacity intel"
        right={
          <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5"><StatusDot tone="safe" /> Normal</span>
            <span className="flex items-center gap-1.5"><StatusDot tone="warning" /> Moderate</span>
            <span className="flex items-center gap-1.5"><StatusDot tone="critical" /> Critical</span>
          </div>
        }
      />
      <Panel className="p-0">
        <div className="relative h-[460px] w-full overflow-hidden rounded-2xl">
          <div className="grid-lines absolute inset-0 opacity-40" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M0 68 C 18 60, 30 74, 44 70 S 70 58, 100 64 L100 100 L0 100 Z" fill="color-mix(in oklab, var(--neon) 10%, transparent)" />
            <path d="M8 12 C 26 30, 40 24, 58 40 S 82 54, 96 48" stroke="color-mix(in oklab, var(--neon) 25%, transparent)" strokeWidth="0.4" fill="none" />
            <path d="M4 52 C 30 46, 52 66, 96 58" stroke="color-mix(in oklab, var(--neon) 20%, transparent)" strokeWidth="0.4" fill="none" />
            <path d="M22 4 L28 96" stroke="color-mix(in oklab, var(--neon) 14%, transparent)" strokeWidth="0.3" />
            <path d="M66 2 L60 98" stroke="color-mix(in oklab, var(--neon) 14%, transparent)" strokeWidth="0.3" />
          </svg>

          {hospitals.map((h) => (
            <button
              key={h.id}
              onClick={() => setSelected(h.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              aria-label={h.name}
            >
              <span className="relative grid place-items-center">
                <span
                  className="absolute h-6 w-6 rounded-full"
                  style={{ background: statusColor[h.status], opacity: 0.35, animation: "pulse-ring 2.4s ease-out infinite" }}
                />
                <span
                  className="relative h-3.5 w-3.5 rounded-full border-2 border-background transition-transform hover:scale-125"
                  style={{ background: statusColor[h.status], boxShadow: `0 0 14px ${statusColor[h.status]}` }}
                />
              </span>
              <span className="mt-1 block whitespace-nowrap font-mono text-[10px] text-foreground/80">
                {h.name}
              </span>
            </button>
          ))}

          {active ? (
            <div className="glass animate-rise absolute bottom-4 left-4 w-64 rounded-xl p-4">
              <div className="flex items-center gap-2">
                <StatusDot tone={active.status} />
                <p className="font-display text-sm font-semibold">{active.name}</p>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs">
                <Row label="Available Beds" value={String(active.beds)} />
                <Row label="ICU" value={String(active.icu)} />
                <Row label="Doctors" value={String(active.doctors)} />
                <Row label="Emergency Level" value={active.level} color={statusColor[active.status]} />
              </dl>
            </div>
          ) : null}
        </div>
      </Panel>
    </section>
  );
}

function Row({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-mono font-semibold" style={color ? { color } : undefined}>
        {value}
      </dd>
    </div>
  );
}

export function DigitalTwin() {
  const pos = Object.fromEntries(hospitals.map((h) => [h.id, h]));
  const legend = [
    { c: "var(--safe)", t: "Resource Sharing" },
    { c: "var(--critical)", t: "Hospital Full" },
    { c: "var(--neon)", t: "Patient Redirect" },
  ];

  return (
    <section>
      <SectionTitle index="03" title="Healthcare Digital Twin" subtitle="Live inter-hospital transfer topology" />
      <Panel className="p-0">
        <div className="flex flex-wrap items-center gap-5 border-b border-border/60 px-5 py-3 text-[11px] text-muted-foreground">
          {legend.map((l) => (
            <span key={l.t} className="flex items-center gap-2">
              <span className="h-0.5 w-6 rounded" style={{ background: l.c, boxShadow: `0 0 8px ${l.c}` }} />
              {l.t}
            </span>
          ))}
        </div>
        <div className="relative h-[440px]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <defs>
              {Object.entries(edgeColor).map(([k, c]) => (
                <marker key={k} id={`arrow-${k}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill={c} />
                </marker>
              ))}
            </defs>
            {networkEdges.map((e, i) => {
              const a = pos[e.from];
              const b = pos[e.to];
              const c = edgeColor[e.type];
              if (!a || !b) return null;
              return (
                <g key={i}>
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={c} strokeWidth={0.35} opacity={0.35} />
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={c}
                    strokeWidth={0.5}
                    className="flow-line"
                    markerEnd={`url(#arrow-${e.type})`}
                    style={{ filter: `drop-shadow(0 0 2px ${c})` }}
                  />
                </g>
              );
            })}
          </svg>
          {hospitals.map((h) => (
            <div
              key={h.id}
              className="glass glass-hover absolute -translate-x-1/2 -translate-y-1/2 rounded-xl px-3 py-2 text-center"
              style={{ left: `${h.x}%`, top: `${h.y}%`, borderColor: statusColor[h.status] }}
            >
              <p className="font-display text-[11px] font-semibold">{h.name}</p>
              <p className="font-mono text-[10px]" style={{ color: statusColor[h.status] }}>
                {h.beds} beds · {h.icu} ICU
              </p>
            </div>
          ))}
        </div>
      </Panel>
    </section>
  );
}
