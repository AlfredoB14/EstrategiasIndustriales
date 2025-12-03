"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { capacitaciones, auditorias } from "@/lib/data"
import { CalendarIcon, ClipboardIcon } from "../icons"
import { cn } from "@/lib/utils"

export function UpcomingEvents() {
  const upcomingCapacitaciones = capacitaciones.filter((c) => c.status !== "completada").slice(0, 2)

  const upcomingAuditorias = auditorias.filter((a) => a.status !== "completada").slice(0, 2)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">Próximos Eventos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Capacitaciones */}
        {upcomingCapacitaciones.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Capacitaciones</h4>
            <div className="space-y-2">
              {upcomingCapacitaciones.map((cap) => (
                <div key={cap.id} className="flex items-start gap-3 p-2 rounded-lg bg-muted/50">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CalendarIcon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-card-foreground truncate">{cap.titulo}</p>
                    <p className="text-xs text-muted-foreground">{cap.fechaProgramada}</p>
                  </div>
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs rounded-full",
                      cap.status === "programada" ? "bg-blue-500/10 text-blue-600" : "bg-yellow-500/10 text-yellow-600",
                    )}
                  >
                    {cap.status === "programada" ? "Programada" : "Pendiente"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Auditorías */}
        {upcomingAuditorias.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Auditorías</h4>
            <div className="space-y-2">
              {upcomingAuditorias.map((aud) => (
                <div key={aud.id} className="flex items-start gap-3 p-2 rounded-lg bg-muted/50">
                  <div className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center flex-shrink-0">
                    <ClipboardIcon className="w-4 h-4 text-secondary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-card-foreground truncate">{aud.titulo}</p>
                    <p className="text-xs text-muted-foreground">{aud.fechaProgramada}</p>
                  </div>
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs rounded-full",
                      aud.status === "programada" ? "bg-blue-500/10 text-blue-600" : "bg-yellow-500/10 text-yellow-600",
                    )}
                  >
                    {aud.status === "programada" ? "Programada" : "Pendiente"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {upcomingCapacitaciones.length === 0 && upcomingAuditorias.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">No hay eventos próximos programados</p>
        )}
      </CardContent>
    </Card>
  )
}
