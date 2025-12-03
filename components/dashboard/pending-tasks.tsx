"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { areas, cleaningPlans } from "@/lib/data"
import { CalendarIcon, AlertIcon } from "../icons"
import { cn } from "@/lib/utils"

export function PendingTasks() {
  const today = new Date()

  const tasks = cleaningPlans.slice(0, 4).map((plan, index) => {
    const area = areas.find((a) => a.id === plan.areaId)
    return {
      id: plan.id,
      area: area?.name ?? "Área desconocida",
      task: plan.activities[0] ?? "Sin actividad asignada",
      dueDate: new Date(today.getTime() + (index - 1) * 24 * 60 * 60 * 1000),
      priority: index === 0 ? "alta" : index === 1 ? "media" : "baja",
      responsible: plan.responsible,
    }
  })

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "alta":
        return "border-l-red-500"
      case "media":
        return "border-l-yellow-500"
      default:
        return "border-l-green-500"
    }
  }

  const isOverdue = (date: Date) => date < today

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">Tareas Pendientes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className={cn("p-3 rounded-lg bg-muted/50 border-l-4", getPriorityColor(task.priority))}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-card-foreground text-sm truncate">{task.task}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{task.area}</p>
              </div>
              {isOverdue(task.dueDate) && <AlertIcon className="w-4 h-4 text-red-500 flex-shrink-0" />}
            </div>
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1">
                <CalendarIcon className="w-3 h-3 text-muted-foreground" />
                <span
                  className={cn(
                    "text-xs",
                    isOverdue(task.dueDate) ? "text-red-500 font-medium" : "text-muted-foreground",
                  )}
                >
                  {task.dueDate.toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">{task.responsible}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
