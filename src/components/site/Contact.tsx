import { useState } from "react";
import { Calendar as CalendarIcon, Mail, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Contact = () => {
  const [date, setDate] = useState<Date | undefined>();
  const [service, setService] = useState<string>("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!service || !date) {
      toast.error("Selecione um serviço e uma data");
      return;
    }
    toast.success("Reserva solicitada", {
      description: "Em breve entraremos em contato para confirmar.",
    });
    (e.target as HTMLFormElement).reset();
    setDate(undefined);
    setService("");
  };

  return (
    <section id="contato" className="relative py-28 md:py-40">
      <div className="container grid lg:grid-cols-2 gap-16">
        <div>
          <p className="eyebrow mb-5">Reserve sua visita</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
            Vamos <span className="italic text-gold">desenhar</span> seu próximo cabelo?
          </h2>
          <div className="gold-divider w-20 my-8" />
          <p className="text-muted-foreground font-light text-lg leading-relaxed">
            Conte-nos sobre você. Em até 2 horas úteis, nossa concierge confirma o melhor horário
            com o profissional ideal para o seu pedido.
          </p>

          <ul className="mt-12 space-y-6">
            <li className="flex items-start gap-5">
              <MapPin className="h-5 w-5 text-primary mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-foreground">Rua das Magnólias, 248 — Jardins</p>
                <p className="text-sm text-muted-foreground">São Paulo · SP · 01403-000</p>
              </div>
            </li>
            <li className="flex items-start gap-5">
              <Phone className="h-5 w-5 text-primary mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-foreground">+55 (11) 4002-8922</p>
                <p className="text-sm text-muted-foreground">Whatsapp · Voz</p>
              </div>
            </li>
            <li className="flex items-start gap-5">
              <Mail className="h-5 w-5 text-primary mt-1 shrink-0" strokeWidth={1.5} />
              <p className="text-foreground">concierge@maisonaure.com</p>
            </li>
            <li className="flex items-start gap-5">
              <Clock className="h-5 w-5 text-primary mt-1 shrink-0" strokeWidth={1.5} />
              <div className="text-sm">
                <p className="text-foreground">Ter — Sex · 10h às 21h</p>
                <p className="text-foreground">Sáb · 9h às 19h</p>
                <p className="text-muted-foreground">Dom e Seg · fechado</p>
              </div>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="glass-card p-8 md:p-10 space-y-6">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="eyebrow">Nome</Label>
              <Input id="name" required placeholder="Seu nome completo" className="bg-background/40 border-border h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="eyebrow">Telefone</Label>
              <Input id="phone" required placeholder="(11) 90000-0000" className="bg-background/40 border-border h-12" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="eyebrow">E-mail</Label>
            <Input id="email" type="email" required placeholder="voce@email.com" className="bg-background/40 border-border h-12" />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label className="eyebrow">Serviço</Label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger className="bg-background/40 border-border h-12">
                  <SelectValue placeholder="Escolha um serviço" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="corte">Corte Autoral</SelectItem>
                  <SelectItem value="coloracao">Coloração & Mechas</SelectItem>
                  <SelectItem value="tratamento">Tratamentos Premium</SelectItem>
                  <SelectItem value="penteado">Penteado / Noiva</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="eyebrow">Data desejada</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "w-full h-12 justify-start text-left font-normal bg-background/40 border-border",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP", { locale: ptBR }) : "Selecionar"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                    initialFocus
                    locale={ptBR}
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="msg" className="eyebrow">Conte-nos sobre você</Label>
            <Textarea id="msg" rows={4} placeholder="Tipo de cabelo, referências, ocasião..." className="bg-background/40 border-border resize-none" />
          </div>

          <Button type="submit" variant="luxe" size="lg" className="w-full">
            Solicitar reserva
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            Ao enviar você concorda em receber o contato da nossa concierge.
          </p>
        </form>
      </div>
    </section>
  );
};
