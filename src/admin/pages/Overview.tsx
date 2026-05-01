import { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowUpRight, ArrowDownRight, CalendarDays, Wallet, Users, Sparkles } from "lucide-react";
import { appointments, cashflow, professionals } from "../data";
import { format, isToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

const Stat = ({ icon: Icon, label, value, delta, positive = true }: { icon: any; label: string; value: string; delta: string; positive?: boolean }) => (
  <div className="glass-card p-6 hover-lift relative overflow-hidden">
    <div className="absolute top-0 right-0 h-24 w-24 opacity-30 blur-2xl rounded-full" style={{ background: "var(--gradient-gold)" }} />
    <div className="relative flex items-start justify-between">
      <div>
        <p className="eyebrow">{label}</p>
        <p className="font-display text-4xl mt-3">{value}</p>
      </div>
      <div className="h-10 w-10 rounded-sm grid place-items-center bg-primary/10 text-primary border border-primary/20">
        <Icon className="h-4 w-4" strokeWidth={1.5} />
      </div>
    </div>
    <div className={cn("mt-4 inline-flex items-center gap-1 text-xs", positive ? "text-primary" : "text-destructive")}>
      {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
      {delta}
    </div>
  </div>
);

export const Overview = () => {
  const todayAppts = useMemo(() => appointments.filter((a) => isToday(a.date)).sort((a, b) => +a.date - +b.date), []);
  const fmtBRL = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={CalendarDays} label="Agendamentos hoje" value={String(todayAppts.length)} delta="+12% vs ontem" />
        <Stat icon={Wallet}       label="Receita do dia"     value={fmtBRL(cashflow.todayRevenue)} delta="+8% vs média" />
        <Stat icon={Sparkles}     label="Ticket médio"       value={fmtBRL(cashflow.avgTicket)} delta="+R$ 24" />
        <Stat icon={Users}        label="Profissionais ativos" value={String(professionals.length)} delta="100% ocupação" />
      </div>

      {/* Chart + Today schedule */}
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2 glass-card p-6 md:p-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="eyebrow">Receita vs Despesa · 14 dias</p>
              <p className="font-display text-2xl mt-2">{fmtBRL(cashflow.monthRevenue)} <span className="text-sm text-muted-foreground">/ mês</span></p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> Receita</span>
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-muted-foreground" /> Despesa</span>
            </div>
          </div>
          <div className="h-[260px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashflow.series} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"  stopColor="hsl(var(--primary))" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"  stopColor="hsl(var(--muted-foreground))" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 4, fontSize: 12 }}
                  labelStyle={{ color: "hsl(var(--primary))" }}
                  formatter={(v: number) => fmtBRL(v)}
                />
                <Area type="monotone" dataKey="receita" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#rev)" />
                <Area type="monotone" dataKey="despesa" stroke="hsl(var(--muted-foreground))" strokeWidth={1.5} fill="url(#exp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="eyebrow">Próximos Agendamentos</p>
              <p className="font-display text-2xl mt-2">Hoje, {format(new Date(), "dd 'de' MMMM", { locale: ptBR })}</p>
            </div>
          </div>
          <ul className="space-y-3 max-h-[280px] overflow-auto pr-1">
            {todayAppts.map((a) => (
              <li key={a.id} className="flex items-center gap-4 p-3 rounded-sm border border-border/60 bg-background/30 hover:border-primary/40 transition">
                <div className="text-right">
                  <p className="font-display text-lg leading-none">{format(a.date, "HH:mm")}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{a.duration}min</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{a.client}</p>
                  <p className="text-xs text-muted-foreground truncate">{a.service} · {a.professional}</p>
                </div>
                <span className={cn(
                  "text-[10px] uppercase tracking-[0.2em] px-2 py-1 rounded-sm border",
                  a.status === "confirmado" ? "text-primary border-primary/40 bg-primary/5" :
                  a.status === "pendente"   ? "text-amber-300 border-amber-300/40 bg-amber-300/5" :
                  "text-muted-foreground border-border"
                )}>
                  {a.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent transactions + Top pro */}
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2 glass-card p-6 md:p-8">
          <p className="eyebrow mb-5">Transações Recentes</p>
          <ul className="divide-y divide-border">
            {cashflow.recent.map((t) => (
              <li key={t.id} className="flex items-center justify-between py-4">
                <div className="flex items-center gap-4">
                  <div className={cn("h-9 w-9 rounded-sm grid place-items-center border",
                    t.type === "in" ? "bg-primary/10 text-primary border-primary/30" : "bg-destructive/10 text-destructive border-destructive/30"
                  )}>
                    {t.type === "in" ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="text-sm text-foreground">{t.label}</p>
                    <p className="text-[11px] text-muted-foreground">{t.when}</p>
                  </div>
                </div>
                <p className={cn("font-display text-xl", t.type === "in" ? "text-primary" : "text-destructive")}>
                  {t.value > 0 ? "+" : ""}{fmtBRL(t.value)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-6 md:p-8">
          <p className="eyebrow mb-5">Performance da Equipe</p>
          <ul className="space-y-5">
            {professionals.map((p) => {
              const pct = Math.min(100, (p.bookingsThisWeek / 30) * 100);
              return (
                <li key={p.id}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm text-foreground">{p.name}</p>
                      <p className="text-[11px] text-muted-foreground">{p.specialty}</p>
                    </div>
                    <p className="font-display text-lg text-primary">{p.bookingsThisWeek}<span className="text-xs text-muted-foreground">/sem</span></p>
                  </div>
                  <div className="h-1 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-gold-gradient" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};
