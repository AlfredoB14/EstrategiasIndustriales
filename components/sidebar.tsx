"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  DashboardIcon,
  MapIcon,
  ClipboardIcon,
  HistoryIcon,
  UsersIcon,
  SettingsIcon,
  MenuIcon,
  CalendarIcon,
  CheckIcon,
} from "./icons"
import { useState } from "react"

const navigation = [
  { name: "Dashboard", href: "/", icon: DashboardIcon },
  { name: "Plano Interactivo", href: "/areas", icon: MapIcon },
  { name: "Listas de Chequeo", href: "/chequeo", icon: ClipboardIcon },
  { name: "Chequeo Mensual", href: "/chequeo-mensual", icon: CheckIcon },
  { name: "Capacitaciones", href: "/capacitaciones", icon: CalendarIcon },
  { name: "Auditorías", href: "/auditorias", icon: ClipboardIcon },
  { name: "Historial", href: "/historial", icon: HistoryIcon },
  { name: "Usuarios", href: "/usuarios", icon: UsersIcon },
  { name: "Configuración", href: "/configuracion", icon: SettingsIcon },
]

export function Sidebar() {
  const pathname = usePathname()
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-sidebar text-sidebar-foreground"
        aria-label="Toggle menu"
      >
        <MenuIcon className="w-6 h-6" />
      </button>

      {/* Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-sidebar text-sidebar-foreground flex flex-col transition-transform duration-300 lg:translate-x-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
          <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold text-lg">5S</span>
          </div>
          <div>
            <h1 className="font-semibold text-sidebar-foreground">Guardianes de Calpan</h1>
            <p className="text-xs text-sidebar-foreground/60">Plataforma 5S</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-sidebar-primary/30 flex items-center justify-center">
              <span className="text-sidebar-foreground text-sm font-medium">AP</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">Admin Principal</p>
              <p className="text-xs text-sidebar-foreground/50 truncate">Administrador</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
