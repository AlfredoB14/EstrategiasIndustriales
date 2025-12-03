"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { areas, defaultChecklistItems, getChecklistByArea } from "@/lib/data"
import { CheckIcon, CalendarIcon } from "@/components/icons"
import { cn } from "@/lib/utils"

const months = [
  { value: "2026-01", label: "Enero 2026" },
  { value: "2026-02", label: "Febrero 2026" },
  { value: "2026-03", label: "Marzo 2026" },
  { value: "2026-04", label: "Abril 2026" },
  { value: "2026-05", label: "Mayo 2026" },
  { value: "2026-06", label: "Junio 2026" },
  { value: "2026-07", label: "Julio 2026" },
  { value: "2026-08", label: "Agosto 2026" },
  { value: "2026-09", label: "Septiembre 2026" },
  { value: "2026-10", label: "Octubre 2026" },
  { value: "2026-11", label: "Noviembre 2026" },
  { value: "2026-12", label: "Diciembre 2026" },
]

interface ChecklistState {
  cumple: boolean | null
  observaciones: string
}

export default function ChequeoMensualPage() {
  const [selectedArea, setSelectedArea] = useState("")
  const [selectedMonth, setSelectedMonth] = useState("")
  const [checklistItems, setChecklistItems] = useState<Record<string, ChecklistState>>({})
  const [nombre, setNombre] = useState("")
  const [firma, setFirma] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const openAreas = areas.filter((a) => !a.closed && !a.parentId)
  const selectedAreaData = areas.find((a) => a.id === selectedArea)
  const zoneChecklist = selectedArea ? getChecklistByArea(selectedArea) : null
  
  // Usar checklist específico de la zona si existe, sino usar el checklist por defecto
  const checklistItems_data = zoneChecklist?.items || defaultChecklistItems

  const handleCumpleChange = (itemId: string, cumple: boolean) => {
    setChecklistItems((prev) => ({
      ...prev,
      [itemId]: { ...prev[itemId], cumple, observaciones: prev[itemId]?.observaciones || "" },
    }))
  }

  const handleObservacionesChange = (itemId: string, observaciones: string) => {
    setChecklistItems((prev) => ({
      ...prev,
      [itemId]: { ...prev[itemId], cumple: prev[itemId]?.cumple ?? null, observaciones },
    }))
  }

  const allItemsAnswered = checklistItems_data.every(
    (item) => checklistItems[item.id]?.cumple !== null && checklistItems[item.id]?.cumple !== undefined,
  )

  const handleSubmit = async () => {
    if (!selectedArea || !selectedMonth || !nombre || !allItemsAnswered) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSuccess(true)

    setTimeout(() => {
      setIsSuccess(false)
      setSelectedArea("")
      setSelectedMonth("")
      setChecklistItems({})
      setNombre("")
      setFirma("")
    }, 3000)
  }

  const cumpleCount = Object.values(checklistItems).filter((item) => item.cumple === true).length
  const noCumpleCount = Object.values(checklistItems).filter((item) => item.cumple === false).length

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Chequeo Mensual por Zona</h1>
            <p className="text-muted-foreground mt-1">
              Registro mensual con verificación de cumplimiento, observaciones y firma
            </p>
          </div>

          {isSuccess ? (
            <Card className="bg-card border-border max-w-md mx-auto">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckIcon className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-foreground">¡Chequeo Registrado!</h2>
                <p className="text-muted-foreground mt-2">El chequeo mensual se ha guardado correctamente.</p>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Selection */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    Seleccionar Zona y Mes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Zona</Label>
                      <Select
                        value={selectedArea}
                        onValueChange={(v) => {
                          setSelectedArea(v)
                          setChecklistItems({})
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un área" />
                        </SelectTrigger>
                        <SelectContent>
                          {openAreas.map((area) => (
                            <SelectItem key={area.id} value={area.id}>
                              {area.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Mes</Label>
                      <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona el mes" />
                        </SelectTrigger>
                        <SelectContent>
                          {months.map((month) => (
                            <SelectItem key={month.value} value={month.value}>
                              {month.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {selectedArea && selectedMonth && selectedAreaData && (
                <>
                  {/* Checklist Table */}
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">Lista de Chequeo Mensual - {selectedAreaData.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {months.find((m) => m.value === selectedMonth)?.label}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-border">
                              <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">
                                Criterio
                              </th>
                              <th className="text-center py-3 px-2 text-sm font-medium text-muted-foreground w-32">
                                Cumple
                              </th>
                              <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">
                                Observaciones
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {checklistItems_data.map((item, idx) => (
                              <tr
                                key={item.id}
                                className={cn("border-b border-border/50", idx % 2 === 0 && "bg-muted/20")}
                              >
                                <td className="py-3 px-2">
                                  <p className="text-sm text-foreground">{item.description}</p>
                                  <span className="text-xs text-muted-foreground capitalize">{item.category}</span>
                                </td>
                                <td className="py-3 px-2">
                                  <div className="flex items-center justify-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleCumpleChange(item.id, true)}
                                      className={cn(
                                        "px-3 py-1 rounded text-sm font-medium transition-colors",
                                        checklistItems[item.id]?.cumple === true
                                          ? "bg-green-500 text-white"
                                          : "bg-muted text-muted-foreground hover:bg-green-100",
                                      )}
                                    >
                                      Sí
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleCumpleChange(item.id, false)}
                                      className={cn(
                                        "px-3 py-1 rounded text-sm font-medium transition-colors",
                                        checklistItems[item.id]?.cumple === false
                                          ? "bg-red-500 text-white"
                                          : "bg-muted text-muted-foreground hover:bg-red-100",
                                      )}
                                    >
                                      No
                                    </button>
                                  </div>
                                </td>
                                <td className="py-3 px-2">
                                  <input
                                    type="text"
                                    value={checklistItems[item.id]?.observaciones || ""}
                                    onChange={(e) => handleObservacionesChange(item.id, e.target.value)}
                                    placeholder="Agregar observación..."
                                    className="w-full px-2 py-1 text-sm bg-muted rounded border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Summary */}
                      <div className="mt-4 flex gap-4 text-sm">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded">Cumple: {cumpleCount}</span>
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded">No Cumple: {noCumpleCount}</span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground rounded">
                          Pendientes: {checklistItems_data.length - cumpleCount - noCumpleCount}
                        </span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Signature Section */}
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">Nombre y Firma</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="nombre">Nombre del Responsable</Label>
                          <input
                            id="nombre"
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Nombre completo"
                            className="w-full px-3 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="firma">Firma</Label>
                          <div className="h-24 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-muted/30">
                            <input
                              id="firma"
                              type="text"
                              value={firma}
                              onChange={(e) => setFirma(e.target.value)}
                              placeholder="Escriba su firma aquí"
                              className="w-full h-full px-3 text-center text-lg font-signature bg-transparent border-0 focus:outline-none"
                              style={{ fontFamily: "cursive" }}
                            />
                          </div>
                        </div>
                      </div>

                      <Button
                        onClick={handleSubmit}
                        disabled={!allItemsAnswered || !nombre || isSubmitting}
                        className="w-full mt-6"
                        size="lg"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="animate-spin mr-2">⏳</span>
                            Guardando...
                          </>
                        ) : (
                          <>
                            <CheckIcon className="w-4 h-4 mr-2" />
                            Guardar Chequeo Mensual
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                </>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  )
}
