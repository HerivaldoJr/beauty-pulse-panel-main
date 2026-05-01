import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";

const team = [
  { name: "Isadora Vasques", role: "Master Stylist & Co-fundadora", img: t1, specialty: "Cortes autorais" },
  { name: "Rafael Côrtes", role: "Diretor de Coloração", img: t2, specialty: "Balayage francês" },
  { name: "Joana Lyra", role: "Especialista em Cachos", img: t3, specialty: "Curly method" },
];

export const Team = () => {
  return (
    <section id="equipe" className="relative py-28 md:py-40 bg-card/40 border-y border-border">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <p className="eyebrow mb-5">Os Artesãos</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
              Mãos que <span className="italic text-gold">conhecem</span> seu cabelo melhor que ninguém.
            </h2>
          </div>
          <p className="text-muted-foreground font-light max-w-sm">
            Mais de 30 anos somados de experiência em academias de Paris, Milão e Nova York.
          </p>
        </div>

        <div className="grid gap-8 md:gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <article key={m.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={m.img}
                  alt={`${m.name} — ${m.role}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1500ms] ease-luxe group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <span className="absolute top-4 left-4 font-display text-2xl text-primary/80">
                  0{i + 1}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="eyebrow text-primary">{m.specialty}</p>
                </div>
              </div>
              <div className="pt-6">
                <h3 className="font-display text-2xl text-foreground">{m.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 font-light">{m.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
