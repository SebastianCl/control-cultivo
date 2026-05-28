import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Plus, Pencil, Trash2 } from "lucide-react";

export const dynamic = "force-dynamic";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  EVENT_TYPES,
  getEventTypeLabel,
  getEventTypeColor,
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
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-green-800">{plant.name}</h1>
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
        <div className="flex items-center gap-2">
          <Badge
            className={
              plant.status === "active" ? "bg-green-600 text-white" : ""
            }
            variant={plant.status === "active" ? "default" : "secondary"}
          >
            {plant.status === "active" ? "Activa" : "Finalizada"}
          </Badge>
          <Link href={`/plants/${id}/edit`} className={cn(buttonVariants({ size: "sm", variant: "outline" }))}>
            <Pencil className="h-3 w-3 mr-1" /> Editar
          </Link>
          <Button size="sm" variant="outline" className="text-red-600">
            <Trash2 className="h-3 w-3 mr-1" /> Eliminar
          </Button>
        </div>
      </div>

      {/* Actions and filter */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <Link href={`/plants/${id}/events/new`} className={cn(buttonVariants(), "bg-green-600 hover:bg-green-700 w-fit")}>
          <Plus className="h-4 w-4 mr-1" /> Nuevo Evento
        </Link>

        <div className="flex flex-wrap gap-1">
          <Link href={`/plants/${id}`} className={cn(buttonVariants({ size: "sm", variant: !type ? "default" : "ghost" }))}>
            Todos
          </Link>
          {EVENT_TYPES.map((et) => (
            <Link
              key={et.value}
              href={`/plants/${id}?type=${et.value}`}
              className={cn(buttonVariants({ size: "sm", variant: type === et.value ? "default" : "ghost" }))}
            >
              {et.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-3">
        {events.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No hay eventos registrados.
          </p>
        ) : (
          events.map((event) => (
            <Card key={event.id}>
              <CardContent className="py-4 flex flex-col sm:flex-row sm:items-start gap-3">
                <Badge
                  className={`${getEventTypeColor(event.type)} text-white text-xs w-fit`}
                >
                  {getEventTypeLabel(event.type)}
                </Badge>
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
                    <div className="flex gap-2 mt-2">
                      {event.images.map((img) => (
                        <img
                          key={img.id}
                          src={img.path}
                          alt=""
                          className="w-16 h-16 object-cover rounded border"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
