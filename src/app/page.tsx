import Link from "next/link";
import { Sprout, Calendar, Activity, ArrowRight } from "lucide-react";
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
      <div className="animate-fade-in-up">
        <h1 className="text-3xl font-bold text-purple-800 dark:text-purple-200">Mi Cultivo</h1>
        <p className="text-purple-500/80 dark:text-purple-400/80 mt-1 font-medium">
          Resumen de tu jardín casero
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <Card className="hover:shadow-xl hover:scale-[1.02] animate-fade-in-up">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Plantas activas
            </CardTitle>
            <div className="icon-container">
              <Sprout className="h-5 w-5 text-purple-600 dark:text-purple-300" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-purple-700 dark:text-purple-300">
              {activePlants}
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-[1.02] animate-fade-in-up animation-delay-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Eventos esta semana
            </CardTitle>
            <div className="icon-container">
              <Activity className="h-5 w-5 text-purple-600 dark:text-purple-300" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-purple-700 dark:text-purple-300">
              {eventsThisWeek}
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-[1.02] animate-fade-in-up animation-delay-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Acciones
            </CardTitle>
            <div className="icon-container">
              <Calendar className="h-5 w-5 text-purple-600 dark:text-purple-300" />
            </div>
          </CardHeader>
          <CardContent>
            <Link
              href="/plants"
              className={cn(
                buttonVariants({ size: "sm" }),
                "gap-2"
              )}
            >
              Ver plantas
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card className="animate-fade-in-up animation-delay-300">
        <CardHeader>
          <CardTitle className="text-lg text-purple-800 dark:text-purple-200">Actividad reciente</CardTitle>
        </CardHeader>
        <CardContent>
          {recentEvents.length === 0 ? (
            <div className="text-center py-8">
              <div className="icon-container mx-auto mb-3">
                <Activity className="h-5 w-5 text-purple-600 dark:text-purple-300" />
              </div>
              <p className="text-muted-foreground text-sm">
                No hay eventos registrados aún.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {recentEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center gap-3 text-sm p-2.5 rounded-xl hover:bg-purple-50/60 dark:hover:bg-purple-900/30 transition-colors duration-200"
                >
                  <Badge
                    className={`${getEventTypeColor(event.type)} text-white text-xs`}
                  >
                    {getEventTypeLabel(event.type)}
                  </Badge>
                  <span className="font-medium text-foreground">{event.plant.name}</span>
                  {event.description && (
                    <span className="text-muted-foreground truncate max-w-[200px]">
                      {event.description}
                    </span>
                  )}
                  <span className="text-muted-foreground ml-auto whitespace-nowrap text-xs">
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
