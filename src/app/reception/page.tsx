"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { 
  Users, Package, Plus, Search, Scissors, ShoppingBag, Clock, MonitorSmartphone, CheckSquare, XSquare, SearchCode 
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const barbers = [
  { id: 1, name: "Alejandro M.", status: "busy", clientsQueue: 2, todayEarnings: 185, type: "Commission 60/40", checkedIn: true },
  { id: 2, name: "Carlos T.", status: "free", clientsQueue: 0, todayEarnings: 120, type: "Chair Rental (Bs. 200/wk)", checkedIn: true },
  { id: 3, name: "David S.", status: "busy", clientsQueue: 1, todayEarnings: 210, type: "Commission 60/40", checkedIn: false },
];

const walkinQueue = [
  { id: 1, name: "Sin Cita #14", waitTime: "15 min", service: "Corte Clásico" },
  { id: 2, name: "Sin Cita #15", waitTime: "5 min", service: "Perfilado de Barba" },
];

export default function ReceptionPortal() {
  const [activeTab, setActiveTab] = useState("pos");
  const [cart, setCart] = useState<any[]>([]);

  const handleCharge = () => {
    toast.success("Cobro realizado con éxito", { description: "Recibo enviado al cliente." });
    setCart([]);
  };

  const addToCart = (item: any) => {
    setCart([...cart, item]);
    toast(`Añadido: ${item.name}`);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <header className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-heading text-3xl text-primary font-bold flex items-center">
            <MonitorSmartphone className="w-8 h-8 mr-3" /> Recepción & Caja
          </h1>
          <p className="text-muted-foreground font-sans mt-1">Cobros, asignación de turnos y control de staff.</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <Button className="flex-1 md:flex-none bg-primary text-primary-foreground hover:bg-primary/90 h-12 shadow-[0_0_15px_rgba(197,168,128,0.3)]">
            <Plus className="w-5 h-5 mr-2" /> Nuevo Sin Cita
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-secondary/50 border border-primary/10 mb-8 h-12">
            <TabsTrigger value="pos" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
              <Package className="w-4 h-4 mr-2" /> POS & Cobro
            </TabsTrigger>
            <TabsTrigger value="queue" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
              <Users className="w-4 h-4 mr-2" /> Fila Virtual
            </TabsTrigger>
            <TabsTrigger value="staff" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
              <CheckSquare className="w-4 h-4 mr-2" /> Asistencia Staff
            </TabsTrigger>
          </TabsList>

          {/* TAB: POS & COBRO */}
          <TabsContent value="pos" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Productos y Servicios para añadir */}
              <Card className="border-primary/20 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary">Catálogo</CardTitle>
                  <CardDescription>Añade servicios o productos al carrito del cliente.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 mb-6">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="Buscar (ej. Pomada, Corte)..." className="pl-9 bg-secondary/20 border-secondary focus-visible:ring-primary" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      variant="outline" 
                      className="h-20 flex flex-col items-center justify-center border-secondary hover:border-primary/50 bg-secondary/10"
                      onClick={() => addToCart({ name: "Corte Clásico", price: 25 })}
                    >
                      <Scissors className="w-6 h-6 mb-2 text-primary" />
                      <span className="text-xs">Corte (Bs. 25)</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-20 flex flex-col items-center justify-center border-secondary hover:border-primary/50 bg-secondary/10"
                      onClick={() => addToCart({ name: "Pomada Reuzel", price: 18 })}
                    >
                      <ShoppingBag className="w-6 h-6 mb-2 text-primary" />
                      <span className="text-xs">Pomada (Bs. 18)</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-20 flex flex-col items-center justify-center border-secondary hover:border-primary/50 bg-secondary/10"
                      onClick={() => addToCart({ name: "Combo Premium", price: 35 })}
                    >
                      <Scissors className="w-6 h-6 mb-2 text-primary" />
                      <span className="text-xs">Combo (Bs. 35)</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-20 flex flex-col items-center justify-center border-secondary hover:border-primary/50 bg-secondary/10"
                      onClick={() => addToCart({ name: "Aceite Barba", price: 15 })}
                    >
                      <ShoppingBag className="w-6 h-6 mb-2 text-primary" />
                      <span className="text-xs">Aceite (Bs. 15)</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Carrito de Compra */}
              <Card className="border-primary/20 bg-card/50 backdrop-blur flex flex-col">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary">Caja Registradora</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="bg-secondary/10 rounded-xl p-4 border border-secondary mb-4 flex-1 overflow-y-auto max-h-[300px]">
                    {cart.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-muted-foreground text-sm opacity-50">
                        <Package className="w-10 h-10 mb-2" />
                        El carrito está vacío
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {cart.map((item, i) => (
                          <div key={i} className="flex justify-between items-center bg-background p-3 rounded-lg border border-secondary">
                            <span className="text-sm font-medium">{item.name}</span>
                            <span className="text-primary font-bold">Bs. {item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-between items-end mb-4 pt-4 border-t border-secondary">
                    <span className="text-lg font-medium text-muted-foreground">Total:</span>
                    <span className="text-3xl font-heading text-primary font-bold">Bs. {total.toFixed(2)}</span>
                  </div>

                  <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg shadow-[0_0_20px_rgba(197,168,128,0.2)]" 
                    disabled={cart.length === 0}
                    onClick={handleCharge}
                  >
                    Cobrar Bs. {total.toFixed(2)}
                  </Button>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          {/* TAB: QUEUE & WALK-INS */}
          <TabsContent value="queue" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-primary/20 bg-card/50 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl text-primary">Estado de Barberos</CardTitle>
                    <CardDescription>Asigna clientes sin cita al próximo barbero disponible</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {barbers.map(barber => (
                        <div key={barber.id} className="p-4 rounded-xl border border-secondary bg-secondary/20 flex flex-col justify-between">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="w-10 h-10 border border-primary/20">
                                <AvatarFallback>{barber.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-medium text-sm">{barber.name}</h4>
                                <p className="text-xs text-muted-foreground">{barber.type}</p>
                              </div>
                            </div>
                            <Badge variant="outline" className={barber.status === 'free' ? 'border-green-500/50 text-green-500' : 'border-orange-500/50 text-orange-500'}>
                              {barber.status === 'free' ? 'Libre' : 'Ocupado'}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center justify-between mt-auto pt-4 border-t border-secondary/50">
                            <span className="text-xs text-muted-foreground">{barber.clientsQueue} en espera</span>
                            <Button size="sm" variant={barber.status === 'free' ? 'default' : 'outline'} className={barber.status === 'free' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-primary/50 text-primary hover:bg-primary/10'}>
                              Asignar Turno
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-primary/20 bg-card/50 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl text-primary flex justify-between items-center">
                      Fila Sin Cita
                      <Badge className="bg-primary text-primary-foreground">{walkinQueue.length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {walkinQueue.map((client, i) => (
                        <motion.div 
                          key={client.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="p-3 rounded-lg border border-secondary bg-secondary/10"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="font-medium text-sm">{client.name}</h5>
                            <span className="text-xs font-medium text-orange-400 bg-orange-400/10 px-2 py-0.5 rounded-full flex items-center">
                              <Clock className="w-3 h-3 mr-1" /> {client.waitTime}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">{client.service}</p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* TAB: STAFF ASSISTANCE */}
          <TabsContent value="staff">
            <Card className="border-primary/20 bg-card/50 backdrop-blur max-w-3xl mx-auto">
              <CardHeader>
                <CardTitle className="font-heading text-xl text-primary flex items-center">
                  <Clock className="w-5 h-5 mr-2" /> Control de Asistencia (Check-in)
                </CardTitle>
                <CardDescription>Registro de llegada y salida del personal operativo.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {barbers.map(barber => (
                    <div key={barber.id} className="flex flex-col sm:flex-row justify-between items-center p-4 border border-secondary rounded-xl bg-secondary/10 gap-4">
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        <Avatar className="w-12 h-12 border border-primary/20">
                          <AvatarFallback>{barber.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium text-foreground">{barber.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            {barber.checkedIn ? (
                              <Badge variant="outline" className="border-green-500 text-green-500 bg-green-500/10 text-[10px]">
                                Turno Activo
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="border-destructive/50 text-destructive text-[10px]">
                                Fuera de Turno
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 w-full sm:w-auto">
                        <Button 
                          variant={barber.checkedIn ? "outline" : "default"} 
                          className={`flex-1 sm:flex-none ${barber.checkedIn ? 'border-primary/50 text-primary opacity-50' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
                          disabled={barber.checkedIn}
                          onClick={() => toast.success(`Entrada registrada: ${barber.name}`)}
                        >
                          Check-in
                        </Button>
                        <Button 
                          variant={!barber.checkedIn ? "outline" : "destructive"} 
                          className={`flex-1 sm:flex-none ${!barber.checkedIn ? 'border-destructive/50 text-destructive opacity-50' : ''}`}
                          disabled={!barber.checkedIn}
                          onClick={() => toast.success(`Salida registrada: ${barber.name}`)}
                        >
                          Check-out
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
