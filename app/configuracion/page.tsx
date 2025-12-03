"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { BuildingIcon, BellIcon, SettingsIcon, ShieldIcon } from "@/components/icons"

export default function ConfigPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6">
          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Configuración</h1>
            <p className="text-muted-foreground mt-1">Personaliza la plataforma según las necesidades de tu empresa</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Company Settings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BuildingIcon className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Datos de la Empresa</CardTitle>
                </div>
                <CardDescription>Información general de la organización</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="company-name">Nombre de la Empresa</Label>
                  <input
                    id="company-name"
                    type="text"
                    defaultValue="Mi Empresa S.A. de C.V."
                    className="w-full px-3 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Dirección</Label>
                  <input
                    id="address"
                    type="text"
                    defaultValue="Av. Principal #123, Col. Centro"
                    className="w-full px-3 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <input
                      id="phone"
                      type="tel"
                      defaultValue="+52 55 1234 5678"
                      className="w-full px-3 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <input
                      id="email"
                      type="email"
                      defaultValue="info@miempresa.com"
                      className="w-full px-3 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <Button className="w-full mt-4">Guardar Cambios</Button>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BellIcon className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Notificaciones</CardTitle>
                </div>
                <CardDescription>Configura alertas y recordatorios</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Alertas por Email</p>
                    <p className="text-xs text-muted-foreground">Recibe alertas de incumplimientos</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Recordatorios de Inspección</p>
                    <p className="text-xs text-muted-foreground">Notificaciones programadas</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Reportes Semanales</p>
                    <p className="text-xs text-muted-foreground">Resumen automático cada lunes</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Áreas Críticas</p>
                    <p className="text-xs text-muted-foreground">Alertas inmediatas para zonas deficientes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            {/* Inspection Settings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <SettingsIcon className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Parámetros de Inspección</CardTitle>
                </div>
                <CardDescription>Umbrales y configuración de evaluación</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Umbral Excelente (%)</Label>
                  <input
                    type="number"
                    defaultValue="90"
                    min="0"
                    max="100"
                    className="w-full px-3 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Umbral Bueno (%)</Label>
                  <input
                    type="number"
                    defaultValue="75"
                    min="0"
                    max="100"
                    className="w-full px-3 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Umbral Regular (%)</Label>
                  <input
                    type="number"
                    defaultValue="50"
                    min="0"
                    max="100"
                    className="w-full px-3 py-2 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Fotos Obligatorias</p>
                    <p className="text-xs text-muted-foreground">Requerir evidencia fotográfica</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Button className="w-full mt-4">Guardar Parámetros</Button>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ShieldIcon className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Seguridad</CardTitle>
                </div>
                <CardDescription>Políticas de acceso y autenticación</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Autenticación de Dos Factores</p>
                    <p className="text-xs text-muted-foreground">Mayor seguridad para administradores</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Sesión Automática</p>
                    <p className="text-xs text-muted-foreground">Cerrar sesión después de 30 min</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Registro de Actividad</p>
                    <p className="text-xs text-muted-foreground">Guardar logs de acciones</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Cambiar Contraseña
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
