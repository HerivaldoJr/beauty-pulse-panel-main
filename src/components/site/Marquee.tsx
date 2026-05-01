const phrases = [
  "Corte Autoral",
  "Balayage Francês",
  "Cachos Definidos",
  "Penteados de Noiva",
  "Botox Capilar",
  "Hidratação Profunda",
  "Coloração Global",
  "Mechas Iluminadas",
];

export const Marquee = () => {
  const items = [...phrases, ...phrases];
  return (
    <div className="border-y border-border py-6 overflow-hidden bg-card/30">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {items.map((p, i) => (
          <span key={i} className="font-display text-2xl md:text-3xl italic text-foreground flex items-center gap-12">
            {p}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
};
