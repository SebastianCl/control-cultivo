import Link from "next/link";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Plus } from "lucide-react";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function PlantsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const statusFilter = filter === "finished" ? "finished" : filter === "active" ? "active" : undefined;

  const plants = await prisma.plant.findMany({
    where: statusFilter ? { status: statusFilter } : undefined,
    orderBy: { plantedAt: "desc" },
    include: { _count: { select: { events: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-green-800">Plantas</h1>
        <Link href="/plants/new" className={cn(buttonVariants(), "bg-green-600 hover:bg-green-700")}>
          <Plus className="h-4 w-4 mr-1" /> Nueva Planta
        </Link>
      </div>

      <div className="flex gap-2">
        <Link href="/plants" className={cn(buttonVariants({ variant: !filter ? "default" : "outline", size: "sm" }))}>
          Todas
        </Link>
        <Link href="/plants?filter=active" className={cn(buttonVariants({ variant: filter === "active" ? "default" : "outline", size: "sm" }))}>
          Activas
        </Link>
        <Link href="/plants?filter=finished" className={cn(buttonVariants({ variant: filter === "finished" ? "default" : "outline", size: "sm" }))}>
          Finalizadas
        </Link>
      </div>

      {plants.length === 0 ? (
        <p className="text-muted-foreground">No hay plantas registradas.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plants.map((plant) => (
            <Link key={plant.id} href={`/plants/${plant.id}`}>
              <Card className="hover:shadow-md transition-shadow h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base">{plant.name}</CardTitle>
                    <Badge
                      variant={
                        plant.status === "active" ? "default" : "secondary"
                      }
                      className={
                        plant.status === "active"
                          ? "bg-green-600"
                          : ""
                      }
                    >
                      {plant.status === "active" ? "Activa" : "Finalizada"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-1">
                  {plant.variety && <p>Variedad: {plant.variety}</p>}
                  <p>
                    Plantada:{" "}
                    {format(plant.plantedAt, "dd MMM yyyy", { locale: es })}
                  </p>
                  <p>{plant._count.events} eventos</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
