"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { auditorias } from "@/lib/data"
import { CalendarIcon, UserIcon, ClipboardIcon } from "@/components/icons"
import { cn } from "@/lib/utils"

export default function AuditoriasPage() {
  const [filter, setFilter] = useState<"todas" | "interna" | "cruzada" | "externa">("todas")

  const filteredAuditorias = auditorias.filter((aud) => {
    if (filter === "todas") return true
    return aud.tipo === filter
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

  const getTipoBadge = (tipo: string) => {
    switch (tipo) {
      case "interna":
        return "bg-blue-100 text-blue-700"
      case "cruzada":
        return "bg-purple-100 text-purple-700"
      case "externa":
        return "bg-orange-100 text-orange-700"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTipoDescription = (tipo: string) => {
    switch (tipo) {
      case "interna":
        return "Realizada por personal designado por Guardianes de Calpan para revisar listas de chequeo y cumplimiento básico."
      case "cruzada":
        return "Evaluación entre equipos distintos para obtener una perspectiva más objetiva."
      case "externa":
        return "Realizada por una persona o institución externa, que aporte análisis profesional e imparcial del sistema."
      default:
        return ""
    }
  }

  const internaCount = auditorias.filter((a) => a.tipo === "interna").length
  const cruzadaCount = auditorias.filter((a) => a.tipo === "cruzada").length
  const externaCount = auditorias.filter((a) => a.tipo === "externa").length

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Auditorías 2026</h1>
            <p className="text-muted-foreground mt-1">
              Programa de auditorías internas, cruzadas y externas para evaluar el sistema 5S
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ClipboardIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{auditorias.length}</p>
                    <p className="text-sm text-muted-foreground">Total</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <ClipboardIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{internaCount}</p>
                    <p className="text-sm text-muted-foreground">Internas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                    <ClipboardIcon className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{cruzadaCount}</p>
                    <p className="text-sm text-muted-foreground">Cruzadas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <ClipboardIcon className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{externaCount}</p>
                    <p className="text-sm text-muted-foreground">Externas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Audit Types Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <h3 className="font-semibold text-blue-800 mb-2">Auditoría Interna</h3>
                <p className="text-sm text-blue-700">{getTipoDescription("interna")}</p>
              </CardContent>
            </Card>
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="p-4">
                <h3 className="font-semibold text-purple-800 mb-2">Auditoría Cruzada</h3>
                <p className="text-sm text-purple-700">{getTipoDescription("cruzada")}</p>
              </CardContent>
            </Card>
            <Card className="bg-orange-50 border-orange-200">
              <CardContent className="p-4">
                <h3 className="font-semibold text-orange-800 mb-2">Auditoría Externa</h3>
                <p className="text-sm text-orange-700">{getTipoDescription("externa")}</p>
              </CardContent>
            </Card>
          </div>

          {/* Filter */}
          <div className="flex gap-2">
            <Button variant={filter === "todas" ? "default" : "outline"} size="sm" onClick={() => setFilter("todas")}>
              Todas
            </Button>
            <Button
              variant={filter === "interna" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("interna")}
            >
              Internas
            </Button>
            <Button
              variant={filter === "cruzada" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("cruzada")}
            >
              Cruzadas
            </Button>
            <Button
              variant={filter === "externa" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("externa")}
            >
              Externas
            </Button>
          </div>

          {/* Auditorias List */}
          <div className="space-y-4">
            {filteredAuditorias.map((aud) => (
              <Card key={aud.id} className="bg-card border-border hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={cn("px-2 py-1 rounded text-xs font-medium capitalize", getTipoBadge(aud.tipo))}
                        >
                          {aud.tipo}
                        </span>
                        <h3 className="font-semibold text-foreground">{aud.titulo}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{aud.descripcion}</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <CalendarIcon className="w-4 h-4" />
                          <span>{formatDate(aud.fechaProgramada)}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <UserIcon className="w-4 h-4" />
                          <span>{aud.auditor}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "px-3 py-1 rounded text-sm font-medium capitalize",
                          aud.status === "completada" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700",
                        )}
                      >
                        {aud.status}
                      </span>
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
