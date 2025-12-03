import { Card, CardContent } from "@/components/ui/card"
import { areas, capacitaciones, auditorias } from "@/lib/data"
import { TrendingUpIcon, CalendarIcon, CheckIcon, ClipboardIcon } from "../icons"

export function StatsCards() {
  const openAreas = areas.filter((a) => !a.closed && !a.parentId)
  const pendingCapacitaciones = capacitaciones.filter((c) => c.status === "programada").length
  const pendingAuditorias = auditorias.filter((a) => a.status === "programada").length

  const cards = [
    {
      title: "Zonas Activas",
      value: openAreas.length.toString(),
      description: "Áreas de inspección",
      icon: TrendingUpIcon,
      trend: `${areas.length} total`,
      trendUp: true,
    },
    {
      title: "Capacitaciones 2026",
      value: capacitaciones.length.toString(),
      description: `${pendingCapacitaciones} programadas`,
      icon: CalendarIcon,
      trend: "Anual",
      trendUp: true,
    },
    {
      title: "Auditorías 2026",
      value: auditorias.length.toString(),
      description: `${pendingAuditorias} pendientes`,
      icon: CheckIcon,
      trend: "Trimestral",
      trendUp: true,
    },
    {
      title: "Chequeos Mensuales",
      value: "12",
      description: "Por zona/año",
      icon: ClipboardIcon,
      trend: "Mensual",
      trendUp: true,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{card.title}</p>
                <p className="text-2xl font-bold mt-1 text-card-foreground">{card.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-primary/10">
                <card.icon className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1">
              <span className="text-primary text-sm">{card.trend}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
