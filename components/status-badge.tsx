import { cn } from "@/lib/utils"

type Status = "excelente" | "bueno" | "regular" | "deficiente" | "pendiente" | "sin-datos"

const statusConfig: Record<Status, { label: string; className: string }> = {
  excelente: {
    label: "Excelente",
    className: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  },
  bueno: {
    label: "Bueno",
    className: "bg-green-500/10 text-green-500 border-green-500/20",
  },
  regular: {
    label: "Regular",
    className: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  },
  deficiente: {
    label: "Deficiente",
    className: "bg-red-500/10 text-red-500 border-red-500/20",
  },
  pendiente: {
    label: "Pendiente",
    className: "bg-muted text-muted-foreground border-border",
  },
  "sin-datos": {
    label: "Sin datos",
    className: "bg-muted text-muted-foreground border-border",
  },
}

export function StatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status] ?? statusConfig["sin-datos"]

  return (
    <span
      className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", config.className)}
    >
      {config.label}
    </span>
  )
}
