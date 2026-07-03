"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sprout, Tag, CalendarDays, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewPlantPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const body = {
      name: form.get("name"),
      variety: form.get("variety") || null,
      plantedAt: form.get("plantedAt"),
      notes: form.get("notes") || null,
    };

    const res = await fetch("/api/plants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push("/plants");
    } else {
      setLoading(false);
      alert("Error al crear la planta");
    }
  }

  return (
    <div className="max-w-lg mx-auto animate-fade-in-up">
      <Card className="glass-strong">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="icon-container">
              <Sprout className="h-5 w-5 text-purple-600 dark:text-purple-300" />
            </div>
            <CardTitle className="text-2xl font-bold text-purple-800 dark:text-purple-200">
              Nueva Planta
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
              <Input id="name" name="name" required placeholder="Ej: Tomate cherry" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="variety" className="flex items-center gap-2">
                <Tag className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Variedad
              </Label>
              <Input id="variety" name="variety" placeholder="Ej: San Marzano" />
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
                defaultValue={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes" className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Notas
              </Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Observaciones iniciales..."
                rows={3}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                type="submit"
                disabled={loading}
              >
                {loading ? "Creando..." : "Crear planta"}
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
