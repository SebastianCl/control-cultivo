"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Sprout, Tag, CalendarDays, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Plant {
  id: string;
  name: string;
  variety: string | null;
  plantedAt: string;
  status: string;
  notes: string | null;
}

export default function EditPlantPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [plant, setPlant] = useState<Plant | null>(null);

  useEffect(() => {
    async function fetchPlant() {
      try {
        const res = await fetch(`/api/plants/${params.id}`);
        if (!res.ok) {
          router.push("/plants");
          return;
        }
        const data = await res.json();
        setPlant(data);
      } catch {
        router.push("/plants");
      } finally {
        setFetching(false);
      }
    }
    fetchPlant();
  }, [params.id, router]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const body = {
      name: form.get("name"),
      variety: form.get("variety") || null,
      plantedAt: form.get("plantedAt"),
      status: form.get("status"),
      notes: form.get("notes") || null,
    };

    const res = await fetch(`/api/plants/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push(`/plants/${params.id}`);
    } else {
      setLoading(false);
      alert("Error al actualizar la planta");
    }
  }

  if (fetching) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500 dark:text-purple-400" />
      </div>
    );
  }

  if (!plant) return null;

  return (
    <div className="max-w-lg mx-auto animate-fade-in-up">
      <Card className="glass-strong">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="icon-container">
              <Sprout className="h-5 w-5 text-purple-600 dark:text-purple-300" />
            </div>
            <CardTitle className="text-2xl font-bold text-purple-800 dark:text-purple-200">
              Editar Planta
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <Sprout className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Nombre *
              </Label>
              <Input
                id="name"
                name="name"
                required
                defaultValue={plant.name}
                placeholder="Ej: Tomate cherry"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="variety" className="flex items-center gap-2">
                <Tag className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Variedad
              </Label>
              <Input
                id="variety"
                name="variety"
                defaultValue={plant.variety ?? ""}
                placeholder="Ej: San Marzano"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="plantedAt" className="flex items-center gap-2">
                <CalendarDays className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Fecha de plantación *
              </Label>
              <Input
                id="plantedAt"
                name="plantedAt"
                type="date"
                required
                defaultValue={
                  new Date(plant.plantedAt).toISOString().split("T")[0]
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="flex items-center gap-2">
                <Sprout className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Estado
              </Label>
              <Select name="status" defaultValue={plant.status}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Activa</SelectItem>
                  <SelectItem value="finished">Finalizada</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes" className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Notas
              </Label>
              <Textarea
                id="notes"
                name="notes"
                defaultValue={plant.notes ?? ""}
                placeholder="Observaciones..."
                rows={3}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={loading}>
                {loading ? "Guardando..." : "Guardar cambios"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
