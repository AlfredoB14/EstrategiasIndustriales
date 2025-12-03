"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { areas, calculateAreaStatus, getLatestInspection } from "@/lib/data"
import { StatusBadge } from "../status-badge"
import { ScoreRing } from "../score-ring"
import { ChevronRightIcon } from "../icons"
import Link from "next/link"

export function AreaOverview() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">Estado por Área</CardTitle>
          <Link href="/areas" className="text-sm text-primary hover:underline flex items-center gap-1">
            Ver todas
            <ChevronRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {areas.slice(0, 5).map((area) => {
            const status = calculateAreaStatus(area.id)
            const inspection = getLatestInspection(area.id)

            return (
              <Link
                key={area.id}
                href={`/areas/${area.id}`}
                className="flex items-center gap-4 p-4 hover:bg-accent/50 transition-colors"
              >
                <ScoreRing score={inspection?.totalScore ?? 0} size="sm" showLabel={false} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-card-foreground truncate">{area.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {area.floor === "planta-baja" ? "Planta Baja" : "Primer Nivel"}
                  </p>
                </div>
                <StatusBadge status={status} />
                <ChevronRightIcon className="w-4 h-4 text-muted-foreground" />
              </Link>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
