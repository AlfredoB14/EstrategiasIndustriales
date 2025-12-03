"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { capacitaciones } from "@/lib/data"
import { CalendarIcon, ClockIcon, UserIcon, CheckIcon } from "@/components/icons"
import { cn } from "@/lib/utils"

export default function CapacitacionesPage() {
  const [filter, setFilter] = useState<"todas" | "programada" | "completada">("todas")

  const filteredCapacitaciones = capacitaciones.filter((cap) => {
    if (filter === "todas") return true
    return cap.status === filter
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-MX", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completada":
        return "bg-green-100 text-green-700"
      case "programada":
        return "bg-blue-100 text-blue-700"
      case "pendiente":
        return "bg-yellow-100 text-yellow-700"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Capacitaciones 2026</h1>
            <p className="text-muted-foreground mt-1">
              Programa de capacitaciones para el fortalecimiento de la metodología 5S
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <CalendarIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{capacitaciones.length}</p>
                    <p className="text-sm text-muted-foreground">Total Programadas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <CheckIcon className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {capacitaciones.filter((c) => c.status === "completada").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Completadas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ClockIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {capacitaciones.reduce((acc, c) => acc + Number.parseInt(c.duracion), 0)} hrs
                    </p>
                    <p className="text-sm text-muted-foreground">Horas Totales</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filter */}
          <div className="flex gap-2">
            <Button variant={filter === "todas" ? "default" : "outline"} size="sm" onClick={() => setFilter("todas")}>
              Todas
            </Button>
            <Button
              variant={filter === "programada" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("programada")}
            >
              Programadas
            </Button>
            <Button
              variant={filter === "completada" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("completada")}
            >
              Completadas
            </Button>
          </div>

          {/* Capacitaciones List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredCapacitaciones.map((cap) => (
              <Card key={cap.id} className="bg-card border-border hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{cap.titulo}</CardTitle>
                    <span
                      className={cn("px-2 py-1 rounded text-xs font-medium capitalize", getStatusBadge(cap.status))}
                    >
                      {cap.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{cap.descripcion}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{formatDate(cap.fechaProgramada)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <ClockIcon className="w-4 h-4" />
                      <span>{cap.duracion}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <UserIcon className="w-4 h-4" />
                      <span>{cap.instructor}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
