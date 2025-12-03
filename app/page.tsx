import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { AreaOverview } from "@/components/dashboard/area-overview"
import { RecentInspections } from "@/components/dashboard/recent-inspections"
import { PendingTasks } from "@/components/dashboard/pending-tasks"
import { UpcomingEvents } from "@/components/dashboard/upcoming-events"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6 space-y-6">
          {/* Page Title */}
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Resumen general del estado de orden y limpieza</p>
          </div>

          {/* Stats Cards */}
          <StatsCards />

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <AreaOverview />
              <RecentInspections />
            </div>

            {/* Right Column - Replaced FiveSChart with UpcomingEvents */}
            <div className="space-y-6">
              <UpcomingEvents />
              <PendingTasks />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
