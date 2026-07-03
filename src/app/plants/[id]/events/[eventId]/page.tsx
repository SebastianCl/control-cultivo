"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
  ArrowLeft,
  CalendarClock,
  FileText,
  ImageIcon,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getEventTypeLabel, getEventTypeColor } from "@/lib/constants";
import ImageLightbox from "@/components/image-lightbox";

interface EventImage {
  id: string;
  path: string;
  filename: string;
}

interface EventData {
  id: string;
  plantId: string;
  type: string;
  description: string | null;
  occurredAt: string;
  createdAt: string;
  images: EventImage[];
}

export default function EventDetailPage() {
  const params = useParams<{ id: string; eventId: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<EventData | null>(null);
  const [fetching, setFetching] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`/api/events/${params.eventId}`);
        if (!res.ok) {
          router.push(`/plants/${params.id}`);
          return;
        }
        const data = await res.json();
        setEvent(data);
      } catch {
        router.push(`/plants/${params.id}`);
      } finally {
        setFetching(false);
      }
    }
    fetchEvent();
  }, [params.eventId, params.id, router]);

  if (fetching) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500 dark:text-purple-400" />
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in-up">
      {/* Back button */}
      <Button
        variant="ghost"
        className="gap-1.5 text-purple-700 hover:text-purple-900 dark:text-purple-400 dark:hover:text-purple-200"
        onClick={() => router.push(`/plants/${params.id}`)}
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a la planta
      </Button>

      {/* Event info card */}
      <Card className="glass-strong">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-3">
            <Badge
              className={`${getEventTypeColor(event.type)} text-white text-sm px-3 py-1`}
            >
              {getEventTypeLabel(event.type)}
            </Badge>
            <CardTitle className="text-xl font-bold text-purple-800 dark:text-purple-200">
              Detalle del Evento
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Date */}
          <div className="flex items-start gap-3">
            <div className="icon-container mt-0.5">
              <CalendarClock className="h-4 w-4 text-purple-600 dark:text-purple-300" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Fecha y hora
              </p>
              <p className="text-sm mt-0.5">
                {format(new Date(event.occurredAt), "EEEE dd 'de' MMMM yyyy, HH:mm", {
                  locale: es,
                })}
              </p>
            </div>
          </div>

          {/* Description */}
          {event.description && (
            <div className="flex items-start gap-3">
              <div className="icon-container mt-0.5">
                <FileText className="h-4 w-4 text-purple-600 dark:text-purple-300" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                  Descripción
                </p>
                <p className="text-sm mt-0.5 whitespace-pre-wrap">
                  {event.description}
                </p>
              </div>
            </div>
          )}

          {/* Images */}
          {event.images.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="icon-container">
                  <ImageIcon className="h-4 w-4 text-purple-600 dark:text-purple-300" />
                </div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                  Imágenes ({event.images.length})
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {event.images.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-purple-100 dark:border-purple-800 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                  >
                    <img
                      src={img.path}
                      alt={img.filename}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <ImageLightbox
          images={event.images}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
