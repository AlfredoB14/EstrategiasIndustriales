"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { areas, inspections, getAreaById } from "@/lib/data"
import { StatusBadge } from "@/components/status-badge"
import { FilterIcon, DownloadIcon, CalendarIcon, SearchIcon } from "@/components/icons"

function HistorialContent() {
  const searchParams = useSearchParams()
  const areaParam = searchParams.get("area")

  const [selectedArea, setSelectedArea] = useState(areaParam || "all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredInspections = useMemo(() => {
    return inspections
      .filter((inspection) => {
        if (selectedArea !== "all" && inspection.areaId !== selectedArea) return false
        if (selectedStatus !== "all" && inspection.status !== selectedStatus) return false
        if (searchQuery) {
          const area = getAreaById(inspection.areaId)
          const searchLower = searchQuery.toLowerCase()
          return (
            area?.name.toLowerCase().includes(searchLower) ||
            inspection.inspector.toLowerCase().includes(searchLower) ||
            inspection.comments?.toLowerCase().includes(searchLower)
          )
        }
        return true
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [selectedArea, selectedStatus, searchQuery])

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6">
          {/* Page Title */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Historial de Inspecciones</h1>
              <p className="text-muted-foreground mt-1">Consulta y exporta el registro de todas las evaluaciones 5S</p>
            </div>
            <Button variant="outline">
              <DownloadIcon className="w-4 h-4 mr-2" />
              Exportar
            </Button>
          </div>

          {/* Filters */}
          <Card className="bg-card border-border mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="search"
                    placeholder="Buscar por área, inspector..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Area Filter */}
                <Select value={selectedArea} onValueChange={setSelectedArea}>
                  <SelectTrigger className="w-full md:w-[200px]">
                    <FilterIcon className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Todas las áreas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas las áreas</SelectItem>
                    {areas.map((area) => (
                      <SelectItem key={area.id} value={area.id}>
                        {area.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Status Filter */}
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Todos los estados" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los estados</SelectItem>
                    <SelectItem value="excelente">Excelente</SelectItem>
                    <SelectItem value="bueno">Bueno</SelectItem>
                    <SelectItem value="regular">Regular</SelectItem>
                    <SelectItem value="deficiente">Deficiente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card className="bg-card border-border">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-lg">{filteredInspections.length} inspecciones encontradas</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {filteredInspections.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-muted-foreground">No se encontraron inspecciones con los filtros seleccionados</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {filteredInspections.map((inspection) => {
                    const area = getAreaById(inspection.areaId)

                    return (
                      <div key={inspection.id} className="p-4 hover:bg-accent/50 transition-colors">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          {/* Score */}
                          {inspection.totalScore !== undefined && (
                            <div className="flex items-center gap-4 md:w-24">
                              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                                <span className="text-xl font-bold text-primary">{inspection.totalScore}</span>
                              </div>
                            </div>
                          )}

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-medium text-card-foreground">{area?.name ?? "Área desconocida"}</h3>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                                    <CalendarIcon className="w-3.5 h-3.5" />
                                    {new Date(inspection.date).toLocaleDateString("es-ES", {
                                      day: "numeric",
                                      month: "long",
                                      year: "numeric",
                                    })}
                                  </span>
                                  <span className="text-sm text-muted-foreground">
                                    Inspector: {inspection.inspector}
                                  </span>
                                </div>
                              </div>
                              <StatusBadge status={inspection.status} />
                            </div>

                            {/* 5S Scores */}
                            {inspection.scores && (
                              <div className="flex gap-2 mt-3 flex-wrap">
                                <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                                  C: {inspection.scores.clasificacion}
                                </span>
                                <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                                  O: {inspection.scores.orden}
                                </span>
                                <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                                  L: {inspection.scores.limpieza}
                                </span>
                                <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                                  E: {inspection.scores.estandarizacion}
                                </span>
                                <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                                  D: {inspection.scores.disciplina}
                                </span>
                              </div>
                            )}

                            {/* Comments */}
                            {inspection.comments && (
                              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{inspection.comments}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

export default function HistorialPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <HistorialContent />
    </Suspense>
  )
}
