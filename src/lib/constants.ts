import {
  Droplets,
  FlaskConical,
  Flower2,
  Scissors,
  Bug,
  RefreshCw,
  Eye,
  AlertTriangle,
  Sprout,
  Leaf,
  type LucideIcon,
} from "lucide-react";

export const EVENT_TYPES = [
  { value: "WATERING", label: "Riego", icon: Droplets },
  { value: "FERTILIZING", label: "Fertilización", icon: FlaskConical },
  { value: "REPOTTING", label: "Cambio de maceta", icon: Flower2 },
  { value: "PRUNING", label: "Poda", icon: Scissors },
  { value: "TREATMENT", label: "Plaga", icon: Bug },
  { value: "STATE_CHANGE", label: "Cambio de estado", icon: RefreshCw },
  { value: "OBSERVATION", label: "Observación", icon: Eye },
  { value: "PROBLEM", label: "Problema", icon: AlertTriangle },
  { value: "GROWTH", label: "Germinación", icon: Sprout },
  { value: "FLOWERING", label: "Floración", icon: Leaf },
  { value: "HARVEST", label: "Cosecha", icon: Leaf },
] as const;

export const PLANT_STATUSES = [
  { value: "active", label: "Activa" },
  { value: "finished", label: "Finalizada" },
] as const;

export function getEventTypeLabel(type: string): string {
  return EVENT_TYPES.find((t) => t.value === type)?.label ?? type;
}

/** Tailwind bg class for badges */
export function getEventTypeColor(type: string): string {
  const colors: Record<string, string> = {
    WATERING: "bg-blue-500",
    FERTILIZING: "bg-amber-500",
    REPOTTING: "bg-orange-500",
    PRUNING: "bg-lime-600",
    TREATMENT: "bg-red-500",
    STATE_CHANGE: "bg-indigo-500",
    OBSERVATION: "bg-slate-500",
    PROBLEM: "bg-rose-500",
    GROWTH: "bg-emerald-500",
    FLOWERING: "bg-pink-500",
    HARVEST: "bg-green-600",
  };
  return colors[type] ?? "bg-gray-500";
}

/** Hex color for inline styles (icon glow, event icon tint) */
export function getEventTypeHexColor(type: string): string {
  const colors: Record<string, string> = {
    WATERING: "#3B82F6",
    FERTILIZING: "#A855F7",
    REPOTTING: "#F59E0B",
    PRUNING: "#22C55E",
    TREATMENT: "#EF4444",
    STATE_CHANGE: "#6366F1",
    OBSERVATION: "#94A3B8",
    PROBLEM: "#FF4D6D",
    GROWTH: "#10B981",
    FLOWERING: "#EC4899",
    HARVEST: "#16A34A",
  };
  return colors[type] ?? "#9D4EDD";
}

/** Get the lucide icon component for an event type */
export function getEventTypeIcon(type: string): LucideIcon {
  return EVENT_TYPES.find((t) => t.value === type)?.icon ?? Sprout;
}
