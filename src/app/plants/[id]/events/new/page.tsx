"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EVENT_TYPES } from "@/lib/constants";

export default function NewEventPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [plantName, setPlantName] = useState("");

  useEffect(() => {
    fetch(`/api/plants/${params.id}`)
      .then((r) => r.json())
      .then((data) => setPlantName(data.name ?? ""))
      .catch(() => {});
  }, [params.id]);

  function nowLocal() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  }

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
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-green-800">Nuevo Evento</h1>
        {plantName && (
          <p className="text-muted-foreground text-sm">Planta: {plantName}</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="type">Tipo de evento *</Label>
          <select
            id="type"
            name="type"
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
          <Label htmlFor="description">Descripción</Label>
          <Textarea
            id="description"
            name="description"
            placeholder="Detalles del evento..."
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="occurredAt">Fecha y hora *</Label>
          <Input
            id="occurredAt"
            name="occurredAt"
            type="datetime-local"
            required
            defaultValue={nowLocal()}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="images">Imágenes</Label>
          <Input
            id="images"
            name="images"
            type="file"
            multiple
            accept="image/*"
          />
        </div>

        <div className="flex gap-2">
          <Button
            type="submit"
            disabled={loading}
            className="bg-green-600 hover:bg-green-700"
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
    </div>
  );
}
