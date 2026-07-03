import {
  Droplets,
  Leaf,
  ArrowRightLeft,
  Scissors,
  Shield,
  RefreshCw,
  Eye,
  AlertTriangle,
  TrendingUp,
  Flower2,
  Apple,
} from "lucide-react";

export const EVENT_TYPES = [
  { value: "WATERING", label: "Riego", icon: Droplets },
  { value: "FERTILIZING", label: "Fertilización", icon: Leaf },
  { value: "REPOTTING", label: "Cambio de maceta", icon: ArrowRightLeft },
  { value: "PRUNING", label: "Poda", icon: Scissors },
  { value: "TREATMENT", label: "Tratamiento", icon: Shield },
  { value: "STATE_CHANGE", label: "Cambio de estado", icon: RefreshCw },
  { value: "OBSERVATION", label: "Observación", icon: Eye },
  { value: "PROBLEM", label: "Problema", icon: AlertTriangle },
  { value: "GROWTH", label: "Crecimiento", icon: TrendingUp },
  { value: "FLOWERING", label: "Floración", icon: Flower2 },
  { value: "HARVEST", label: "Cosecha", icon: Apple },
] as const;

export const PLANT_STATUSES = [
  { value: "active", label: "Activa" },
  { value: "finished", label: "Finalizada" },
] as const;

export function getEventTypeLabel(type: string): string {
  return EVENT_TYPES.find((t) => t.value === type)?.label ?? type;
}

export function getEventTypeColor(type: string): string {
  const colors: Record<string, string> = {
    WATERING: "bg-blue-500",
    FERTILIZING: "bg-amber-500",
    REPOTTING: "bg-orange-500",
    PRUNING: "bg-lime-600",
    TREATMENT: "bg-violet-500",
    STATE_CHANGE: "bg-indigo-500",
    OBSERVATION: "bg-slate-500",
    PROBLEM: "bg-rose-500",
    GROWTH: "bg-emerald-500",
    FLOWERING: "bg-pink-500",
    HARVEST: "bg-yellow-500",
  };
  return colors[type] ?? "bg-gray-500";
}
