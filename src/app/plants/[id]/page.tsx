import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Plus, Pencil, Sprout } from "lucide-react";
import DeletePlantButton from "@/components/delete-plant-button";

export const dynamic = "force-dynamic";
import prisma from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  EVENT_TYPES,
  getEventTypeLabel,
  getEventTypeColor,
  getEventTypeHexColor,
  getEventTypeIcon,
} from "@/lib/constants";

export default async function PlantDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ type?: string }>;
}) {
  const { id } = await params;
  const { type } = await searchParams;

  const plant = await prisma.plant.findUnique({
    where: { id },
  });

  if (!plant) notFound();

  const events = await prisma.event.findMany({
    where: {
      plantId: id,
      ...(type ? { type } : {}),
    },
    orderBy: { occurredAt: "desc" },
    include: { images: true },
  });

  return (
    <div className="space-y-6">
      {/* Plant header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 animate-fade-in-up">
        <div className="flex items-start gap-3">
          <div className="icon-container mt-0.5">
            <Sprout className="h-5 w-5 text-purple-600 dark:text-purple-300" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-purple-800 dark:text-purple-200">{plant.name}</h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              {plant.variety && <span>{plant.variety}</span>}
              <span>
                Plantada: {format(plant.plantedAt, "dd MMM yyyy", { locale: es })}
              </span>
            </div>
            {plant.notes && (
              <p className="mt-2 text-sm text-muted-foreground">{plant.notes}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant={plant.status === "active" ? "default" : "secondary"}
          >
            {plant.status === "active" ? "Activa" : "Finalizada"}
          </Badge>
          <Link href={`/plants/${id}/edit`} className={cn(buttonVariants({ size: "sm", variant: "outline" }), "gap-1")}>
            <Pencil className="h-3 w-3" /> Editar
          </Link>
          <DeletePlantButton plantId={id} plantName={plant.name} />
        </div>
      </div>

      {/* Actions and filter */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 animate-fade-in-up animation-delay-100">
        <Link href={`/plants/${id}/events/new`} className={cn(buttonVariants(), "w-fit gap-1.5")}>
          <Plus className="h-4 w-4" /> Nuevo Evento
        </Link>

        <div className="flex flex-wrap gap-1.5">
          <Link
            href={`/plants/${id}`}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-all duration-200",
              !type
                ? "bg-purple-600 text-white shadow-sm shadow-purple-500/20"
                : "bg-white/60 backdrop-blur-sm text-purple-700 hover:bg-purple-100/60 border border-purple-200/50 dark:bg-white/5 dark:text-purple-300 dark:hover:bg-purple-900/30 dark:border-purple-700/30"
            )}
          >
            Todos
          </Link>
          {EVENT_TYPES.map((et) => {
            const Icon = et.icon;
            return (
              <Link
                key={et.value}
                href={`/plants/${id}?type=${et.value}`}
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200",
                  type === et.value
                    ? "bg-purple-600 text-white shadow-sm shadow-purple-500/20"
                    : "bg-white/60 backdrop-blur-sm text-purple-700 hover:bg-purple-100/60 border border-purple-200/50 dark:bg-white/5 dark:text-purple-300 dark:hover:bg-purple-900/30 dark:border-purple-700/30"
                )}
              >
                <Icon className="h-3 w-3" />
                {et.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-3 animate-fade-in-up animation-delay-200">
        {events.length === 0 ? (
          <div className="text-center py-12">
            <div className="icon-container mx-auto mb-3">
              <Sprout className="h-5 w-5 text-purple-600 dark:text-purple-300" />
            </div>
            <p className="text-muted-foreground text-sm">
              No hay eventos registrados.
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[17px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-purple-300 via-purple-200 to-transparent dark:from-purple-700 dark:via-purple-800 rounded-full" />

            <div className="space-y-3">
              {events.map((event) => (
                <Link
                  key={event.id}
                  href={`/plants/${id}/events/${event.id}`}
                  className="block ml-9 relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[calc(2.25rem+5px)] top-5 w-2.5 h-2.5 rounded-full bg-purple-500 border-2 border-white dark:border-gray-900 shadow-sm" />

                  <Card className="group-hover:shadow-lg group-hover:border-purple-200 dark:group-hover:border-purple-700 transition-all duration-200">
                    <CardContent className="py-4 flex flex-col sm:flex-row sm:items-start gap-3">
                      {(() => {
                        const EventIcon = getEventTypeIcon(event.type);
                        const hexColor = getEventTypeHexColor(event.type);
                        return (
                          <div className="flex items-center gap-2">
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
                              className={`${getEventTypeColor(event.type)} text-white text-xs w-fit`}
                            >
                              {getEventTypeLabel(event.type)}
                            </Badge>
                          </div>
                        );
                      })()}
                      <div className="flex-1 space-y-1">
                        {event.description && (
                          <p className="text-sm">{event.description}</p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {format(event.occurredAt, "dd MMM yyyy, HH:mm", {
                            locale: es,
                          })}
                        </p>
                        {event.images.length > 0 && (
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex gap-2">
                              {event.images.slice(0, 3).map((img) => (
                                <img
                                  key={img.id}
                                  src={img.path}
                                  alt=""
                                  className="w-16 h-16 object-cover rounded-xl border border-purple-100 dark:border-purple-800"
                                />
                              ))}
                            </div>
                            {event.images.length > 3 && (
                              <span className="text-xs text-muted-foreground">
                                +{event.images.length - 3} más
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <span className="text-xs text-purple-400 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors self-center">
                        Ver detalle →
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
