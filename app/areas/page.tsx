"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { FloorPlan } from "@/components/floor-plan"
import { AreaDetailPanel } from "@/components/area-detail-panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Area } from "@/lib/data"

export default function AreasPage() {
  const [selectedArea, setSelectedArea] = useState<Area | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6">
          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Plano Interactivo</h1>
            <p className="text-muted-foreground mt-1">Selecciona un área para ver detalles y registrar inspecciones</p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Floor Plans */}
            <div className="xl:col-span-2">
              <Tabs defaultValue="planta-baja" className="space-y-4">
                <TabsList className="bg-muted">
                  <TabsTrigger value="planta-baja">Planta Baja</TabsTrigger>
                  <TabsTrigger value="primer-nivel">Primer Nivel</TabsTrigger>
                </TabsList>
                <TabsContent value="planta-baja" className="mt-0">
                  <FloorPlan floor="planta-baja" onAreaClick={setSelectedArea} selectedAreaId={selectedArea?.id} />
                </TabsContent>
                <TabsContent value="primer-nivel" className="mt-0">
                  <FloorPlan floor="primer-nivel" onAreaClick={setSelectedArea} selectedAreaId={selectedArea?.id} />
                </TabsContent>
              </Tabs>

              {/* Legend */}
              <div className="mt-4 p-4 bg-card rounded-xl border border-border">
                <h3 className="text-sm font-medium text-card-foreground mb-3">Leyenda de Estado</h3>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-emerald-500/20 border-2 border-emerald-500" />
                    <span className="text-sm text-muted-foreground">Excelente (90-100%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-green-500/20 border-2 border-green-500" />
                    <span className="text-sm text-muted-foreground">Bueno (75-89%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-yellow-500/20 border-2 border-yellow-500" />
                    <span className="text-sm text-muted-foreground">Regular (50-74%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-red-500/20 border-2 border-red-500" />
                    <span className="text-sm text-muted-foreground">Deficiente (0-49%)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Detail Panel */}
            <div className="xl:col-span-1">
              {selectedArea ? (
                <AreaDetailPanel area={selectedArea} onClose={() => setSelectedArea(null)} />
              ) : (
                <div className="h-full min-h-[400px] flex items-center justify-center bg-card rounded-xl border border-border">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">👆</span>
                    </div>
                    <h3 className="font-medium text-card-foreground">Selecciona un área</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Haz clic en cualquier zona del plano para ver sus detalles
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
