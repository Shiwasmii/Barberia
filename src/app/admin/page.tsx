"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { 
  DollarSign, Package, AlertTriangle, 
  TrendingUp, BarChart3, Megaphone, Send, Percent, Calendar
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const barbers = [
  { id: 1, name: "Alejandro M.", status: "busy", clientsQueue: 2, todayEarnings: 185, type: "Comisión (60%)", generated: 308.33 },
  { id: 2, name: "Carlos T.", status: "free", clientsQueue: 0, todayEarnings: 120, type: "Alquiler (Bs. 200/sem)", generated: 120.00 },
  { id: 3, name: "David S.", status: "busy", clientsQueue: 1, todayEarnings: 210, type: "Comisión (60%)", generated: 350.00 },
];

const inventory = [
  { id: 1, name: "Pomada Mate Reuzel", stock: 12, minStock: 5, category: "Reventa", price: 18.00 },
  { id: 2, name: "Aceite para Barba Suavecito", stock: 8, minStock: 10, category: "Reventa", price: 15.00 },
  { id: 3, name: "Cuchillas Derby Premium (Caja)", stock: 2, minStock: 5, category: "Insumo", price: 8.50 },
  { id: 4, name: "Gel de Afeitar Elegance", stock: 4, minStock: 3, category: "Insumo", price: 12.00 },
];

const revenueData = [
  { name: 'Lun', ingresos: 400, gastos: 240 },
  { name: 'Mar', ingresos: 300, gastos: 139 },
  { name: 'Mie', ingresos: 200, gastos: 980 },
  { name: 'Jue', ingresos: 278, gastos: 390 },
  { name: 'Vie', ingresos: 189, gastos: 480 },
  { name: 'Sab', ingresos: 239, gastos: 380 },
  { name: 'Dom', ingresos: 349, gastos: 430 },
];

const performanceData = [
  { name: 'Alejandro', cortes: 45, productos: 12 },
  { name: 'Carlos', cortes: 32, productos: 5 },
  { name: 'David', cortes: 50, productos: 8 },
];

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState("finance");

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <header className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-heading text-3xl text-primary font-bold flex items-center">
            <BarChart3 className="w-8 h-8 mr-3" /> Dashboard Administrativo
          </h1>
          <p className="text-muted-foreground font-sans mt-1">Reportes financieros, marketing e inventario.</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <Tabs defaultValue="finance" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 bg-secondary/50 border border-primary/10 mb-8 h-12">
            <TabsTrigger value="finance" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
              <DollarSign className="w-4 h-4 mr-2" /> Finanzas & Nómina
            </TabsTrigger>
            <TabsTrigger value="inventory" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
              <Package className="w-4 h-4 mr-2" /> Inventario
            </TabsTrigger>
            <TabsTrigger value="marketing" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-sans">
              <Megaphone className="w-4 h-4 mr-2" /> Marketing
            </TabsTrigger>
          </TabsList>

          {/* TAB: FINANCE & PAYROLL */}
          <TabsContent value="finance" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <Card className="border-primary/20 bg-card/50 backdrop-blur md:col-span-1">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary">Ingresos del Día</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-heading font-bold text-primary mb-2">Bs. 845.00</div>
                  <div className="flex items-center text-sm text-green-500 mb-6">
                    <TrendingUp className="w-4 h-4 mr-1" /> +15% respecto a ayer
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Servicios</span>
                      <span>Bs. 720.00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Productos</span>
                      <span>Bs. 125.00</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-card/50 backdrop-blur md:col-span-2">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary">Tendencia Semanal</CardTitle>
                  <CardDescription>Comparativa de ingresos y gastos.</CardDescription>
                </CardHeader>
                <CardContent className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip contentStyle={{ backgroundColor: '#1E2227', borderColor: '#C88A58' }} />
                      <Legend />
                      <Line type="monotone" dataKey="ingresos" stroke="#C88A58" strokeWidth={2} activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="gastos" stroke="#e11d48" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Liquidación de Barberos */}
              <Card className="border-primary/20 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary">Nómina y Sillas</CardTitle>
                  <CardDescription>Liquidación al final de la jornada</CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[250px] pr-4">
                    <div className="space-y-4">
                      {barbers.map(barber => (
                        <div key={barber.id} className="flex flex-col sm:flex-row justify-between p-4 border border-secondary rounded-xl bg-secondary/10 gap-4">
                          <div>
                            <h4 className="font-medium text-sm">{barber.name}</h4>
                            <p className="text-xs text-muted-foreground">{barber.type}</p>
                          </div>
                          
                          <div className="flex items-center gap-6">
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground mb-1">Total Generado</p>
                              <p className="font-medium">Bs. {barber.generated.toFixed(2)}</p>
                            </div>
                            
                            <Separator orientation="vertical" className="h-8 bg-secondary" />
                            
                            <div className="text-right">
                              <p className="text-xs text-primary mb-1">A Pagar / Cobrar</p>
                              {barber.type.includes("Comisión") ? (
                                <p className="font-bold text-green-500">Bs. {(barber.todayEarnings).toFixed(2)}</p>
                              ) : (
                                <p className="font-bold text-orange-500">-Bs. 200.00</p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Rendimiento por Barbero */}
              <Card className="border-primary/20 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary">Rendimiento (Semanal)</CardTitle>
                  <CardDescription>Cortes vs Venta de Productos</CardDescription>
                </CardHeader>
                <CardContent className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip contentStyle={{ backgroundColor: '#1E2227', borderColor: '#C88A58' }} />
                      <Legend />
                      <Bar dataKey="cortes" fill="#C88A58" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="productos" fill="#38A169" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB: INVENTORY */}
          <TabsContent value="inventory" className="space-y-6">
            <Card className="border-primary/20 bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-heading text-xl text-primary">Control de Inventario</CardTitle>
                  <CardDescription>Alertas de stock y gestión de insumos</CardDescription>
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Realizar Pedido
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {inventory.map(item => {
                    const isLowStock = item.stock <= item.minStock;
                    return (
                      <div key={item.id} className={`p-4 rounded-xl border flex justify-between items-center ${isLowStock ? 'border-destructive/50 bg-destructive/10' : 'border-secondary bg-secondary/10'}`}>
                        <div>
                          <div className="flex items-center gap-2">
                            <h5 className="font-medium text-sm">{item.name}</h5>
                            {isLowStock && (
                              <Badge variant="outline" className="border-destructive/50 text-destructive bg-destructive/10">
                                <AlertTriangle className="w-3 h-3 mr-1" /> Reabastecer
                              </Badge>
                            )}
                          </div>
                          <div className="flex gap-2 mt-1">
                            <span className="text-xs text-muted-foreground">{item.category}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-primary">Valor Venta: Bs. {item.price.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`text-2xl font-heading font-bold ${isLowStock ? 'text-destructive' : 'text-foreground'}`}>
                            {item.stock}
                          </span>
                          <span className="text-xs text-muted-foreground block">unidades</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB: MARKETING */}
          <TabsContent value="marketing" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <Card className="border-primary/20 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary flex items-center">
                    <Send className="w-5 h-5 mr-2" /> Campañas SMS / WhatsApp
                  </CardTitle>
                  <CardDescription>Envía promociones a clientes que no asisten hace más de 30 días.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-secondary rounded-xl bg-secondary/10">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold">Campaña "Te extrañamos"</h4>
                      <Badge className="bg-primary/20 text-primary border-none">120 Destinatarios</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground italic mb-4">
                      "Hola [Nombre], hace tiempo no te vemos por Barbería MU. Vuelve esta semana y obtén un 15% OFF en tu corte."
                    </p>
                    <Button 
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => toast.success("Campaña iniciada", { description: "Enviando mensajes a 120 clientes." })}
                    >
                      Enviar Campaña Ahora
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary flex items-center">
                    <Percent className="w-5 h-5 mr-2" /> Cupones y Descuentos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input placeholder="Ej. PRIMAVERA20" className="bg-secondary/20 border-secondary focus-visible:ring-primary" />
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      Crear Cupón
                    </Button>
                  </div>
                  
                  <div className="space-y-2 mt-4">
                    <div className="flex justify-between items-center p-3 border border-secondary rounded-lg bg-secondary/10">
                      <div>
                        <span className="font-bold text-foreground">PRIMERA-VEZ</span>
                        <p className="text-xs text-muted-foreground">10% OFF • Vence: 31/12</p>
                      </div>
                      <Badge className="bg-green-500/20 text-green-500 border-none">Activo</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border border-secondary rounded-lg bg-secondary/10">
                      <div>
                        <span className="font-bold text-foreground">CUMPLEAÑOS</span>
                        <p className="text-xs text-muted-foreground">Gratis lavado • Vence: 31/12</p>
                      </div>
                      <Badge className="bg-green-500/20 text-green-500 border-none">Activo</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
