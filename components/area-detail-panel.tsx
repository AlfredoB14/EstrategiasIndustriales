"use client"

import { type Area, getLatestInspection, getInspectionsByArea, getCleaningPlanByArea } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "./status-badge"
import { XIcon, CalendarIcon, UsersIcon, ClipboardIcon, ChevronRightIcon } from "./icons"
import Link from "next/link"
import { calculateAreaStatus } from "@/lib/data"

interface AreaDetailPanelProps {
  area: Area
  onClose: () => void
}

export function AreaDetailPanel({ area, onClose }: AreaDetailPanelProps) {
  const status = calculateAreaStatus(area.id)
  const latestInspection = getLatestInspection(area.id)
  const inspectionHistory = getInspectionsByArea(area.id)
  const cleaningPlan = getCleaningPlanByArea(area.id)

  // use cleaning plan values when available (areas are basic objects and don't include cleaning plan fields)
  const activities = cleaningPlan?.activities ?? []
  const tools = cleaningPlan?.tools ?? []
  const responsible = cleaningPlan?.responsible ?? ""
  const frequency = cleaningPlan?.frequency ?? ""
  const observations = cleaningPlan?.observations ?? ""

  return (
    <Card className="bg-card border-border h-full overflow-y-auto">
      <CardHeader className="sticky top-0 bg-card z-10 border-b border-border">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-card-foreground">{area.name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1 capitalize">
              {area.floor === "planta-baja" ? "Planta Baja" : "Primer Nivel"}
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-accent transition-colors" aria-label="Cerrar">
            <XIcon className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-6">
        {/* Status */}
        <div className="flex items-center gap-4">
          <StatusBadge status={status} />
          {latestInspection && (
            <p className="text-xs text-muted-foreground">
              Última revisión: {new Date(latestInspection.date).toLocaleDateString("es-ES")}
            </p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2">
          <Button asChild className="flex-1">
            <Link href={`/chequeo?area=${area.id}`}>
              <ClipboardIcon className="w-4 h-4 mr-2" />
              Ver Lista de Chequeo
            </Link>
          </Button>
        </div>

        {/* Area Info */}
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Descripción</h4>
            <p className="text-sm text-muted-foreground">{area.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <UsersIcon className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Responsable</p>
                <p className="text-sm font-medium text-card-foreground">{responsible}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Frecuencia</p>
                <p className="text-sm font-medium text-card-foreground capitalize">{frequency}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Actividades Principales</h4>
            <ul className="space-y-1">
              {activities.map((activity, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {activity}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Herramientas y Materiales</h4>
            <div className="flex flex-wrap gap-1.5">
              {tools.map((tool, index) => (
                <span key={index} className="px-2 py-1 text-xs bg-muted rounded-md text-muted-foreground">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {observations && (
            <div>
              <h4 className="text-sm font-medium text-card-foreground mb-2">Observaciones</h4>
              <p className="text-sm text-muted-foreground">{observations}</p>
            </div>
          )}
        </div>

        {/* Inspection History */}
        {inspectionHistory.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-card-foreground">Historial de Revisiones</h4>
              <Link
                href={`/historial?area=${area.id}`}
                className="text-xs text-primary hover:underline flex items-center gap-0.5"
              >
                Ver más
                <ChevronRightIcon className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {inspectionHistory.slice(0, 3).map((inspection) => (
                <div key={inspection.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {new Date(inspection.date).toLocaleDateString("es-ES")}
                    </p>
                    <p className="text-xs text-muted-foreground">{inspection.inspector}</p>
                  </div>
                  <StatusBadge status={inspection.status} />
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
