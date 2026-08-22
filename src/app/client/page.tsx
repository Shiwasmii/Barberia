"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Scissors, User, CreditCard, ChevronRight, Clock, Star, Camera, Crown, Wallet, Users, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const services = [
  { id: "corte", name: "Corte Clásico", price: "Bs. 25", duration: "45 min" },
  { id: "barba", name: "Perfilado de Barba", price: "Bs. 15", duration: "30 min" },
  { id: "combo", name: "Combo Premium", price: "Bs. 35", duration: "1h 15m" },
  { id: "exfoliacion", name: "Exfoliación Facial", price: "Bs. 20", duration: "30 min" },
];

const barbers = [
  { id: "b1", name: "Alejandro M.", rating: "4.9", image: "https://i.pravatar.cc/150?u=a042581f4e29026704d", tags: ["Fades", "Barbas largas"] },
  { id: "b2", name: "Carlos T.", rating: "4.8", image: "https://i.pravatar.cc/150?u=a042581f4e29026704e", tags: ["Clásicos", "Navaja"] },
  { id: "b3", name: "David S.", rating: "5.0", image: "https://i.pravatar.cc/150?u=a042581f4e29026704f", tags: ["Estilos modernos"] },
];

const timeSlots = ["10:00 AM", "11:00 AM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM"];

export default function ClientPortal() {
  const [activeTab, setActiveTab] = useState("booking");
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  const [tip, setTip] = useState(15);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [inQueue, setInQueue] = useState(false);

  const handleBook = () => {
    toast.success("¡Reserva confirmada!", {
      description: "Te hemos enviado un recordatorio por WhatsApp.",
    });
    setStep(1);
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedTime(null);
  };

  const handleBookSame = (serviceId: string) => {
    setSelectedService(serviceId);
    setActiveTab("booking");
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <header className="max-w-4xl mx-auto flex items-center justify-between mb-8">
        <h1 className="font-heading text-2xl text-primary font-bold">Barbería MU</h1>
        <div className="flex items-center gap-2">
          <Avatar className="border-2 border-primary/20 cursor-pointer">
            <AvatarImage src="https://i.pravatar.cc/150?u=user" />
            <AvatarFallback>MC</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <main className="max-w-4xl mx-auto space-y-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          
          <ScrollArea className="w-full max-w-4xl mx-auto mb-8 bg-secondary/50 border border-primary/10 rounded-lg">
            <TabsList className="flex w-max h-12 bg-transparent p-1">
              <TabsTrigger value="booking" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
                <CalendarDays className="w-4 h-4 mr-2" /> Reserva Express
              </TabsTrigger>
              <TabsTrigger value="lookbook" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
                <ImageIcon className="w-4 h-4 mr-2" /> Look Book
              </TabsTrigger>
              <TabsTrigger value="profile" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
                <User className="w-4 h-4 mr-2" /> Perfil & Suscripción
              </TabsTrigger>
              <TabsTrigger value="walkin" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
                <Users className="w-4 h-4 mr-2" /> Fila Virtual
              </TabsTrigger>
              <TabsTrigger value="checkout" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
                <CreditCard className="w-4 h-4 mr-2" /> Pago
              </TabsTrigger>
            </TabsList>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>

          {/* TAB: BOOKING */}
          <TabsContent value="booking">
            <Card className="border-primary/20 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="font-heading text-xl text-primary flex items-center justify-between">
                  Reserva Express
                  <span className="text-sm font-sans text-muted-foreground font-normal">Paso {step} de 3</span>
                </CardTitle>
                <div className="flex gap-1 mt-2">
                  <div className={`h-1 flex-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-secondary'}`} />
                  <div className={`h-1 flex-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-secondary'}`} />
                  <div className={`h-1 flex-1 rounded-full ${step >= 3 ? 'bg-primary' : 'bg-secondary'}`} />
                </div>
              </CardHeader>
              <CardContent>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <h3 className="font-sans font-medium text-lg">Elige tu servicio</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {services.map((s) => (
                          <div 
                            key={s.id} 
                            onClick={() => setSelectedService(s.id)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex justify-between items-center ${selectedService === s.id ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(197,168,128,0.1)]' : 'border-secondary hover:border-primary/50 bg-secondary/30'}`}
                          >
                            <div>
                              <p className="font-medium">{s.name}</p>
                              <div className="flex items-center text-sm text-muted-foreground mt-1">
                                <Clock className="w-3 h-3 mr-1" /> {s.duration}
                              </div>
                            </div>
                            <span className="text-primary font-bold">{s.price}</span>
                          </div>
                        ))}
                      </div>
                      <Button disabled={!selectedService} onClick={() => setStep(2)} className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                        Siguiente <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <h3 className="font-sans font-medium text-lg">Elige tu barbero</h3>
                      <div className="space-y-3">
                        {barbers.map((b) => (
                          <div 
                            key={b.id} 
                            onClick={() => setSelectedBarber(b.id)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center gap-4 ${selectedBarber === b.id ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(197,168,128,0.1)]' : 'border-secondary hover:border-primary/50 bg-secondary/30'}`}
                          >
                            <Avatar className="w-12 h-12 border border-primary/20">
                              <AvatarImage src={b.image} />
                              <AvatarFallback>B</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <p className="font-medium flex items-center">
                                {b.name} 
                                <span className="ml-2 flex items-center text-xs text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full">
                                  <Star className="w-3 h-3 mr-1 fill-current" /> {b.rating}
                                </span>
                              </p>
                              <div className="flex gap-2 mt-1">
                                {b.tags.map(t => <Badge key={t} variant="outline" className="text-[10px] border-primary/30 text-muted-foreground">{t}</Badge>)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2 mt-6">
                        <Button variant="outline" onClick={() => setStep(1)} className="border-secondary text-foreground hover:bg-secondary">Volver</Button>
                        <Button disabled={!selectedBarber} onClick={() => setStep(3)} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                          Siguiente <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h3 className="font-sans font-medium text-lg">Elige tu horario</h3>
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1 bg-secondary/20 rounded-xl p-2 border border-secondary flex justify-center">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="rounded-md bg-transparent"
                            classNames={{
                              selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                              today: "bg-accent text-accent-foreground",
                            }}
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-muted-foreground mb-3">Horas disponibles</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {timeSlots.map(time => (
                              <Button 
                                key={time} 
                                variant="outline"
                                onClick={() => setSelectedTime(time)}
                                className={`justify-center font-normal ${selectedTime === time ? 'border-primary bg-primary/10 text-primary' : 'border-secondary hover:border-primary/30'}`}
                              >
                                {time}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-4 flex-col sm:flex-row">
                        <Button variant="outline" onClick={() => setStep(2)} className="border-secondary text-foreground hover:bg-secondary">Volver</Button>
                        <Button 
                          disabled={!selectedTime || !date} 
                          onClick={handleBook}
                          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                          Confirmar (Pago en Local)
                        </Button>
                        <Button 
                          disabled={!selectedTime || !date} 
                          onClick={handleBook}
                          variant="secondary"
                          className="flex-1 bg-primary/20 text-primary hover:bg-primary/30 border border-primary/50"
                        >
                          Pagar Reserva (-10%)
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB: LOOK BOOK */}
          <TabsContent value="lookbook">
            <Card className="border-primary/20 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="font-heading text-xl text-primary flex items-center">
                  <Camera className="w-5 h-5 mr-2" /> Mi Look Book
                </CardTitle>
                <CardDescription>Tus estilos anteriores capturados por el barbero.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=400&auto=format&fit=crop", date: "Hace 1 mes", name: "Corte Clásico + Navaja" },
                    { img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=400&auto=format&fit=crop", date: "Hace 3 meses", name: "Fade Alto" },
                  ].map((look, i) => (
                    <div key={i} className="group relative rounded-xl overflow-hidden border border-secondary aspect-square">
                      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${look.img})` }}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                        <p className="text-white font-medium">{look.name}</p>
                        <p className="text-white/70 text-xs mb-3">{look.date}</p>
                        <Button size="sm" onClick={() => handleBookSame('corte')} className="bg-primary/90 text-primary-foreground hover:bg-primary w-full shadow-[0_0_15px_rgba(197,168,128,0.3)]">
                          Quiero este corte
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB: PROFILE & WALLET */}
          <TabsContent value="profile">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Próximas Citas */}
              <Card className="border-primary/20 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="font-heading text-lg text-primary">Próxima Cita</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 border border-primary rounded-xl bg-primary/5 shadow-[0_0_15px_rgba(197,168,128,0.1)]">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-foreground">Mañana, 10:00 AM</p>
                        <p className="text-sm text-muted-foreground">Con Alejandro M.</p>
                      </div>
                      <Badge className="bg-green-500 text-white border-none">Confirmada</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => toast("Cita cancelada")}>
                        Cancelar
                      </Button>
                      <Button variant="outline" className="flex-1 border-primary/50 text-primary hover:bg-primary/10" onClick={() => toast("Solicitud de reprogramación iniciada")}>
                        Reprogramar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Suscripciones */}
              <Card className="border-primary/20 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="font-heading text-lg text-primary flex items-center">
                    <Crown className="w-5 h-5 mr-2" /> Suscripciones & Membresías
                  </CardTitle>
                  <CardDescription>Ahorra dinero con nuestros planes recurrentes.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 border border-primary/30 rounded-xl bg-primary/5 flex flex-col justify-between">
                      <div>
                        <Badge className="bg-primary text-primary-foreground mb-2">Popular</Badge>
                        <h4 className="font-bold text-lg">Gentleman Plan</h4>
                        <p className="text-sm text-muted-foreground mt-1">2 Cortes + 2 Arreglos de barba al mes. 10% en productos.</p>
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <span className="text-2xl font-heading text-primary font-bold">Bs. 70/mes</span>
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">Suscribirme</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB: WALKIN TRACKER */}
          <TabsContent value="walkin">
            <Card className="border-primary/20 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="font-heading text-xl text-primary flex items-center">
                  <Users className="w-5 h-5 mr-2" /> Fila de Espera Virtual
                </CardTitle>
                <CardDescription>Revisa la fila actual en el local y únete antes de salir de casa.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-center py-8">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-primary/30 bg-primary/10 mb-2 shadow-[0_0_30px_rgba(197,168,128,0.2)]">
                  <span className="text-4xl font-heading font-bold text-primary">3</span>
                </div>
                <p className="text-lg">personas esperando en el local</p>
                <p className="text-muted-foreground text-sm">Tiempo estimado de espera: <strong>25 min</strong></p>
                
                {inQueue ? (
                  <div className="mt-8 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                    <p className="text-green-500 font-medium">Estás en la fila. Eres el #4.</p>
                    <p className="text-sm text-muted-foreground mt-1">Dirígete a la sucursal. Te notificaremos cuando tu turno esté cerca.</p>
                    <Button variant="outline" className="mt-4 border-destructive/50 text-destructive hover:bg-destructive/10" onClick={() => setInQueue(false)}>
                      Salir de la fila
                    </Button>
                  </div>
                ) : (
                  <Button 
                    className="w-full max-w-sm mt-8 bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg shadow-[0_0_20px_rgba(197,168,128,0.2)]"
                    onClick={() => {
                      setInQueue(true);
                      toast.success("¡Te has unido a la fila virtual!");
                    }}
                  >
                    Unirme a la fila ahora
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB: CHECKOUT */}
          <TabsContent value="checkout">
            <Card className="border-primary/20 bg-card/50 backdrop-blur relative overflow-hidden">
              <AnimatePresence>
                {checkoutComplete && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 bg-background/95 flex flex-col items-center justify-center text-center p-6"
                  >
                    <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-4">
                      <Scissors className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading text-2xl text-primary mb-2">¡Gracias por tu visita!</h3>
                    <p className="text-muted-foreground">Tu pago y propina se han procesado correctamente.</p>
                    <Button variant="outline" className="mt-6 border-primary text-primary hover:bg-primary/10" onClick={() => setCheckoutComplete(false)}>
                      Cerrar
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <CardHeader>
                <CardTitle className="font-heading text-xl text-primary">Pago Rápido</CardTitle>
                <CardDescription>Paga tu servicio actual y deja propina a tu barbero.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 rounded-xl border border-secondary bg-secondary/20 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Corte Clásico</span>
                    <span>Bs. 25.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Pomada Mate (Reventa)</span>
                    <span>Bs. 18.00</span>
                  </div>
                  <div className="h-px w-full bg-secondary"></div>
                  <div className="flex justify-between font-medium">
                    <span>Subtotal</span>
                    <span>Bs. 43.00</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-3">Añadir Propina</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {[10, 15, 20, 25].map(t => (
                      <Button 
                        key={t}
                        variant="outline"
                        onClick={() => setTip(t)}
                        className={`h-12 ${tip === t ? 'border-primary bg-primary/10 text-primary' : 'border-secondary text-muted-foreground hover:border-primary/50'}`}
                      >
                        {t}%
                      </Button>
                    ))}
                  </div>
                  <div className="flex justify-between mt-3 text-sm text-primary font-medium px-1">
                    <span>Propina calculada:</span>
                    <span>Bs. {(43 * tip / 100).toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-secondary flex justify-between items-end">
                  <span className="text-lg font-medium text-muted-foreground">Total a pagar:</span>
                  <span className="text-3xl font-heading text-primary font-bold">Bs. {(43 + (43 * tip / 100)).toFixed(2)}</span>
                </div>

                <Button 
                  onClick={() => setCheckoutComplete(true)}
                  className="w-full h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 mt-6 shadow-[0_0_20px_rgba(197,168,128,0.2)]"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Pagar con QR
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
