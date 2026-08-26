"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { CalendarClock, FileText, ImageIcon, ListChecks, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EVENT_TYPES } from "@/lib/constants";

export default function NewEventPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [plantName, setPlantName] = useState("");
  const [initialDate] = useState(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  });

  useEffect(() => {
    fetch(`/api/plants/${params.id}`)
      .then((r) => r.json())
      .then((data) => setPlantName(data.name ?? ""))
      .catch(() => {});
  }, [params.id]);



  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const files = form.getAll("images") as File[];

    const body = {
      plantId: params.id,
      type: form.get("type"),
      description: form.get("description") || null,
      occurredAt: form.get("occurredAt"),
    };

    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      setLoading(false);
      alert("Error al crear el evento");
      return;
    }

    const event = await res.json();

    // Upload images
    for (const file of files) {
      if (!file.size) continue;
      const uploadData = new FormData();
      uploadData.append("file", file);
      uploadData.append("eventId", event.id);
      await fetch("/api/upload", { method: "POST", body: uploadData });
    }

    router.push(`/plants/${params.id}`);
  }

  return (
    <div className="max-w-lg mx-auto animate-fade-in-up">
      <Card className="glass-strong">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="icon-container">
              <Sprout className="h-5 w-5 text-purple-500 dark:text-purple-300" strokeWidth={1.8} />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-purple-800 dark:text-purple-200">
                Nuevo Evento
              </CardTitle>
              {plantName && (
                <p className="text-muted-foreground text-sm mt-0.5">
                  Planta: {plantName}
                </p>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="type" className="flex items-center gap-2">
                <ListChecks className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Tipo de evento *
              </Label>
              <select
                id="type"
                name="type"
                required
                className="flex h-10 w-full rounded-xl border border-purple-200/60 bg-white/60 dark:bg-white/5 dark:border-white/10 backdrop-blur-sm px-3 py-2 text-sm transition-all duration-200 outline-none focus-visible:border-purple-400 focus-visible:ring-3 focus-visible:ring-purple-500/20"
              >
                <option value="">Seleccionar...</option>
                {EVENT_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Descripción
              </Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Detalles del evento..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="occurredAt" className="flex items-center gap-2">
                <CalendarClock className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Fecha y hora *
              </Label>
              <Input
                id="occurredAt"
                name="occurredAt"
                type="datetime-local"
                required
                defaultValue={initialDate}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="images" className="flex items-center gap-2">
                <ImageIcon className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                Imágenes
              </Label>
              <Input
                id="images"
                name="images"
                type="file"
                multiple
                accept="image/*"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                type="submit"
                disabled={loading}
              >
                {loading ? "Guardando..." : "Registrar evento"}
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
