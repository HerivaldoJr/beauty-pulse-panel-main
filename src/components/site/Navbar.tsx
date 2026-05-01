import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-maison-aure.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Início", to: "/#inicio" },
  { label: "Serviços", to: "/#servicos" },
  { label: "Atelier", to: "/#atelier" },
  { label: "Equipe", to: "/#equipe" },
  { label: "Contato", to: "/#contato" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-700 ease-luxe",
        scrolled ? "py-3 glass" : "py-6 bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group" aria-label="Maison Auré — início">
          <img src={logo} alt="Maison Auré" width={44} height={44} className="h-11 w-11 object-contain" />
          <div className="hidden sm:block leading-tight">
            <p className="font-display text-lg tracking-[0.25em] text-foreground">MAISON</p>
            <p className="font-display text-xs tracking-[0.4em] text-primary -mt-1">AURÉ</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.to}
              href={l.to}
              className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-primary transition-colors duration-500"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="luxe" size="sm" className="hidden md:inline-flex">
            <a href="/#contato">Agendar</a>
          </Button>
          <Link
            to="/admin"
            className={cn(
              "hidden md:inline text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-primary transition-colors",
              pathname.startsWith("/admin") && "text-primary"
            )}
          >
            Admin
          </Link>
          <button
            type="button"
            className="md:hidden text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden glass border-t border-border mt-3 animate-fade-in">
          <div className="container py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.to}
                href={l.to}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.25em] text-muted-foreground hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <Link to="/admin" onClick={() => setOpen(false)} className="text-sm uppercase tracking-[0.25em] text-primary">
              Painel Admin
            </Link>
            <Button asChild variant="luxe">
              <a href="/#contato" onClick={() => setOpen(false)}>Agendar Horário</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
