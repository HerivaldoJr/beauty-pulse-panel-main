import { Star, Plus } from "lucide-react";
import { professionals } from "../data";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";

const imgMap: Record<string, string> = {
  "/src/assets/team-1.jpg": t1,
  "/src/assets/team-2.jpg": t2,
  "/src/assets/team-3.jpg": t3,
};

export const TeamPage = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="eyebrow">{professionals.length} profissionais ativos</p>
          <p className="font-display text-2xl mt-1">Sua equipe de artesãos</p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 h-11 bg-gold-gradient text-primary-foreground text-xs uppercase tracking-[0.25em] rounded-sm shadow-luxe hover:shadow-glow transition">
          <Plus className="h-4 w-4" /> Adicionar
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {professionals.map((p) => (
          <article key={p.id} className="glass-card overflow-hidden hover-lift group">
            <div className="aspect-[4/3] relative overflow-hidden">
              <img src={imgMap[p.img]} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 glass px-2.5 py-1 rounded-sm text-xs">
                <Star className="h-3 w-3 text-primary fill-primary" /> {p.rating.toFixed(1)}
              </span>
            </div>
            <div className="p-6">
              <p className="eyebrow">{p.role}</p>
              <h3 className="font-display text-2xl mt-2">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.specialty}</p>

              <div className="mt-5 flex items-center justify-between text-xs">
                <div>
                  <p className="text-muted-foreground uppercase tracking-[0.2em] text-[10px]">Esta semana</p>
                  <p className="font-display text-xl text-primary mt-1">{p.bookingsThisWeek} <span className="text-xs text-muted-foreground">agend.</span></p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 h-8 border border-border hover:border-primary hover:text-primary text-xs uppercase tracking-[0.2em] rounded-sm transition">Editar</button>
                  <button className="px-3 h-8 border border-primary/40 bg-primary/10 text-primary text-xs uppercase tracking-[0.2em] rounded-sm">Agenda</button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
