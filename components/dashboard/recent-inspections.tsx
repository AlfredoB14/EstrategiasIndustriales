"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { inspections, getAreaById } from "@/lib/data"
import { StatusBadge } from "../status-badge"
import { CalendarIcon, ChevronRightIcon } from "../icons"
import Link from "next/link"

export function RecentInspections() {
  const recent = [...inspections].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5)

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">Inspecciones Recientes</CardTitle>
          <Link href="/historial" className="text-sm text-primary hover:underline flex items-center gap-1">
            Ver historial
            <ChevronRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {recent.map((inspection) => {
            const area = getAreaById(inspection.areaId)

            return (
              <div key={inspection.id} className="flex items-center gap-4 p-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold text-sm">{inspection.totalScore}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-card-foreground truncate">{area?.name ?? "Área desconocida"}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <CalendarIcon className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {new Date(inspection.date).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{inspection.inspector}</span>
                  </div>
                </div>
                <StatusBadge status={inspection.status} />
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
