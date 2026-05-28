import Link from "next/link";
import { Sprout, Calendar, Activity } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getEventTypeLabel, getEventTypeColor } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const [activePlants, eventsThisWeek, recentEvents] = await Promise.all([
    prisma.plant.count({ where: { status: "active" } }),
    prisma.event.count({ where: { occurredAt: { gte: weekAgo } } }),
    prisma.event.findMany({
      take: 5,
      orderBy: { occurredAt: "desc" },
      include: { plant: { select: { name: true } } },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-green-800">Mi Cultivo</h1>
        <p className="text-muted-foreground mt-1">
          Resumen de tu jardín casero
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-green-200 bg-green-50/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Plantas activas
            </CardTitle>
            <Sprout className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">
              {activePlants}
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Eventos esta semana
            </CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">
              {eventsThisWeek}
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Acciones
            </CardTitle>
            <Calendar className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <Link href="/plants" className={cn(buttonVariants({ size: "sm" }), "bg-green-600 hover:bg-green-700")}>
              Ver plantas
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Actividad reciente</CardTitle>
        </CardHeader>
        <CardContent>
          {recentEvents.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No hay eventos registrados aún.
            </p>
          ) : (
            <div className="space-y-3">
              {recentEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center gap-3 text-sm"
                >
                  <Badge
                    className={`${getEventTypeColor(event.type)} text-white text-xs`}
                  >
                    {getEventTypeLabel(event.type)}
                  </Badge>
                  <span className="font-medium">{event.plant.name}</span>
                  {event.description && (
                    <span className="text-muted-foreground truncate max-w-[200px]">
                      {event.description}
                    </span>
                  )}
                  <span className="text-muted-foreground ml-auto whitespace-nowrap">
                    {format(event.occurredAt, "dd MMM", { locale: es })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
