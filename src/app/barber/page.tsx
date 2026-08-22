"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Clock, CheckCircle2, MoreHorizontal, User, DollarSign, TrendingUp, Award, Scissors, Camera, Share2, Target, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const agendaItems = [
  { id: 1, time: "10:00 AM", client: "Martín López", service: "Corte Clásico", status: "completed", avatar: "https://i.pravatar.cc/150?u=1" },
  { id: 2, time: "11:00 AM", client: "Roberto Gómez", service: "Corte + Barba", status: "in-progress", avatar: "https://i.pravatar.cc/150?u=2" },
  { id: 3, time: "12:30 PM", client: "Bloqueo", service: "Almuerzo", status: "blocked", avatar: null },
  { id: 4, time: "01:30 PM", client: "Sebastián M.", service: "Perfilado", status: "waiting", avatar: "https://i.pravatar.cc/150?u=3" },
  { id: 5, time: "02:15 PM", client: "Sin Cita", service: "Corte Express", status: "waiting", avatar: null },
];

export default function BarberPortal() {
  const [selectedClient, setSelectedClient] = useState<any>(null);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 flex flex-col lg:flex-row gap-8">
      {/* SIDEBAR: METRICS & GAMIFICATION */}
      <aside className="w-full lg:w-80 space-y-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 border-2 border-primary">
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-heading text-xl text-primary font-bold">Alejandro M.</h2>
              <p className="text-sm text-muted-foreground">Master Barber</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => toast("Enlace copiado al portapapeles")} title="Compartir Portafolio">
            <Share2 className="w-5 h-5 text-primary" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card className="border-primary/20 bg-card/50 backdrop-blur">
            <CardHeader className="pb-2 p-4">
              <CardTitle className="text-xs font-sans font-medium text-muted-foreground flex items-center">
                <DollarSign className="w-4 h-4 mr-1 text-primary" /> Ingresos
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-xl font-heading font-bold text-primary">Bs. 185.00</div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/50 backdrop-blur">
            <CardHeader className="pb-2 p-4">
              <CardTitle className="text-xs font-sans font-medium text-muted-foreground flex items-center">
                <Award className="w-4 h-4 mr-1 text-primary" /> Propinas
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-xl font-heading font-bold text-primary">Bs. 42.50</div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-primary/20 bg-card/50 backdrop-blur">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-sans font-medium text-muted-foreground flex items-center">
              <Heart className="w-4 h-4 mr-1 text-primary" /> Retención de Clientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between mb-2">
              <div className="text-3xl font-heading font-bold text-primary">82%</div>
              <Badge variant="outline" className="border-green-500 text-green-500 bg-green-500/10">Top 10%</Badge>
            </div>
            <p className="text-xs text-muted-foreground">De 45 clientes atendidos este mes, 37 volvieron a agendar contigo.</p>
          </CardContent>
        </Card>

        {/* GAMIFICACIÓN: DESAFÍOS */}
        <Card className="border-primary/50 bg-primary/5 backdrop-blur relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Target className="w-16 h-16 text-primary" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-sans font-medium text-primary flex items-center">
              <Target className="w-4 h-4 mr-1" /> Desafío de la Semana
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h4 className="font-bold text-foreground mb-1">Vende 5 Aceites para Barba</h4>
            <p className="text-xs text-muted-foreground mb-3">Recompensa: +5% extra de comisión en todos tus cortes del sábado.</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-primary font-medium">Progreso: 3 / 5</span>
                <span className="text-muted-foreground">60%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "60%" }} transition={{ duration: 1 }}
                  className="h-full bg-primary rounded-full"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </aside>

      {/* MAIN CONTENT: AGENDA */}
      <main className="flex-1 min-w-0">
        <div className="flex flex-col gap-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
            <div>
              <h1 className="font-heading text-3xl text-primary font-bold">Mi Agenda</h1>
              <p className="text-muted-foreground font-sans mt-1">Octubre 2026</p>
            </div>
            <Button 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary/10 shrink-0"
              onClick={() => toast.success("Horario bloqueado", { description: "Se ha bloqueado la siguiente franja disponible de 30 min." })}
            >
              Bloquear Tiempo
            </Button>
          </div>
          
          {/* Selector de Días (Próximos días) */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            {[
              { day: "Lun", date: "23", active: false },
              { day: "Mar", date: "24", active: true },
              { day: "Mié", date: "25", active: false },
              { day: "Jue", date: "26", active: false },
              { day: "Vie", date: "27", active: false },
              { day: "Sáb", date: "28", active: false },
            ].map(d => (
              <div 
                key={d.date} 
                onClick={() => toast(`Cargando agenda del ${d.day} ${d.date}...`)}
                className={`flex flex-col items-center justify-center min-w-[70px] h-[80px] rounded-2xl border cursor-pointer transition-all duration-300 ${
                  d.active 
                    ? 'border-primary bg-primary/20 text-primary shadow-[0_0_20px_rgba(197,168,128,0.2)]' 
                    : 'border-secondary/50 bg-secondary/10 hover:border-primary/50 text-muted-foreground hover:bg-secondary/20 hover:text-foreground'
                }`}
              >
                <span className="text-xs mb-1 font-medium tracking-wider">{d.day}</span>
                <span className="font-heading text-2xl font-bold">{d.date}</span>
              </div>
            ))}
          </div>
        </div>

        <Card className="border-primary/20 bg-card/50 backdrop-blur">
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-200px)] w-full rounded-md">
              <div className="p-4 md:p-6 relative">
                {/* Línea vertical del timeline */}
                <div className="absolute left-[78px] md:left-[94px] top-8 bottom-8 w-px bg-secondary/50"></div>
                
                <div className="space-y-6">
                  {agendaItems.map((item, index) => (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      key={item.id}
                      className="relative flex items-stretch gap-4 md:gap-6"
                    >
                      {/* Hora */}
                      <div className="w-14 md:w-16 text-right shrink-0 pt-4 relative z-10">
                        <span className={`text-sm font-bold block ${item.status === 'in-progress' ? 'text-primary' : 'text-foreground'}`}>{item.time.split(' ')[0]}</span>
                        <span className="text-xs text-muted-foreground">{item.time.split(' ')[1]}</span>
                      </div>
                      
                      {/* Nodo del Timeline */}
                      <div className="relative z-10 flex items-start justify-center pt-[22px] w-4 shrink-0">
                        <div className={`w-3 h-3 rounded-full outline outline-4 outline-background ${
                          item.status === 'in-progress' ? 'bg-primary shadow-[0_0_10px_rgba(197,168,128,0.8)]' : 
                          item.status === 'completed' ? 'bg-green-500/50' : 
                          'bg-secondary'
                        }`} />
                      </div>

                      {/* Tarjeta de la Cita */}
                      <div className="flex-1 min-w-0 pb-2">
                        <Dialog>
                          <DialogTrigger className="w-full text-left focus:outline-none">
                            <div 
                              className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                                item.status === 'in-progress' ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(197,168,128,0.15)]' :
                                item.status === 'blocked' ? 'border-secondary/50 bg-secondary/10 opacity-70' :
                                item.status === 'completed' ? 'border-secondary/50 bg-secondary/5 opacity-50 hover:bg-secondary/10' :
                                'border-secondary hover:border-primary/50 bg-secondary/20 hover:bg-secondary/30'
                              }`}
                            >
                              {item.avatar ? (
                                <Avatar className="w-12 h-12 border border-primary/20 shrink-0 shadow-sm">
                                  <AvatarImage src={item.avatar} />
                                  <AvatarFallback><User className="w-4 h-4" /></AvatarFallback>
                                </Avatar>
                              ) : (
                                <div className="w-12 h-12 shrink-0 rounded-full bg-secondary/50 flex items-center justify-center border border-primary/10">
                                  <Scissors className="w-5 h-5 text-muted-foreground" />
                                </div>
                              )}

                              <div className="flex-1 text-left truncate">
                                <h4 className="font-medium text-base truncate text-foreground">{item.client}</h4>
                                <p className="text-sm text-muted-foreground flex items-center mt-0.5 truncate">
                                  {item.service}
                                </p>
                              </div>

                              <div className="shrink-0 pl-2">
                                {item.status === 'completed' && <CheckCircle2 className="w-5 h-5 text-green-500/70" />}
                                {item.status === 'in-progress' && <Badge className="bg-primary text-primary-foreground hover:bg-primary px-3 py-1">En Silla</Badge>}
                                {item.status === 'waiting' && <Badge variant="outline" className="text-muted-foreground border-secondary bg-background/50">Esperando</Badge>}
                                {item.status === 'blocked' && <Badge variant="outline" className="text-muted-foreground border-secondary/50 opacity-50">Bloqueo</Badge>}
                              </div>
                            </div>
                          </DialogTrigger>
                          
                          {/* CLIENT TECHNICAL FILE MODAL */}
                          {item.status !== 'blocked' && (
                            <DialogContent className="sm:max-w-[500px] border-primary/20 bg-card">
                              <DialogHeader>
                                <DialogTitle className="font-heading text-2xl text-primary flex items-center gap-3">
                                  {item.avatar && (
                                    <Avatar className="w-10 h-10 border-2 border-primary">
                                      <AvatarImage src={item.avatar} />
                                    </Avatar>
                                  )}
                                  {item.client}
                                </DialogTitle>
                                <DialogDescription>
                                  Ficha técnica y preferencias del cliente.
                                </DialogDescription>
                              </DialogHeader>
                              
                              <div className="space-y-6 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="p-3 bg-secondary/30 rounded-lg border border-secondary">
                                    <span className="text-xs text-muted-foreground block mb-1">Corte Habitual</span>
                                    <span className="font-medium text-sm">Degradado Medio (Fade)</span>
                                  </div>
                                  <div className="p-3 bg-secondary/30 rounded-lg border border-secondary">
                                    <span className="text-xs text-muted-foreground block mb-1">Máquinas</span>
                                    <span className="font-medium text-sm">#0.5 a #2 en laterales</span>
                                  </div>
                                </div>
                                
                                <div>
                                  <h4 className="text-sm font-medium mb-2 text-primary">La Receta (Notas Técnicas)</h4>
                                  <p className="text-sm text-muted-foreground bg-secondary/10 p-3 rounded-lg border border-secondary border-l-2 border-l-primary leading-relaxed">
                                    Remolino en la coronilla hacia la derecha. Dejar peso en la zona parietal para evitar que se levante. 
                                    Usa navaja para perfilar patillas (cuadradas). Producto: Cera mate, peinado con textura hacia adelante.
                                  </p>
                                </div>

                                <div>
                                  <h4 className="text-sm font-medium mb-2 text-primary">Preferencias Personales</h4>
                                  <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline" className="border-secondary text-muted-foreground">Café expresso sin azúcar</Badge>
                                    <Badge variant="outline" className="border-secondary text-muted-foreground">Poco conversador</Badge>
                                    <Badge variant="outline" className="border-secondary text-muted-foreground">Piel sensible (cuello)</Badge>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex justify-end gap-2 pt-4 border-t border-secondary">
                                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                                  Añadir Nota
                                </Button>
                                <Button 
                                  variant="outline" 
                                  className="border-primary text-primary hover:bg-primary/10"
                                  onClick={() => toast("Cámara abierta", { description: "Toma la foto del resultado final para el Look Book." })}
                                >
                                  <Camera className="w-4 h-4 mr-2" /> Foto Final
                                </Button>
                                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                                  Servicio Completado
                                </Button>
                              </div>
                            </DialogContent>
                          )}
                        </Dialog>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
