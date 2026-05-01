import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-model.jpg";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section id="inicio" className="relative min-h-[100svh] w-full overflow-hidden grain">
      {/* Background image with ken-burns */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Modelo com cabelo ondulado iluminado por luz dourada"
          width={1280}
          height={1600}
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-[60%_center] animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      {/* Decorative corner ornaments */}
      <div className="pointer-events-none absolute top-28 left-6 md:left-12 hidden md:block">
        <div className="h-px w-24 bg-primary/40" />
        <div className="h-24 w-px bg-primary/40" />
      </div>
      <div className="pointer-events-none absolute bottom-12 right-6 md:right-12 hidden md:block">
        <div className="h-24 w-px bg-primary/40 ml-auto" />
        <div className="h-px w-24 bg-primary/40" />
      </div>

      <div className="container relative z-10 flex min-h-[100svh] items-center pt-32 pb-20">
        <div className={`max-w-2xl ${mounted ? "animate-fade-in" : "opacity-0"}`}>
          <p className="eyebrow mb-6">Maison Auré · Est. 2014</p>

          <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] text-foreground">
            A arte de
            <br />
            <span className="italic text-gold">revelar</span> sua
            <br />
            melhor versão.
          </h1>

          <div className="gold-divider w-32 my-10" />

          <p className="text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed font-light">
            Atendimento autoral por especialistas dedicados ao detalhe.
            Cortes, coloração e tratamentos pensados como peças de alta costura —
            feitos sob medida para cada singularidade.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild variant="luxe" size="xl">
              <a href="#contato">Reservar Horário</a>
            </Button>
            <Button asChild variant="outlineGold" size="xl">
              <a href="#servicos">Explorar Serviços</a>
            </Button>
          </div>

          <div className="mt-16 flex items-center gap-8 text-xs text-muted-foreground">
            <div>
              <p className="font-display text-3xl text-gold">10</p>
              <p className="uppercase tracking-[0.2em] mt-1">anos de história</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-display text-3xl text-gold">12k+</p>
              <p className="uppercase tracking-[0.2em] mt-1">clientes encantados</p>
            </div>
            <div className="hidden sm:block h-10 w-px bg-border" />
            <div className="hidden sm:block">
              <p className="font-display text-3xl text-gold">★ 4.9</p>
              <p className="uppercase tracking-[0.2em] mt-1">avaliação google</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 animate-pulse-glow">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary/70">Descer</span>
        <div className="h-12 w-px bg-gradient-to-b from-primary/70 to-transparent" />
      </div>
    </section>
  );
};
