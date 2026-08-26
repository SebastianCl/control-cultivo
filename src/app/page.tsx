import Link from "next/link";
import { Sprout, Calendar, Zap, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  getEventTypeLabel,
  getEventTypeColor,
  getEventTypeHexColor,
  getEventTypeIcon,
} from "@/lib/constants";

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
        {/* Plantas activas */}
        <Card className="card-hover-lift hover:shadow-xl animate-fade-in-up">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Plantas activas
            </CardTitle>
            <div className="icon-container">
              <Sprout className="h-5 w-5 text-purple-500 dark:text-purple-300" strokeWidth={1.8} />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="text-4xl font-bold text-purple-700 dark:text-purple-300">
              {activePlants}
            </div>
          </CardContent>
        </Card>

        {/* Eventos esta semana */}
        <Card className="card-hover-lift hover:shadow-xl animate-fade-in-up animation-delay-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Eventos esta semana
            </CardTitle>
            <div className="icon-container">
              <Calendar className="h-5 w-5 text-purple-500 dark:text-purple-300" strokeWidth={1.8} />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="text-4xl font-bold text-purple-700 dark:text-purple-300">
              {eventsThisWeek}
            </div>
          </CardContent>
        </Card>

        {/* Acciones */}
        <Card className="card-hover-lift hover:shadow-xl animate-fade-in-up animation-delay-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Acciones
            </CardTitle>
            <div className="icon-container">
              <Zap className="h-5 w-5 text-purple-500 dark:text-purple-300" strokeWidth={1.8} />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <Link
              href="/plants"
              className={cn(
                buttonVariants({ size: "sm" }),
                "gap-2 btn-glow-hover"
              )}
            >
              Ver plantas
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Actividad reciente */}
      <Card className="animate-fade-in-up animation-delay-300">
        <CardHeader>
          <CardTitle className="text-lg text-purple-800 dark:text-purple-200">Actividad reciente</CardTitle>
        </CardHeader>
        <CardContent>
          {recentEvents.length === 0 ? (
            <div className="text-center py-8">
              <div className="icon-container mx-auto mb-3">
                <Calendar className="h-5 w-5 text-purple-500 dark:text-purple-300" strokeWidth={1.8} />
              </div>
              <p className="text-muted-foreground text-sm">
                No hay eventos registrados aún.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {recentEvents.map((event) => {
                const EventIcon = getEventTypeIcon(event.type);
                const hexColor = getEventTypeHexColor(event.type);
                return (
                  <div
                    key={event.id}
                    className="event-row flex items-center gap-3 text-sm p-3 rounded-xl"
                  >
                    {/* Colored event icon badge */}
                    <div
                      className="event-icon-badge"
                      style={{
                        background: `${hexColor}18`,
                        boxShadow: `0 0 12px ${hexColor}20`,
                      }}
                    >
                      <EventIcon
                        className="h-4 w-4"
                        style={{ color: hexColor }}
                        strokeWidth={1.8}
                      />
                    </div>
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
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
