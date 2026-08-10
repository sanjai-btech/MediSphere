import { useEffect, useRef, useState } from "react";
import { Panel, Ring, SectionTitle } from "./Panel";
import { hospitals, statusColor, timeline } from "@/lib/medisphere-data";
import { Bot, Check, Sparkles } from "lucide-react";

const phrases = [
  "Analyzing Regional Healthcare...",
  "Scanning 18 hospital nodes...",
  "Optimizing patient distribution...",
];

function useTyping() {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const target = phrases[idx % phrases.length] ?? "";
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setText(target.slice(0, i));
      if (i >= target.length) {
        clearInterval(id);
        setTimeout(() => setIdx((v) => v + 1), 1600);
      }
    }, 45);
    return () => clearInterval(id);
  }, [idx]);
  return text;
}

export function AiRecommendation() {
  const typed = useTyping();
  const reasons = ["ICU Beds Available", "Trauma Team Ready", "Blood Available", "5 Minutes Away"];

  return (
    <section>
      <SectionTitle index="04" title="AI Recommendation Panel" subtitle="MediSphere reasoning engine · streaming" />
      <Panel glow>
        <div className="flex items-center gap-3 border-b border-border/60 pb-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl border border-primary/40 bg-primary/10">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-display text-sm font-semibold">AI Assistant</p>
            <p className="font-mono text-[11px] text-muted-foreground">
              {typed}
              <span className="caret text-primary">▌</span>
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-critical/40 bg-critical/10 p-4">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Current Situation</p>
            <p className="mt-2 text-sm text-foreground">Apollo Hospital ICU reached</p>
            <p className="font-display text-3xl font-bold" style={{ color: "var(--critical)" }}>96%</p>
            <p className="mt-2 text-xs text-muted-foreground">Overflow risk in 11 minutes</p>
          </div>

          <div className="rounded-xl border border-primary/40 bg-primary/10 p-4">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">AI Recommendation</p>
            <p className="mt-2 text-sm text-foreground">Redirect</p>
            <p className="font-display text-3xl font-bold neon-text">18 Patients</p>
            <p className="mt-2 text-xs text-muted-foreground">Destination · <span className="text-foreground">Kauvery Hospital</span></p>
          </div>

          <div className="rounded-xl border border-safe/40 bg-safe/10 p-4">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Reason</p>
            <ul className="mt-2 space-y-1.5 text-xs">
              {reasons.map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5" style={{ color: "var(--safe)" }} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 rounded-xl border border-border/60 bg-background/40 px-4 py-3">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Confidence</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-background/70">
            <div className="h-full rounded-full" style={{ width: "97%", background: "var(--neon)", boxShadow: "0 0 14px var(--neon)" }} />
          </div>
          <span className="font-display text-lg font-bold neon-text">97%</span>
        </div>
      </Panel>
    </section>
  );
}

type NetNode = { id: string; name: string; x: number; y: number };
type NetEdge = { source: string; target: string; value: number };

const networkNodes: NetNode[] = [
  { id: "apollo", name: "Apollo", x: 110, y: 200 },
  { id: "kauvery", name: "Kauvery", x: 340, y: 80 },
  { id: "sims", name: "SIMS", x: 570, y: 140 },
  { id: "govt", name: "Govt Hosp.", x: 570, y: 300 },
  { id: "mgm", name: "MGM", x: 340, y: 320 },
];

const networkEdges: NetEdge[] = [
  { source: "apollo", target: "kauvery", value: 18 },
  { source: "kauvery", target: "sims", value: 6 },
  { source: "sims", target: "govt", value: 4 },
  { source: "apollo", target: "mgm", value: 7 },
  { source: "mgm", target: "govt", value: 5 },
];

function edgePath(from: NetNode, to: NetNode) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const mx = (from.x + to.x) / 2 + dy * 0.15;
  const my = (from.y + to.y) / 2 - dx * 0.15;
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

function NetworkEdge({ from, to, value }: { from: NetNode; to: NetNode; value: number }) {
  const pathRef = useRef<SVGPathElement>(null);
  const particleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const particleCount = Math.max(2, Math.round(value / 4));
  const d = edgePath(from, to);
  const speed = 5200 - value * 130;

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const path = pathRef.current;
      if (path) {
        const length = path.getTotalLength();
        particleRefs.current.forEach((circle, i) => {
          if (!circle) return;
          const offset = (((now - start) / speed) + i / particleCount) % 1;
          const pt = path.getPointAtLength(offset * length);
          circle.setAttribute("cx", String(pt.x));
          circle.setAttribute("cy", String(pt.y));
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, particleCount]);

  return (
    <g>
      <path d={d} fill="none" stroke="var(--neon)" strokeOpacity={0.12} strokeWidth={Math.max(3, value / 2.5)} />
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="var(--neon)"
        strokeOpacity={0.5}
        strokeWidth={1.4}
        strokeDasharray="3 7"
        filter="url(#edge-glow)"
        className="net-dash"
      />
      {Array.from({ length: particleCount }).map((_, i) => (
        <circle
          key={i}
          ref={(el) => (particleRefs.current[i] = el)}
          r={2.6}
          fill="var(--neon)"
          style={{ filter: "drop-shadow(0 0 6px var(--neon))" }}
        />
      ))}
    </g>
  );
}

function NetworkNodeDot({ node, patients }: { node: NetNode; patients: number }) {
  return (
    <g transform={`translate(${node.x}, ${node.y})`}>
      <circle r={30} fill="none" stroke="var(--primary)" strokeOpacity={0.3} strokeWidth={1} className="net-pulse" />
      <circle r={24} fill="var(--background)" stroke="var(--primary)" strokeWidth={1.5} fillOpacity={0.85} />
      <text textAnchor="middle" dy={-2} fontSize={10} fontWeight={700} fill="var(--foreground)">
        {node.name}
      </text>
      <text textAnchor="middle" dy={12} fontSize={9} fill="var(--neon)" fontFamily="monospace">
        {patients}
      </text>
    </g>
  );
}

export function ResourceFlow() {
  const byId = Object.fromEntries(networkNodes.map((n) => [n.id, n]));
  const patientsAt = (id: string) =>
    networkEdges.reduce((sum, e) => sum + (e.source === id || e.target === id ? e.value : 0), 0);

  return (
    <section>
      <SectionTitle index="05" title="Resource Flow Network" subtitle="Live patient redistribution graph" />
      <Panel>
        <div className="h-[340px] w-full">
          <svg viewBox="0 0 680 380" className="h-full w-full">
            <defs>
              <filter id="edge-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {networkEdges.map((e, i) => (
              <NetworkEdge key={i} from={byId[e.source]} to={byId[e.target]} value={e.value} />
            ))}
            {networkNodes.map((n) => (
              <NetworkNodeDot key={n.id} node={n} patients={patientsAt(n.id)} />
            ))}
          </svg>
        </div>
        <p className="mt-2 text-center font-mono text-[11px] text-muted-foreground">
          Apollo → Kauvery → SIMS → Govt Hospital · Apollo → MGM → Govt Hospital
        </p>
        <style>{`
          .net-dash { animation: net-dash-move 1.2s linear infinite; }
          @keyframes net-dash-move { to { stroke-dashoffset: -20; } }
          .net-pulse { animation: net-pulse-anim 2.4s ease-out infinite; transform-origin: center; }
          @keyframes net-pulse-anim {
            0% { r: 24px; opacity: 0.5; }
            100% { r: 38px; opacity: 0; }
          }
        `}</style>
      </Panel>
    </section>
  );
}

export function EmergencyTimeline() {
  return (
    <section>
      <SectionTitle index="06" title="Emergency Timeline" subtitle="Incident #CHN-2261 · OMR corridor" />
      <Panel>
        <ol className="relative ml-3 border-l border-border/70 pl-6">
          {timeline.map((t, i) => (
            <li key={t.time} className="animate-rise relative pb-6 last:pb-0" style={{ animationDelay: `${i * 120}ms` }}>
              <span
                className="absolute -left-[31px] top-1 grid h-3.5 w-3.5 place-items-center rounded-full border-2 border-background"
                style={{ background: statusColor[t.tone], boxShadow: `0 0 12px ${statusColor[t.tone]}` }}
              />
              <div className="glass-hover rounded-xl border border-border/60 bg-background/40 p-3">
                <p className="font-mono text-[11px]" style={{ color: statusColor[t.tone] }}>{t.time}</p>
                <p className="font-display text-sm font-semibold">{t.title}</p>
                <p className="text-xs text-muted-foreground">{t.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>
    </section>
  );
}

export function HealthScores() {
  const list = hospitals.filter((h) => ["apollo", "kauvery", "mgm", "sims", "govt"].includes(h.id));
  return (
    <section>
      <SectionTitle index="07" title="Hospital Health Score" subtitle="Composite of capacity, staffing, supply & response" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {list.map((h, i) => (
          <Panel key={h.id} className="flex flex-col items-center text-center">
            <div style={{ animationDelay: `${i * 90}ms` }} className="flex flex-col items-center">
              <Ring value={h.score} tone={h.status} label="score" />
              <p className="font-display mt-3 text-sm font-semibold">{h.name}</p>
              <p className="text-[11px] text-muted-foreground">Health Score</p>
            </div>
          </Panel>
        ))}
      </div>
    </section>
  );
}
