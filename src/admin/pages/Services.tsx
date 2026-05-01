import { Plus, Clock } from "lucide-react";
import { services } from "../data";
import { cn } from "@/lib/utils";

const fmtBRL = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const categoryColor: Record<string, string> = {
  Corte:      "text-primary border-primary/40 bg-primary/5",
  Coloração:  "text-amber-200 border-amber-200/40 bg-amber-200/5",
  Tratamento: "text-emerald-300 border-emerald-300/40 bg-emerald-300/5",
  Penteado:   "text-rose-200 border-rose-200/40 bg-rose-200/5",
};

export const ServicesPage = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="eyebrow">{services.length} serviços no catálogo</p>
          <p className="font-display text-2xl mt-1">Carta de serviços</p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 h-11 bg-gold-gradient text-primary-foreground text-xs uppercase tracking-[0.25em] rounded-sm shadow-luxe hover:shadow-glow transition">
          <Plus className="h-4 w-4" /> Novo serviço
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((s) => (
          <article key={s.id} className="glass-card p-6 hover-lift">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className={cn("text-[10px] uppercase tracking-[0.25em] px-2 py-1 rounded-sm border", categoryColor[s.category])}>
                  {s.category}
                </span>
                <h3 className="font-display text-2xl mt-3">{s.name}</h3>
              </div>
              <p className="font-display text-2xl text-gold whitespace-nowrap">{fmtBRL(s.price)}</p>
            </div>

            <div className="mt-5 flex items-center gap-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {s.duration} min</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
                Popularidade {s.popularity}%
              </span>
            </div>

            <div className="mt-4 h-1 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-gold-gradient" style={{ width: `${s.popularity}%` }} />
            </div>

            <div className="mt-5 flex gap-2">
              <button className="flex-1 h-9 border border-border hover:border-primary hover:text-primary text-xs uppercase tracking-[0.2em] rounded-sm transition">Editar</button>
              <button className="flex-1 h-9 border border-destructive/30 hover:bg-destructive/10 text-destructive/80 hover:text-destructive text-xs uppercase tracking-[0.2em] rounded-sm transition">Pausar</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
