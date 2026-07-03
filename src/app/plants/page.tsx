import Link from "next/link";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Plus, Sprout } from "lucide-react";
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
      <div className="flex items-center justify-between animate-fade-in-up">
        <h1 className="text-2xl font-bold text-purple-800 dark:text-purple-200">Plantas</h1>
        <Link href="/plants/new" className={cn(buttonVariants(), "gap-1.5")}>
          <Plus className="h-4 w-4" /> Nueva Planta
        </Link>
      </div>

      <div className="flex gap-2 animate-fade-in-up animation-delay-100">
        <Link
          href="/plants"
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
            !filter
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
              : "bg-white/60 backdrop-blur-sm text-purple-700 hover:bg-purple-100/60 border border-purple-200/50 dark:bg-white/5 dark:text-purple-300 dark:hover:bg-purple-900/30 dark:border-purple-700/30"
          )}
        >
          Todas
        </Link>
        <Link
          href="/plants?filter=active"
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
            filter === "active"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
              : "bg-white/60 backdrop-blur-sm text-purple-700 hover:bg-purple-100/60 border border-purple-200/50 dark:bg-white/5 dark:text-purple-300 dark:hover:bg-purple-900/30 dark:border-purple-700/30"
          )}
        >
          Activas
        </Link>
        <Link
          href="/plants?filter=finished"
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
            filter === "finished"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
              : "bg-white/60 backdrop-blur-sm text-purple-700 hover:bg-purple-100/60 border border-purple-200/50 dark:bg-white/5 dark:text-purple-300 dark:hover:bg-purple-900/30 dark:border-purple-700/30"
          )}
        >
          Finalizadas
        </Link>
      </div>

      {plants.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="icon-container mx-auto mb-4">
            <Sprout className="h-5 w-5 text-purple-600 dark:text-purple-300" />
          </div>
          <p className="text-muted-foreground">No hay plantas registradas.</p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {plants.map((plant, i) => (
            <Link key={plant.id} href={`/plants/${plant.id}`}>
              <Card
                className={cn(
                  "hover:shadow-xl hover:scale-[1.02] h-full cursor-pointer animate-fade-in-up",
                  i === 0 && "animation-delay-100",
                  i === 1 && "animation-delay-200",
                  i === 2 && "animation-delay-300",
                  i >= 3 && "animation-delay-400"
                )}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="icon-container-sm">
                        <Sprout className="h-4 w-4 text-purple-600 dark:text-purple-300" />
                      </div>
                      <CardTitle className="text-base">{plant.name}</CardTitle>
                    </div>
                    <Badge
                      variant={
                        plant.status === "active" ? "default" : "secondary"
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
                  <p className="text-purple-500 dark:text-purple-400 font-medium">{plant._count.events} eventos</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
