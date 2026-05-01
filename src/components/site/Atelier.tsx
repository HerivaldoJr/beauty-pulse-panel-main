import interiorImg from "@/assets/salon-interior.jpg";
import { Button } from "@/components/ui/button";

export const Atelier = () => {
  return (
    <section id="atelier" className="relative py-28 md:py-40 overflow-hidden">
      <div className="container grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={interiorImg}
              alt="Interior do atelier Maison Auré com mármore preto e luminárias douradas"
              loading="lazy"
              width={1600}
              height={1024}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>
          {/* Frame */}
          <div className="pointer-events-none absolute -inset-4 border border-primary/30" />
          <div className="pointer-events-none absolute -bottom-6 -right-6 hidden md:flex flex-col items-end glass-card p-6 max-w-[220px]">
            <p className="eyebrow">Endereço</p>
            <p className="font-display text-lg mt-2 leading-snug text-foreground">
              Rua das Magnólias, 248
            </p>
            <p className="text-xs text-muted-foreground mt-1">Jardins · São Paulo</p>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-5">O Atelier</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
            Um <span className="italic text-gold">refúgio</span> entre mármore e ouro.
          </h2>
          <div className="gold-divider w-20 my-8" />
          <p className="text-muted-foreground leading-relaxed font-light text-lg">
            Inspirado nas <em className="text-foreground">maisons</em> parisienses dos anos 30,
            o nosso espaço foi desenhado para que cada visita seja um respiro do mundo lá fora.
            Veludo, latão escovado, ipê escuro e luz baixa — tudo orquestrado para que a sua
            experiência seja sensorial do primeiro ao último gesto.
          </p>

          <ul className="mt-10 space-y-5">
            {[
              ["Welcome ritual", "Champagne ou chá de jasmim na chegada"],
              ["Lavatório-spa", "Massagem capilar de 10 minutos em cada lavagem"],
              ["Curadoria de produtos", "Linhas Kérastase, Olaplex e L'Oréal Pro"],
            ].map(([t, d]) => (
              <li key={t} className="flex items-start gap-5">
                <span className="mt-2 h-px w-10 bg-primary shrink-0" />
                <div>
                  <p className="font-display text-xl text-foreground">{t}</p>
                  <p className="text-sm text-muted-foreground font-light">{d}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <Button asChild variant="outlineGold" size="lg">
              <a href="#contato">Conhecer o espaço</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
