import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cashflow } from "../data";
import { cn } from "@/lib/utils";

const fmtBRL = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export const FinancePage = () => {
  const profit = cashflow.monthRevenue - cashflow.monthExpense;
  const margin = Math.round((profit / cashflow.monthRevenue) * 100);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Receita (mês)",  value: fmtBRL(cashflow.monthRevenue), tone: "in"  as const, delta: "+18% vs anterior" },
          { label: "Despesa (mês)",  value: fmtBRL(cashflow.monthExpense), tone: "out" as const, delta: "+4% vs anterior" },
          { label: "Lucro líquido",  value: fmtBRL(profit),                tone: "in"  as const, delta: `Margem ${margin}%` },
          { label: "Ticket médio",   value: fmtBRL(cashflow.avgTicket),    tone: "in"  as const, delta: "+R$ 24 vs média" },
        ].map((s) => (
          <div key={s.label} className="glass-card p-6 hover-lift">
            <p className="eyebrow">{s.label}</p>
            <p className="font-display text-3xl mt-3">{s.value}</p>
            <p className={cn("mt-3 inline-flex items-center gap-1 text-xs", s.tone === "in" ? "text-primary" : "text-destructive")}>
              {s.tone === "in" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {s.delta}
            </p>
          </div>
        ))}
      </div>

      <div className="glass-card p-6 md:p-8">
        <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
          <div>
            <p className="eyebrow">Comparativo · 14 dias</p>
            <p className="font-display text-2xl mt-2">Entradas e Saídas</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-sm bg-primary" /> Receita</span>
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-sm bg-destructive/70" /> Despesa</span>
          </div>
        </div>
        <div className="h-[320px] -ml-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashflow.series}>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="2 4" vertical={false} />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip
                cursor={{ fill: "hsl(var(--primary) / 0.05)" }}
                contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 4, fontSize: 12 }}
                formatter={(v: number) => fmtBRL(v)}
              />
              <Bar dataKey="receita" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
              <Bar dataKey="despesa" fill="hsl(var(--destructive) / 0.7)" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center justify-between mb-5">
          <p className="eyebrow">Movimentações Recentes</p>
          <button className="text-xs uppercase tracking-[0.25em] text-primary hover:text-primary-glow">+ Nova entrada</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] uppercase tracking-[0.25em] text-muted-foreground border-b border-border">
                <th className="py-3">Descrição</th>
                <th className="py-3">Quando</th>
                <th className="py-3">Tipo</th>
                <th className="py-3 text-right">Valor</th>
              </tr>
            </thead>
            <tbody>
              {cashflow.recent.map((t) => (
                <tr key={t.id} className="border-b border-border/40 hover:bg-primary/5 transition">
                  <td className="py-4">{t.label}</td>
                  <td className="py-4 text-muted-foreground">{t.when}</td>
                  <td className="py-4">
                    <span className={cn(
                      "text-[10px] uppercase tracking-[0.2em] px-2 py-1 rounded-sm border",
                      t.type === "in" ? "text-primary border-primary/40 bg-primary/5" : "text-destructive border-destructive/40 bg-destructive/5"
                    )}>
                      {t.type === "in" ? "Entrada" : "Saída"}
                    </span>
                  </td>
                  <td className={cn("py-4 text-right font-display text-lg", t.type === "in" ? "text-primary" : "text-destructive")}>
                    {t.value > 0 ? "+" : ""}{fmtBRL(t.value)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
