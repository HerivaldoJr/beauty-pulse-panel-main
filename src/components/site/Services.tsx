import cutImg from "@/assets/service-cut.jpg";
import colorImg from "@/assets/service-color.jpg";
import treatmentImg from "@/assets/service-treatment.jpg";
import stylingImg from "@/assets/service-styling.jpg";

const services = [
  {
    n: "01",
    name: "Corte Autoral",
    img: cutImg,
    price: "a partir de R$ 180",
    duration: "60 min",
    desc: "Cortes desenhados para o formato do rosto, textura do fio e estilo de vida — assinatura de nossos master stylists.",
  },
  {
    n: "02",
    name: "Coloração & Mechas",
    img: colorImg,
    price: "a partir de R$ 380",
    duration: "150 min",
    desc: "Balayage, ombré e coloração global com técnicas francesas. Tons construídos camada a camada para um resultado luminoso.",
  },
  {
    n: "03",
    name: "Tratamentos Premium",
    img: treatmentImg,
    price: "a partir de R$ 290",
    duration: "90 min",
    desc: "Botox capilar, hidratação profunda e progressiva orgânica. Devolução de brilho, maciez e movimento ao fio.",
  },
  {
    n: "04",
    name: "Penteados & Noivas",
    img: stylingImg,
    price: "a partir de R$ 450",
    duration: "120 min",
    desc: "Penteados sob medida para casamentos, eventos e ensaios. Da inspiração à última mecha, cuidado de atelier.",
  },
];

export const Services = () => {
  return (
    <section id="servicos" className="relative py-28 md:py-40">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="eyebrow mb-5">Carta de Serviços</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
            Cada serviço, uma <span className="italic text-gold">obra</span> dedicada a você.
          </h2>
          <div className="gold-divider w-24 mx-auto mt-8" />
        </div>

        <div className="grid gap-px bg-border md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.n}
              className="group relative bg-background overflow-hidden hover-lift"
            >
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-0">
                <div className="sm:col-span-2 relative aspect-[4/5] sm:aspect-auto overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] ease-luxe group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />
                  <span className="absolute top-4 left-4 font-display text-5xl text-primary/80">{s.n}</span>
                </div>
                <div className="sm:col-span-3 p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="font-display text-3xl md:text-4xl mb-3">{s.name}</h3>
                  <div className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-primary/80 mb-5">
                    <span>{s.duration}</span>
                    <span className="h-px w-8 bg-primary/40" />
                    <span>{s.price}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed font-light">{s.desc}</p>
                  <a
                    href="#contato"
                    className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary hover:text-primary-glow transition-colors w-fit"
                  >
                    Reservar
                    <span className="h-px w-10 bg-primary group-hover:w-16 transition-all duration-500" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
