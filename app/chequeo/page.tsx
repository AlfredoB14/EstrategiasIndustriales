"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { areas, defaultChecklistItems, getCleaningPlanByArea, getChecklistByArea, users, saveChecklistCompletion } from "@/lib/data"
import { CheckIcon, ClipboardIcon } from "@/components/icons"
import { cn } from "@/lib/utils"

function ChequeoContent() {
  const searchParams = useSearchParams()
  const areaParam = searchParams.get("area")
  
  const [selectedArea, setSelectedArea] = useState(areaParam || "")
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({})
  const [responsable, setResponsable] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  // Establecer el área desde el parámetro URL cuando cargue
  useEffect(() => {
    if (areaParam) {
      setSelectedArea(areaParam)
    }
  }, [areaParam])

  const openAreas = areas.filter((a) => !a.closed && !a.parentId)
  const cleaningPlan = selectedArea ? getCleaningPlanByArea(selectedArea) : null
  const selectedAreaData = areas.find((a) => a.id === selectedArea)
  const zoneChecklist = selectedArea ? getChecklistByArea(selectedArea) : null
  
  // Usar checklist específico de la zona si existe, sino usar el checklist por defecto
  const checklistItems = zoneChecklist?.items || defaultChecklistItems

  const toggleItem = (itemId: string) => {
    setCheckedItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }))
  }

  const completedCount = Object.values(checkedItems).filter(Boolean).length
  const totalItems = checklistItems.length
  const progress = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0

  const handleSaveChecklist = async () => {
    if (!selectedArea || !responsable || progress !== 100 || !selectedAreaData) return

    setIsSubmitting(true)
    
    // Simular delay de guardado
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    const currentDateTime = new Date()
    const checklistData = {
      areaId: selectedArea,
      areaName: selectedAreaData.name,
      responsable,
      fecha: currentDateTime.toLocaleDateString("es-ES"),
      hora: currentDateTime.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      items: checklistItems.map((item) => ({
        id: item.id,
        description: item.description,
        checked: checkedItems[item.id] || false,
      })),
      completado: progress === 100,
    }
    
    // Guardar el chequeo
    const savedCompletion = saveChecklistCompletion(checklistData)
    console.log("Chequeo guardado:", savedCompletion)
    
    setIsSubmitting(false)
    setIsSuccess(true)

    // Reset después de 3 segundos
    setTimeout(() => {
      setIsSuccess(false)
      setCheckedItems({})
      setResponsable("")
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Listas de Chequeo por Zona</h1>
            <p className="text-muted-foreground mt-1">Plan de limpieza y lista de verificación para cada área</p>
          </div>

          {/* Area Selection */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg">Seleccionar Zona</CardTitle>
            </CardHeader>
            <CardContent>
              <Select
                value={selectedArea}
                onValueChange={(v) => {
                  setSelectedArea(v)
                  setCheckedItems({})
                }}
              >
                <SelectTrigger className="max-w-md">
                  <SelectValue placeholder="Selecciona un área para ver su plan y checklist" />
                </SelectTrigger>
                <SelectContent>
                  {openAreas.map((area) => (
                    <SelectItem key={area.id} value={area.id}>
                      {area.name} - {area.floor === "planta-baja" ? "Planta Baja" : "Primer Nivel"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {selectedArea && selectedAreaData && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Cleaning Plan */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ClipboardIcon className="w-5 h-5 text-primary" />
                    Plan de Limpieza - {selectedAreaData.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cleaningPlan ? (
                    <>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Actividades:</p>
                        <ul className="space-y-1">
                          {cleaningPlan.activities.map((activity, idx) => (
                            <li key={idx} className="text-sm text-foreground flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Herramientas/Materiales:</p>
                        <div className="flex flex-wrap gap-2">
                          {cleaningPlan.tools.map((tool, idx) => (
                            <span key={idx} className="px-2 py-1 bg-muted rounded text-xs text-foreground">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Frecuencia:</p>
                          <p className="text-sm text-foreground capitalize">{cleaningPlan.frequency}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Responsable:</p>
                          <p className="text-sm text-foreground">{cleaningPlan.responsible}</p>
                        </div>
                      </div>
                      {cleaningPlan.observations && (
                        <div className="pt-2 border-t border-border">
                          <p className="text-sm font-medium text-muted-foreground">Observaciones:</p>
                          <p className="text-sm text-foreground">{cleaningPlan.observations}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-muted-foreground text-sm">No hay plan de limpieza definido para esta área.</p>
                  )}
                </CardContent>
              </Card>

              {/* Checklist */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <CheckIcon className="w-5 h-5 text-primary" />
                      Lista de Chequeo
                    </span>
                    <span
                      className={cn(
                        "text-sm font-normal px-2 py-1 rounded",
                        progress === 100 ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground",
                      )}
                    >
                      {completedCount}/{totalItems} ({progress}%)
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {checklistItems.map((item) => (
                      <label
                        key={item.id}
                        className={cn(
                          "flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors",
                          checkedItems[item.id]
                            ? "bg-green-50 border-green-200"
                            : "bg-muted/30 border-border hover:bg-muted/50",
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checkedItems[item.id] || false}
                          onChange={() => toggleItem(item.id)}
                          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <div className="flex-1">
                          <p
                            className={cn(
                              "text-sm",
                              checkedItems[item.id] ? "text-green-700 line-through" : "text-foreground",
                            )}
                          >
                            {item.description}
                          </p>
                          <span className="text-xs text-muted-foreground capitalize">{item.category}</span>
                        </div>
                      </label>
                    ))}
                  </div>

                  {progress === 100 && !isSuccess && (
                    <div className="mt-4 p-3 bg-green-100 rounded-lg text-center">
                      <p className="text-green-700 font-medium">¡Lista de chequeo completada!</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Responsable y Guardar */}
          {selectedArea && selectedAreaData && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Guardar Chequeo</CardTitle>
              </CardHeader>
              <CardContent>
                {isSuccess ? (
                  <div className="p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckIcon className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">¡Chequeo Guardado!</h3>
                    <p className="text-muted-foreground">El chequeo se ha registrado correctamente</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {new Date().toLocaleDateString("es-ES")} - {new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="responsable">Responsable del Chequeo</Label>
                      <Select value={responsable} onValueChange={setResponsable}>
                        <SelectTrigger id="responsable">
                          <SelectValue placeholder="Selecciona un responsable" />
                        </SelectTrigger>
                        <SelectContent>
                          {users.map((user) => (
                            <SelectItem key={user.id} value={user.name}>
                              {user.name} - {user.role}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>Fecha y hora de registro:</span>
                      <span className="font-medium text-foreground">
                        {new Date().toLocaleDateString("es-ES")} - {new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>

                    <Button
                      onClick={handleSaveChecklist}
                      disabled={progress !== 100 || !responsable || isSubmitting}
                      className="w-full"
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
                          Guardar Chequeo
                        </>
                      )}
                    </Button>

                    {progress !== 100 && (
                      <p className="text-sm text-amber-600 text-center">
                        Completa todos los ítems de la lista para poder guardar
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}

export default function ChequeoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ChequeoContent />
    </Suspense>
  )
}
