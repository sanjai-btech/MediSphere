import { useEffect, useState } from "react";
import {
  Activity,
  Ambulance,
  BarChart3,
  BedDouble,
  Brain,
  CloudLightning,
  Gauge,
  LayoutDashboard,
  Network,
  Settings,
  ShieldAlert,
  Siren,
} from "lucide-react";
import { StatusDot } from "./Panel";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Hospital Network", icon: Network },
  { label: "Emergency Control", icon: Siren },
  { label: "AI Prediction", icon: Brain },
  { label: "Resource Balancing", icon: Gauge },
  { label: "Disaster Simulator", icon: CloudLightning },
  { label: "Analytics", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [active, setActive] = useState("Dashboard");
  return (
    <aside className="glass sticky top-4 hidden h-[calc(100vh-2rem)] w-60 shrink-0 flex-col rounded-2xl p-4 lg:flex">
      <div className="mb-6 flex items-center gap-3 px-1">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-primary/40 bg-primary/10">
          <Activity className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="font-display text-sm font-bold tracking-[0.18em] neon-text">MEDISPHERE</p>
          <p className="text-[10px] tracking-wide text-muted-foreground">CONTROL ROOM v4.2</p>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => setActive(label)}
            className={cn(
              "group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-sm text-muted-foreground transition-all",
              "hover:border-primary/30 hover:bg-primary/10 hover:text-foreground",
              active === label &&
                "border-primary/40 bg-primary/15 text-foreground shadow-[0_0_20px_-8px_var(--neon)]",
            )}
          >
            <Icon className={cn("h-4 w-4", active === label && "text-primary")} />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto rounded-xl border border-border/60 bg-background/40 p-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <StatusDot tone="safe" />
          AI Engine Online
        </div>
        <p className="mt-2 font-mono text-[10px] text-muted-foreground/70">
          latency 42ms · nodes 18/18
        </p>
      </div>
    </aside>
  );
}

const liveStats = [
  { label: "Connected Hospitals", value: "18", tone: "safe" as const, icon: Network },
  { label: "Active Ambulances", value: "42", tone: "safe" as const, icon: Ambulance },
  { label: "Total Beds", value: "3240", tone: "safe" as const, icon: BedDouble },
  { label: "Available ICU", value: "146", tone: "warning" as const, icon: Activity },
  { label: "Critical Alerts", value: "5", tone: "critical" as const, icon: ShieldAlert },
];

export function Header() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const clock = now
    ? now.toLocaleTimeString("en-IN", { hour12: true, hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "--:--:--";

  return (
    <header className="glass animate-rise relative overflow-hidden rounded-2xl p-5">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative flex flex-wrap items-start justify-between gap-6">
        <div>
          <h1 className="font-display text-3xl font-black tracking-[0.22em] neon-text sm:text-4xl">
            MEDISPHERE
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            AI-Powered Multi-Hospital Resource Optimization Platform
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Current Time
          </p>
          <p className="font-mono text-2xl font-semibold text-foreground">{clock}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Last Updated · {now ? now.toLocaleDateString("en-IN") : "--"} · sync 2s ago
          </p>
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {liveStats.map(({ label, value, tone, icon: Icon }) => (
          <div
            key={label}
            className="glass-hover flex items-center gap-3 rounded-xl border border-border/70 bg-background/40 px-3 py-2.5"
          >
            <StatusDot tone={tone} />
            <Icon className="h-4 w-4 text-primary/80" />
            <div className="min-w-0">
              <p className="text-[9px] leading-tight uppercase tracking-[0.12em] text-muted-foreground">
                {label}
              </p>
              <p className="font-display text-lg font-bold text-foreground">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="glass animate-rise mt-2 rounded-2xl px-6 py-6 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Powered by</p>
      <p className="font-display mt-1 text-xl font-bold tracking-[0.2em] neon-text">TENSORTECH</p>
      <p className="mt-2 text-sm text-muted-foreground">National Healthcare Datathon 2026</p>
      <p className="font-mono mt-1 text-[11px] text-muted-foreground/70">
        MediSphere AI · frontend prototype · static demo data
      </p>
    </footer>
  );
}
