import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Panel, SectionTitle } from "./Panel";
import { balancing, predictionSeries, scenarioResults, scenarios, weeklyTrend } from "@/lib/medisphere-data";
import { Check, Play, ShieldCheck } from "lucide-react";

const axis = { stroke: "var(--muted-foreground)", fontSize: 11 };
const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  color: "var(--foreground)",
  fontSize: 12,
};

const lines = [
  { key: "Apollo", color: "var(--critical)" },
  { key: "Kauvery", color: "var(--safe)" },
  { key: "MGM", color: "var(--warning)" },
  { key: "SIMS", color: "var(--neon)" },
  { key: "Government Hospital", color: "var(--chart-5)" },
];

export function Prediction() {
  return (
    <section>
      <SectionTitle index="08" title="AI Prediction" subtitle="Next 72 hours · hospital occupancy forecast" />
      <Panel>
        <div className="h-[380px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={predictionSeries} margin={{ top: 10, right: 16, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 6" />
              <XAxis dataKey="hour" {...axis} tickLine={false} />
              <YAxis domain={[40, 100]} {...axis} tickLine={false} unit="%" />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {lines.map((l) => (
                <Line
                  key={l.key}
                  type="monotone"
                  dataKey={l.key}
                  stroke={l.color}
                  strokeWidth={2.2}
                  dot={false}
                  animationDuration={1600}
                  style={{ filter: `drop-shadow(0 0 6px ${l.color})` }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </section>
  );
}

export function DisasterSimulator() {
  const [scenario, setScenario] = useState(scenarios[0] as string);
  const [result, setResult] = useState<(typeof scenarioResults)[string] | null>(null);
  const [running, setRunning] = useState(false);

  const run = () => {
    setRunning(true);
    setResult(null);
    setTimeout(() => {
      setResult(scenarioResults[scenario] ?? null);
      setRunning(false);
    }, 900);
  };

  return (
    <section>
      <SectionTitle index="09" title="Disaster Simulator" subtitle="Scenario stress test against live capacity" />
      <Panel glow>
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex-1 min-w-[220px]">
            <span className="mb-1 block text-[11px] uppercase tracking-widest text-muted-foreground">Scenario</span>
            <select
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="w-full rounded-xl border border-border bg-background/60 px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            >
              {scenarios.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
          <button
            onClick={run}
            className="inline-flex items-center gap-2 rounded-xl border border-primary/50 bg-primary/15 px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary/25 hover:shadow-[0_0_24px_-6px_var(--neon)]"
          >
            <Play className="h-4 w-4" />
            {running ? "Simulating..." : "Run Simulation"}
          </button>
        </div>

        {result ? (
          <div className="animate-rise mt-5 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              <Stat label="Expected Casualties" value={result.casualties} tone="critical" />
              <Stat label="Required Ambulances" value={result.ambulances} tone="warning" />
              <Stat label="Required ICU" value={result.icu} tone="warning" />
              <Stat label="Predicted Hospital Load" value={`${result.load}%`} tone={result.tone} />
              <Stat label="Emergency Level" value={result.level} tone={result.tone} small />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                <p className="mb-2 text-[11px] uppercase tracking-widest text-muted-foreground">Load Gauge</p>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                      innerRadius="62%"
                      outerRadius="100%"
                      data={[{ name: "load", value: result.load, fill: `var(--${result.tone})` }]}
                      startAngle={210}
                      endAngle={-30}
                    >
                      <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                      <RadialBar background={{ fill: "var(--muted)" }} dataKey="value" cornerRadius={12} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                <p className="mb-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                  Recommended Patient Distribution
                </p>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={result.distribution} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                      <CartesianGrid stroke="var(--border)" strokeDasharray="3 6" vertical={false} />
                      <XAxis dataKey="name" {...axis} tickLine={false} interval={0} />
                      <YAxis {...axis} tickLine={false} />
                      <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)", opacity: 0.25 }} />
                      <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                        {result.distribution.map((_, i) => (
                          <Cell key={i} fill={["var(--neon)", "var(--safe)", "var(--warning)", "var(--chart-5)"][i % 4]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-5 font-mono text-xs text-muted-foreground">
            {running ? "Running Monte-Carlo across 18 nodes..." : "Select a scenario and run the simulation."}
          </p>
        )}
      </Panel>
    </section>
  );
}

function Stat({ label, value, tone, small }: { label: string; value: string | number; tone: string; small?: boolean }) {
  return (
    <div className="rounded-xl border p-3" style={{ borderColor: `color-mix(in oklab, var(--${tone}) 45%, transparent)`, background: `color-mix(in oklab, var(--${tone}) 10%, transparent)` }}>
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className={small ? "font-display mt-1 text-sm font-bold" : "font-display mt-1 text-2xl font-bold"} style={{ color: `var(--${tone})` }}>
        {value}
      </p>
    </div>
  );
}

export function ExplainableAI() {
  const reasons = [
    "Lowest Occupancy",
    "Trauma Specialist",
    "Blood Available",
    "Shortest Travel Time",
    "ICU Ready",
    "Oxygen Available",
  ];
  return (
    <section>
      <SectionTitle index="10" title="Explainable AI" subtitle="Decision trace for transfer batch #TR-4471" />
      <Panel glow>
        <div className="flex flex-wrap items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <p className="text-sm text-muted-foreground">
            AI selected <span className="font-display text-base font-bold neon-text">Kauvery Hospital</span> because
          </p>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <div
              key={r}
              className="glass-hover animate-rise flex items-center gap-2 rounded-xl border border-safe/35 bg-safe/10 px-3 py-2.5 text-sm"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <Check className="h-4 w-4" style={{ color: "var(--safe)" }} />
              {r}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-4">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Confidence</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-background/70">
            <div className="h-full rounded-full" style={{ width: "97%", background: "var(--safe)", boxShadow: "0 0 14px var(--safe)" }} />
          </div>
          <span className="font-display text-lg font-bold" style={{ color: "var(--safe)" }}>97%</span>
        </div>
      </Panel>
    </section>
  );
}

export function RegionalAnalytics() {
  return (
    <section>
      <SectionTitle index="11" title="Regional Analytics" subtitle="Seven-day operating performance" />
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel>
          <p className="mb-3 text-[11px] uppercase tracking-widest text-muted-foreground">Bed & ICU Utilization</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyTrend} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gBeds" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--neon)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="var(--neon)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gIcu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--warning)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--warning)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 6" />
                <XAxis dataKey="day" {...axis} tickLine={false} />
                <YAxis {...axis} tickLine={false} unit="%" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="beds" name="Bed Utilization" stroke="var(--neon)" fill="url(#gBeds)" strokeWidth={2} />
                <Area type="monotone" dataKey="icu" name="ICU Usage" stroke="var(--warning)" fill="url(#gIcu)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel>
          <p className="mb-3 text-[11px] uppercase tracking-widest text-muted-foreground">Emergency Cases · Weekly Trend</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyTrend} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 6" vertical={false} />
                <XAxis dataKey="day" {...axis} tickLine={false} />
                <YAxis {...axis} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)", opacity: 0.2 }} />
                <Bar dataKey="emergency" name="Emergency Cases" fill="var(--critical)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel>
          <p className="mb-3 text-[11px] uppercase tracking-widest text-muted-foreground">Ambulance Utilization</p>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyTrend} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 6" />
                <XAxis dataKey="day" {...axis} tickLine={false} />
                <YAxis {...axis} tickLine={false} unit="%" />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="ambulance" name="Ambulance" stroke="var(--chart-5)" strokeWidth={2.4} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel>
          <p className="mb-3 text-[11px] uppercase tracking-widest text-muted-foreground">Doctor Availability</p>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyTrend} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gDoc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--safe)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="var(--safe)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 6" />
                <XAxis dataKey="day" {...axis} tickLine={false} />
                <YAxis {...axis} tickLine={false} unit="%" />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="doctors" name="Doctors On Duty" stroke="var(--safe)" fill="url(#gDoc)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </section>
  );
}

const actionTone: Record<string, string> = {
  Pending: "warning",
  Approved: "neon",
  Completed: "safe",
};

export function ResourceBalancing() {
  return (
    <section>
      <SectionTitle index="12" title="Resource Balancing" subtitle="Autonomous transfer queue · human-in-the-loop" />
      <Panel className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead>
              <tr className="border-b border-border/70 text-left text-[11px] uppercase tracking-widest text-muted-foreground">
                <th className="px-5 py-3">Hospital</th>
                <th className="px-5 py-3">Needs</th>
                <th className="px-5 py-3">Available</th>
                <th className="px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {balancing.map((r) => (
                <tr key={r.hospital} className="border-b border-border/40 transition-colors last:border-0 hover:bg-primary/5">
                  <td className="px-5 py-3.5 font-medium">{r.hospital}</td>
                  <td className="px-5 py-3.5 text-muted-foreground">{r.needs}</td>
                  <td className="px-5 py-3.5 text-muted-foreground">{r.available}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className="rounded-full border px-3 py-1 text-[11px] font-semibold"
                      style={{
                        color: `var(--${actionTone[r.action]})`,
                        borderColor: `color-mix(in oklab, var(--${actionTone[r.action]}) 45%, transparent)`,
                        background: `color-mix(in oklab, var(--${actionTone[r.action]}) 12%, transparent)`,
                      }}
                    >
                      {r.action}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </section>
  );
}
