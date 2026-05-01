// Mock data for the admin dashboard (no backend yet).
import { addDays, format, startOfWeek } from "date-fns";

export type AppointmentStatus = "confirmado" | "pendente" | "concluido" | "cancelado";
export type Appointment = {
  id: string;
  client: string;
  service: string;
  professional: string;
  date: Date;
  duration: number;
  price: number;
  status: AppointmentStatus;
};

const today = new Date();
const base = startOfWeek(today, { weekStartsOn: 1 });

export const appointments: Appointment[] = [
  { id: "a1", client: "Camila Andrade",  service: "Balayage Francês",  professional: "Rafael Côrtes",   date: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 30),  duration: 150, price: 480, status: "confirmado" },
  { id: "a2", client: "Beatriz Holanda", service: "Corte Autoral",     professional: "Isadora Vasques", date: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0),  duration: 60,  price: 220, status: "confirmado" },
  { id: "a3", client: "Marina Lopes",    service: "Botox Capilar",     professional: "Joana Lyra",      date: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 13, 30), duration: 90,  price: 320, status: "pendente" },
  { id: "a4", client: "Renata Costa",    service: "Hidratação",        professional: "Joana Lyra",      date: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 15, 0),  duration: 60,  price: 180, status: "confirmado" },
  { id: "a5", client: "Lúcia Tavares",   service: "Penteado Noiva",    professional: "Isadora Vasques", date: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 17, 30), duration: 120, price: 520, status: "confirmado" },
  { id: "a6", client: "Helena Souza",    service: "Mechas",            professional: "Rafael Côrtes",   date: addDays(today, 1), duration: 150, price: 460, status: "pendente" },
  { id: "a7", client: "Patrícia Mendes", service: "Corte + Escova",    professional: "Isadora Vasques", date: addDays(today, 1), duration: 90,  price: 280, status: "confirmado" },
  { id: "a8", client: "Sofia Bianchi",   service: "Coloração Global",  professional: "Rafael Côrtes",   date: addDays(today, 2), duration: 180, price: 540, status: "confirmado" },
];

export const cashflow = {
  todayRevenue: 1720,
  todayExpense: 380,
  monthRevenue: 48230,
  monthExpense: 12640,
  avgTicket: 312,
  series: Array.from({ length: 14 }, (_, i) => {
    const d = addDays(base, i - 7);
    const r = 800 + Math.round(Math.sin(i / 1.6) * 350 + Math.random() * 400);
    const e = 200 + Math.round(Math.random() * 220);
    return { day: format(d, "dd/MM"), receita: Math.max(380, r), despesa: e };
  }),
  recent: [
    { id: "t1", label: "Balayage — Camila Andrade",   value: 480,  type: "in"  as const, when: "Hoje · 11h12" },
    { id: "t2", label: "Compra de coloração L'Oréal", value: -240, type: "out" as const, when: "Hoje · 09h05" },
    { id: "t3", label: "Corte — Beatriz Holanda",     value: 220,  type: "in"  as const, when: "Hoje · 12h44" },
    { id: "t4", label: "Energia elétrica",            value: -140, type: "out" as const, when: "Ontem"        },
    { id: "t5", label: "Penteado — Lúcia Tavares",    value: 520,  type: "in"  as const, when: "Ontem"        },
    { id: "t6", label: "Hidratação — Renata Costa",   value: 180,  type: "in"  as const, when: "Ontem"        },
  ],
};

export type Professional = {
  id: string; name: string; role: string; specialty: string; rating: number; bookingsThisWeek: number; img: string;
};

export type Service = {
  id: string; name: string; category: string; duration: number; price: number; popularity: number;
};

export const professionals: Professional[] = [
  { id: "p1", name: "Isadora Vasques", role: "Master Stylist",      specialty: "Cortes autorais",  rating: 4.9, bookingsThisWeek: 28, img: "/src/assets/team-1.jpg" },
  { id: "p2", name: "Rafael Côrtes",   role: "Diretor de Coloração",specialty: "Balayage francês", rating: 4.8, bookingsThisWeek: 22, img: "/src/assets/team-2.jpg" },
  { id: "p3", name: "Joana Lyra",      role: "Especialista Cachos", specialty: "Curly method",     rating: 5.0, bookingsThisWeek: 19, img: "/src/assets/team-3.jpg" },
];

export const services: Service[] = [
  { id: "s1", name: "Corte Autoral",       category: "Corte",       duration: 60,  price: 220, popularity: 92 },
  { id: "s2", name: "Balayage Francês",    category: "Coloração",   duration: 150, price: 480, popularity: 88 },
  { id: "s3", name: "Coloração Global",    category: "Coloração",   duration: 180, price: 540, popularity: 71 },
  { id: "s4", name: "Botox Capilar",       category: "Tratamento",  duration: 90,  price: 320, popularity: 78 },
  { id: "s5", name: "Hidratação Premium",  category: "Tratamento",  duration: 60,  price: 180, popularity: 84 },
  { id: "s6", name: "Penteado de Noiva",   category: "Penteado",    duration: 120, price: 520, popularity: 64 },
  { id: "s7", name: "Escova Modeladora",   category: "Penteado",    duration: 45,  price: 120, popularity: 95 },
];
