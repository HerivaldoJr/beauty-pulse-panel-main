import { NavLink, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, CalendarDays, Wallet, Users, Scissors, ChevronLeft, Bell, Search, LogOut } from "lucide-react";
import logo from "@/assets/logo-maison-aure.png";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/admin",                icon: LayoutDashboard, label: "Visão Geral", end: true },
  { to: "/admin/agendamentos",   icon: CalendarDays,    label: "Agendamentos" },
  { to: "/admin/financeiro",     icon: Wallet,          label: "Fluxo de Caixa" },
  { to: "/admin/equipe",         icon: Users,           label: "Profissionais" },
  { to: "/admin/servicos",       icon: Scissors,        label: "Serviços" },
];

export const AdminLayout = () => {
  const { pathname } = useLocation();
  const current = nav.find((n) => (n.end ? pathname === n.to : pathname.startsWith(n.to)));

  return (
    <div className="min-h-screen w-full flex bg-background relative">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 opacity-60" style={{ background: "var(--gradient-radial-gold)" }} />
      <div className="pointer-events-none fixed -top-40 -left-40 h-[420px] w-[420px] rounded-full" style={{ background: "radial-gradient(circle, hsl(38 55% 62% / 0.18), transparent 70%)" }} />
      <div className="pointer-events-none fixed -bottom-40 -right-40 h-[520px] w-[520px] rounded-full" style={{ background: "radial-gradient(circle, hsl(35 45% 38% / 0.16), transparent 70%)" }} />

      {/* Sidebar */}
      <aside className="hidden lg:flex w-[260px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar/60 backdrop-blur-2xl relative z-10">
        <div className="px-6 py-6 flex items-center gap-3 border-b border-sidebar-border">
          <img src={logo} alt="Maison Auré" width={40} height={40} className="h-10 w-10 object-contain" />
          <div className="leading-tight">
            <p className="font-display text-base tracking-[0.25em]">MAISON</p>
            <p className="font-display text-[10px] tracking-[0.4em] text-primary -mt-0.5">AURÉ · ADMIN</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <p className="eyebrow px-3 py-3">Gestão</p>
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-all duration-300",
                  isActive
                    ? "bg-primary/10 text-primary border-l-2 border-primary pl-[10px]"
                    : "text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent border-l-2 border-transparent"
                )
              }
            >
              <n.icon className="h-4 w-4" strokeWidth={1.5} />
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="glass-card p-4">
            <p className="eyebrow mb-1">Plano</p>
            <p className="font-display text-lg">Premium</p>
            <p className="text-[10px] text-muted-foreground mt-1">Renova em 12 dias</p>
          </div>
          <NavLink to="/" className="mt-4 flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition">
            <ChevronLeft className="h-3 w-3" /> Voltar ao site
          </NavLink>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col relative z-10 min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-20 glass border-b border-border">
          <div className="flex items-center justify-between gap-4 px-6 lg:px-10 py-4">
            <div>
              <p className="eyebrow">Painel</p>
              <h1 className="font-display text-2xl md:text-3xl">{current?.label ?? "Admin"}</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 glass-card px-3 py-2 w-72">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input className="bg-transparent text-sm outline-none flex-1 placeholder:text-muted-foreground" placeholder="Buscar cliente, serviço..." />
                <kbd className="text-[10px] text-muted-foreground border border-border px-1.5 py-0.5 rounded-sm">⌘K</kbd>
              </div>
              <button className="relative glass-card h-10 w-10 grid place-items-center text-muted-foreground hover:text-primary transition" aria-label="Notificações">
                <Bell className="h-4 w-4" strokeWidth={1.5} />
                <span className="absolute top-2 right-2 h-1.5 w-1.5 bg-primary rounded-full animate-pulse-glow" />
              </button>
              <div className="flex items-center gap-3 pl-3 border-l border-border">
                <div className="text-right hidden sm:block">
                  <p className="text-sm text-foreground">Isadora V.</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em]">Co-fundadora</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-gold-gradient grid place-items-center text-primary-foreground font-display text-sm">IV</div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 lg:p-10 overflow-x-hidden">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
