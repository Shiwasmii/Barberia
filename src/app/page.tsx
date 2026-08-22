import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Scissors, CalendarDays, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat bg-blend-overlay bg-black/80">
      <div className="max-w-4xl w-full space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-heading text-primary font-bold tracking-tight">Barbería MU</h1>
          <p className="text-xl text-muted-foreground font-sans max-w-2xl mx-auto">
            Heritage & Craft. Selecciona el portal al que deseas acceder para probar el mockup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          <Card className="bg-card/90 backdrop-blur border-primary/20 hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
                <CalendarDays className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="font-heading text-2xl">Portal Cliente</CardTitle>
              <CardDescription>Reserva de citas, historial "My Look" y pago express.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/client" passHref>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Acceder como Cliente
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-card/90 backdrop-blur border-primary/20 hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
                <Scissors className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="font-heading text-2xl">Portal Barbero</CardTitle>
              <CardDescription>Agenda visual, fichas técnicas y control de comisiones.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/barber" passHref>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Acceder como Barbero
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-card/90 backdrop-blur border-primary/20 hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
                <Scissors className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="font-heading text-2xl">Recepción / Caja</CardTitle>
              <CardDescription>Cobros rápidos, asignación de turnos y control de asistencia.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/reception" passHref>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Acceder a Recepción
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-card/90 backdrop-blur border-primary/20 hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="font-heading text-2xl">Administrador</CardTitle>
              <CardDescription>Reportes financieros, nómina, marketing y reseñas.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/admin" passHref>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Acceder como Admin
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
