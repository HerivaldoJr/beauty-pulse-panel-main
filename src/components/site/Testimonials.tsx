import { Quote } from "lucide-react";

const items = [
  {
    text: "Saí do Maison Auré sentindo que tinha vivido uma experiência completa, não só um corte. Cada detalhe é pensado.",
    name: "Camila Andrade",
    role: "Cliente desde 2019",
  },
  {
    text: "A coloração que o Rafael fez em mim mudou completamente meu visual. É arte, simplesmente.",
    name: "Beatriz Holanda",
    role: "Editora de moda",
  },
  {
    text: "Ambiente impecável, atendimento de outro nível. Parece que você entrou em um pedacinho de Paris no meio de SP.",
    name: "Renata Costa",
    role: "Cliente desde 2022",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-28 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: "var(--gradient-radial-gold)" }} />
      <div className="container relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow mb-5">Em suas palavras</p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">
            O que dizem nossas <span className="italic text-gold">convidadas</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it) => (
            <figure key={it.name} className="glass-card p-8 md:p-10 hover-lift relative">
              <Quote className="h-8 w-8 text-primary/60 mb-6" strokeWidth={1} />
              <blockquote className="font-display text-xl md:text-2xl leading-snug text-foreground italic">
                "{it.text}"
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-foreground">{it.name}</p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-[0.2em]">{it.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
