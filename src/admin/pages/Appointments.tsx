import { useMemo, useState } from "react";
import { addDays, format, isSameDay, startOfWeek } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { appointments } from "../data";
import { cn } from "@/lib/utils";

const HOURS = Array.from({ length: 12 }, (_, i) => 9 + i); // 9h - 20h

export const AppointmentsPage = () => {
  const [anchor, setAnchor] = useState(new Date());
  const weekStart = startOfWeek(anchor, { weekStartsOn: 1 });
  const days = useMemo(() => Array.from({ length: 6 }, (_, i) => addDays(weekStart, i)), [weekStart]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof appointments>();
    days.forEach((d) => map.set(format(d, "yyyy-MM-dd"), []));
    appointments.forEach((a) => {
      const k = format(a.date, "yyyy-MM-dd");
      if (map.has(k)) map.get(k)!.push(a);
    });
    return map;
  }, [days]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Toolbar */}
      <div className="glass-card p-5 flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="eyebrow">Semana</p>
          <p className="font-display text-2xl mt-1">
            {format(days[0], "dd 'de' MMMM", { locale: ptBR })} — {format(days[5], "dd 'de' MMMM", { locale: ptBR })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setAnchor(addDays(anchor, -7))} className="h-10 w-10 grid place-items-center border border-border hover:border-primary hover:text-primary text-muted-foreground rounded-sm">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={() => setAnchor(new Date())} className="h-10 px-4 text-xs uppercase tracking-[0.25em] border border-primary/40 text-primary hover:bg-primary/10 rounded-sm">
            Hoje
          </button>
          <button onClick={() => setAnchor(addDays(anchor, 7))} className="h-10 w-10 grid place-items-center border border-border hover:border-primary hover:text-primary text-muted-foreground rounded-sm">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Week grid */}
      <div className="glass-card p-2 md:p-4 overflow-x-auto">
        <div className="grid grid-cols-[60px_repeat(6,minmax(140px,1fr))] min-w-[900px]">
          <div />
          {days.map((d) => (
            <div key={+d} className={cn("p-3 text-center border-b border-border", isSameDay(d, new Date()) && "text-primary")}>
              <p className="eyebrow">{format(d, "EEE", { locale: ptBR })}</p>
              <p className="font-display text-2xl mt-1">{format(d, "dd")}</p>
            </div>
          ))}

          {HOURS.map((h) => (
            <FragmentRow key={h} hour={h} days={days} grouped={grouped} />
          ))}
        </div>
      </div>
    </div>
  );
};

function FragmentRow({ hour, days, grouped }: { hour: number; days: Date[]; grouped: Map<string, typeof appointments> }) {
  return (
    <>
      <div className="border-r border-border text-[10px] text-muted-foreground p-2 text-right pr-3">
        {String(hour).padStart(2, "0")}:00
      </div>
      {days.map((d) => {
        const items = (grouped.get(format(d, "yyyy-MM-dd")) ?? []).filter((a) => a.date.getHours() === hour);
        return (
          <div key={+d + hour} className="min-h-[64px] border-r border-b border-border/60 p-1 relative">
            {items.map((a) => (
              <div
                key={a.id}
                className={cn(
                  "rounded-sm p-2 text-[11px] leading-tight cursor-pointer transition hover:scale-[1.02]",
                  a.status === "confirmado" ? "bg-primary/15 border border-primary/40 text-foreground" :
                  a.status === "pendente"   ? "bg-amber-300/10 border border-amber-300/40 text-amber-100" :
                  "bg-muted border border-border text-muted-foreground"
                )}
                style={{ minHeight: `${Math.max(28, (a.duration / 60) * 60)}px` }}
              >
                <p className="font-medium truncate">{format(a.date, "HH:mm")} · {a.client}</p>
                <p className="opacity-70 truncate">{a.service}</p>
                <p className="opacity-60 truncate text-[10px]">{a.professional}</p>
              </div>
            ))}
          </div>
        );
      })}
    </>
  );
}
