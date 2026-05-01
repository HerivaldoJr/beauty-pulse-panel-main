import { Instagram, Facebook, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-maison-aure.png";

export const Footer = () => {
  return (
    <footer className="border-t border-border pt-20 pb-10 relative">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Maison Auré" width={48} height={48} className="h-12 w-12 object-contain" loading="lazy" />
              <div className="leading-tight">
                <p className="font-display text-xl tracking-[0.25em]">MAISON</p>
                <p className="font-display text-sm tracking-[0.4em] text-primary -mt-1">AURÉ</p>
              </div>
            </div>
            <p className="text-muted-foreground font-light max-w-sm leading-relaxed">
              Um atelier dedicado à beleza autoral. Desde 2014 cuidando dos cabelos
              de quem busca uma experiência genuinamente sob medida.
            </p>
            <div className="flex gap-4 mt-8">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Rede social"
                  className="h-10 w-10 grid place-items-center border border-border hover:border-primary hover:text-primary text-muted-foreground transition-colors"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">Navegar</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#inicio" className="hover:text-primary transition-colors">Início</a></li>
              <li><a href="#servicos" className="hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#atelier" className="hover:text-primary transition-colors">O Atelier</a></li>
              <li><a href="#equipe" className="hover:text-primary transition-colors">Equipe</a></li>
              <li><a href="#contato" className="hover:text-primary transition-colors">Contato</a></li>
              <li><Link to="/admin" className="hover:text-primary transition-colors">Painel Admin</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Visite-nos</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Rua das Magnólias, 248<br />Jardins · São Paulo<br />01403-000
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Ter–Sex 10–21h · Sáb 9–19h
            </p>
          </div>
        </div>

        <div className="gold-divider mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Maison Auré. Todos os direitos reservados.</p>
          <p className="font-display italic text-primary/80">"L'art de révéler la beauté."</p>
        </div>
      </div>
    </footer>
  );
};
