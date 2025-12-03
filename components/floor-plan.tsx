"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { areas, calculateAreaStatus, getCleaningPlanByArea } from "@/lib/data"
import { cn } from "@/lib/utils"
import type { Area } from "@/lib/data"

interface FloorPlanProps {
  floor: "planta-baja" | "primer-nivel"
  onAreaClick?: (area: Area) => void
  selectedAreaId?: string
}

export function FloorPlan({ floor, onAreaClick, selectedAreaId }: FloorPlanProps) {
  const router = useRouter()
  const [hoveredArea, setHoveredArea] = useState<string | null>(null)

  const floorAreas = areas.filter((area) => area.floor === floor && !area.parentId)
  const childAreas = areas.filter((area) => area.floor === floor && area.parentId)

  const handleAreaClick = (area: Area) => {
    if (onAreaClick) {
      onAreaClick(area)
    } else {
      // Si no hay handler personalizado, navegar a la página de chequeo
      router.push(`/chequeo?area=${area.id}`)
    }
  }

  const getStatusColor = (status: string, closed?: boolean) => {
    if (closed) return { fill: "#fecaca", stroke: "#f87171", text: "#b91c1c" }
    switch (status) {
      case "excelente":
        return { fill: "#d1fae5", stroke: "#10b981", text: "#065f46" }
      case "bueno":
        return { fill: "#dcfce7", stroke: "#22c55e", text: "#166534" }
      case "regular":
        return { fill: "#fef9c3", stroke: "#eab308", text: "#854d0e" }
      case "deficiente":
        return { fill: "#fee2e2", stroke: "#ef4444", text: "#b91c1c" }
      default:
        return { fill: "#f3f4f6", stroke: "#9ca3af", text: "#374151" }
    }
  }

  const renderPlantaBaja = () => {
    const viewBoxWidth = 500
    const viewBoxHeight = 600

    return (
      <svg viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} className="w-full h-full" style={{ maxHeight: "600px" }}>
        {/* Background */}
        <rect x="0" y="0" width={viewBoxWidth} height={viewBoxHeight} fill="#f8fafc" rx="12" />

        {/* Outer border */}
        <rect
          x="10"
          y="10"
          width={viewBoxWidth - 20}
          height={viewBoxHeight - 20}
          fill="none"
          stroke="#2c4622"
          strokeWidth="3"
          rx="8"
        />

        {/* Entrance - Hexagonal pattern area */}
        {renderArea("entrada", 20, 20, 90, 90, false)}

        {/* Hexagonal pattern decoration */}
        <defs>
          <pattern id="hexPattern" width="20" height="17.32" patternUnits="userSpaceOnUse">
            <polygon
              points="10,0 20,5 20,15 10,17.32 0,15 0,5"
              fill="none"
              stroke="#2c4622"
              strokeWidth="0.5"
              opacity="0.3"
            />
          </pattern>
        </defs>
        <rect x="25" y="25" width="80" height="80" fill="url(#hexPattern)" rx="4" />

        {/* Entrance label */}
        <text x="65" y="70" textAnchor="middle" className="text-xs font-medium" fill="#2c4622">
          Entrada
        </text>

        {/* Gate/Door indicator */}
        <path d="M 55 20 Q 65 0 75 20" fill="none" stroke="#2c4622" strokeWidth="2" strokeDasharray="4,2" />

        {/* Casa (closed) */}
        {renderArea("casa", 130, 20, 110, 100, true)}

        {/* Bodega (closed) */}
        {renderArea("bodega", 250, 50, 30, 70, true)}

        {/* Primer Nivel Access */}
        {renderArea("primer-nivel-acceso", 290, 20, 130, 140, false)}

        {/* Diagonal lines for primer nivel */}
        <line x1="295" y1="25" x2="415" y2="155" stroke="#2c4622" strokeWidth="1" opacity="0.3" />
        <line x1="295" y1="55" x2="385" y2="155" stroke="#2c4622" strokeWidth="1" opacity="0.3" />
        <line x1="295" y1="85" x2="355" y2="155" stroke="#2c4622" strokeWidth="1" opacity="0.3" />
        <line x1="295" y1="115" x2="325" y2="155" stroke="#2c4622" strokeWidth="1" opacity="0.3" />
        <line x1="325" y1="25" x2="415" y2="125" stroke="#2c4622" strokeWidth="1" opacity="0.3" />
        <line x1="355" y1="25" x2="415" y2="95" stroke="#2c4622" strokeWidth="1" opacity="0.3" />
        <line x1="385" y1="25" x2="415" y2="65" stroke="#2c4622" strokeWidth="1" opacity="0.3" />

        {/* Escalera indicator */}
        <rect x="425" y="100" width="25" height="60" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="2" />
        <text x="437" y="135" textAnchor="middle" className="text-[8px]" fill="#6b7280" transform="rotate(-90 437 135)">
          Escalera
        </text>

        {/* Estacionamiento */}
        {renderArea("estacionamiento", 20, 140, 260, 200, false)}

        {/* Parking lines */}
        <g opacity="0.4">
          <rect
            x="35"
            y="180"
            width="40"
            height="70"
            fill="none"
            stroke="#2c4622"
            strokeWidth="1"
            rx="3"
            transform="rotate(-20 55 215)"
          />
          <rect
            x="35"
            y="260"
            width="40"
            height="70"
            fill="none"
            stroke="#2c4622"
            strokeWidth="1"
            rx="3"
            transform="rotate(-20 55 295)"
          />
        </g>

        {/* Trees in parking */}
        <g fill="#22c55e" opacity="0.6">
          <circle cx="120" cy="200" r="12" />
          <circle cx="180" cy="240" r="15" />
          <circle cx="140" cy="290" r="10" />
          <circle cx="220" cy="220" r="13" />
          <circle cx="200" cy="300" r="11" />
        </g>

        {/* Sanitarios */}
        {renderArea("sanitarios", 20, 360, 80, 110, false)}

        {/* Toilet icons */}
        <g fill="#6b7280" opacity="0.4">
          <rect x="35" y="380" width="20" height="25" rx="3" />
          <rect x="65" y="380" width="20" height="25" rx="3" />
          <rect x="35" y="420" width="20" height="25" rx="3" />
          <rect x="65" y="420" width="20" height="25" rx="3" />
        </g>

        {/* Uso Interno (sanitarios) - closed */}
        {renderArea("uso-interno-sanitarios", 110, 360, 40, 110, true)}

        {/* Jardineras */}
        {renderArea("jardineras", 160, 360, 140, 110, false)}

        {/* Garden beds */}
        <g fill="#22c55e" opacity="0.5">
          <rect x="175" y="400" width="30" height="50" rx="4" />
          <rect x="215" y="400" width="30" height="50" rx="4" />
          <rect x="255" y="400" width="30" height="50" rx="4" />
        </g>

        {/* Plants */}
        <g fill="#16a34a" opacity="0.7">
          <circle cx="190" cy="420" r="8" />
          <circle cx="230" cy="430" r="9" />
          <circle cx="270" cy="415" r="7" />
        </g>

        {/* Uso Interno (almacen) - closed */}
        {renderArea("uso-interno-almacen", 380, 280, 60, 80, true)}

        {/* Almacen Auxiliar */}
        {renderArea("almacen-auxiliar", 380, 370, 60, 100, false)}

        {/* Car icons in almacen */}
        <g fill="#9ca3af" opacity="0.4">
          <rect x="390" y="400" width="15" height="25" rx="2" />
          <rect x="415" y="400" width="15" height="25" rx="2" />
        </g>

        {/* Floor Label */}
        <rect x="20" y={viewBoxHeight - 50} width="140" height="35" fill="#2c4622" rx="6" />
        <text x="90" y={viewBoxHeight - 27} textAnchor="middle" fill="white" className="text-sm font-semibold">
          Planta Baja
        </text>

        {/* Legend */}
        {renderLegend(viewBoxWidth - 180, viewBoxHeight - 55)}
      </svg>
    )
  }

  const renderPrimerNivel = () => {
    const viewBoxWidth = 600
    const viewBoxHeight = 450

    return (
      <svg viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} className="w-full h-full" style={{ maxHeight: "450px" }}>
        {/* Background */}
        <rect x="0" y="0" width={viewBoxWidth} height={viewBoxHeight} fill="#f8fafc" rx="12" />

        {/* Outer border */}
        <rect
          x="10"
          y="10"
          width={viewBoxWidth - 20}
          height={viewBoxHeight - 20}
          fill="none"
          stroke="#2c4622"
          strokeWidth="3"
          rx="8"
        />

        {/* Terraza */}
        {renderArea("terraza", 20, 20, 560, 70, false)}

        {/* Terraza railing pattern */}
        <line x1="20" y1="88" x2="580" y2="88" stroke="#60a5fa" strokeWidth="3" />

        {/* Plants on terraza */}
        <g fill="#22c55e" opacity="0.6">
          <circle cx="550" cy="50" r="10" />
        </g>

        {/* Cocina - main container */}
        {renderArea("cocina", 20, 100, 120, 280, false, true)}

        {/* Kitchen sub-areas */}
        {/* Area de Trabajo */}
        {renderChildArea("area-trabajo", 25, 130, 35, 240)}

        {/* Isla */}
        {renderChildArea("isla", 65, 130, 35, 240)}

        {/* Productos */}
        {renderChildArea("productos", 105, 130, 30, 240)}

        {/* Kitchen equipment indicators */}
        <g fill="#d1d5db" opacity="0.5">
          <rect x="27" y="340" width="30" height="20" rx="2" /> {/* Stove */}
          <rect x="27" y="320" width="15" height="15" rx="1" /> {/* Sink */}
        </g>

        {/* Área de Comensales */}
        {renderArea("comensales", 150, 100, 430, 280, false)}

        {/* Tables - round */}
        <g fill="#d4a574" opacity="0.5" stroke="#a3724a" strokeWidth="1">
          <circle cx="220" cy="160" r="25" />
          <circle cx="300" cy="160" r="25" />
          <circle cx="500" cy="320" r="25" />
        </g>

        {/* Tables - rectangular */}
        <g fill="#d4a574" opacity="0.5" stroke="#a3724a" strokeWidth="1">
          <rect x="380" y="130" width="80" height="45" rx="4" />
          <rect x="280" y="250" width="120" height="60" rx="4" />
        </g>

        {/* Chairs indicators */}
        <g fill="#c4a26a" opacity="0.4">
          {/* Chairs around first round table */}
          <rect x="195" y="135" width="10" height="10" rx="2" />
          <rect x="235" y="135" width="10" height="10" rx="2" />
          <rect x="195" y="175" width="10" height="10" rx="2" />
          <rect x="235" y="175" width="10" height="10" rx="2" />
          {/* Chairs around second round table */}
          <rect x="275" y="135" width="10" height="10" rx="2" />
          <rect x="315" y="135" width="10" height="10" rx="2" />
          <rect x="275" y="175" width="10" height="10" rx="2" />
          <rect x="315" y="175" width="10" height="10" rx="2" />
          {/* Chairs around rectangular tables */}
          <rect x="380" y="115" width="10" height="10" rx="2" />
          <rect x="410" y="115" width="10" height="10" rx="2" />
          <rect x="440" y="115" width="10" height="10" rx="2" />
          <rect x="380" y="180" width="10" height="10" rx="2" />
          <rect x="410" y="180" width="10" height="10" rx="2" />
          <rect x="440" y="180" width="10" height="10" rx="2" />
        </g>

        {/* Plants decoration */}
        <g fill="#22c55e" opacity="0.6">
          <circle cx="550" cy="120" r="8" />
          <circle cx="550" cy="200" r="8" />
          <circle cx="180" cy="360" r="10" />
          <circle cx="220" cy="370" r="8" />
        </g>

        {/* Floor Label */}
        <rect x="20" y={viewBoxHeight - 50} width="140" height="35" fill="#2c4622" rx="6" />
        <text x="90" y={viewBoxHeight - 27} textAnchor="middle" fill="white" className="text-sm font-semibold">
          Primer Nivel
        </text>

        {/* Legend */}
        {renderLegend(viewBoxWidth - 180, viewBoxHeight - 55)}
      </svg>
    )
  }

  const renderArea = (
    areaId: string,
    x: number,
    y: number,
    width: number,
    height: number,
    closed: boolean,
    isContainer = false,
  ) => {
    const area = areas.find((a) => a.id === areaId)
    if (!area) return null

    const status = calculateAreaStatus(areaId)
    const colors = getStatusColor(status, closed)
    const isSelected = selectedAreaId === areaId
    const isHovered = hoveredArea === areaId
    const cleaningPlan = getCleaningPlanByArea(areaId)

    return (
      <g key={areaId}>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={colors.fill}
          stroke={isSelected ? "#2c4622" : colors.stroke}
          strokeWidth={isSelected ? 3 : 2}
          rx="6"
          className={cn("transition-all duration-200", !closed && "cursor-pointer hover:opacity-80")}
          onClick={() => !closed && handleAreaClick(area)}
          onMouseEnter={() => setHoveredArea(areaId)}
          onMouseLeave={() => setHoveredArea(null)}
        />

        {/* Area label */}
        <text
          x={x + width / 2}
          y={isContainer ? y + 18 : y + height / 2}
          textAnchor="middle"
          dominantBaseline={isContainer ? "hanging" : "middle"}
          fill={colors.text}
          className="text-xs font-semibold pointer-events-none"
          style={{ fontSize: width < 60 ? "8px" : width < 100 ? "10px" : "12px" }}
        >
          {area.name}
        </text>

        {closed && (
          <text
            x={x + width / 2}
            y={y + height / 2 + 12}
            textAnchor="middle"
            fill="#b91c1c"
            className="text-[8px] pointer-events-none"
          >
            (área cerrada)
          </text>
        )}

        {/* Hover tooltip */}
        {isHovered && (
          <g>
            <rect
              x={x + width / 2 - 100}
              y={y - 75}
              width="200"
              height="70"
              fill="white"
              stroke="#e5e7eb"
              strokeWidth="1"
              rx="8"
              filter="drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))"
            />
            <text x={x + width / 2} y={y - 55} textAnchor="middle" fill="#1f2937" className="text-xs font-bold">
              {area.name}
            </text>
            {closed ? (
              <text x={x + width / 2} y={y - 35} textAnchor="middle" fill="#dc2626" className="text-[10px]">
                Acceso restringido
              </text>
            ) : (
              <>
                <text x={x + width / 2} y={y - 35} textAnchor="middle" fill="#6b7280" className="text-[10px]">
                  Responsable: {cleaningPlan?.responsible || "Sin asignar"}
                </text>
                <text x={x + width / 2} y={y - 20} textAnchor="middle" fill="#6b7280" className="text-[10px]">
                  Frecuencia: {cleaningPlan?.frequency || "N/A"}
                </text>
              </>
            )}
          </g>
        )}
      </g>
    )
  }

  const renderChildArea = (areaId: string, x: number, y: number, width: number, height: number) => {
    const area = areas.find((a) => a.id === areaId)
    if (!area) return null

    const status = calculateAreaStatus(areaId)
    const colors = getStatusColor(status, false)
    const isSelected = selectedAreaId === areaId
    const isHovered = hoveredArea === areaId

    return (
      <g key={areaId}>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={colors.fill}
          stroke={isSelected ? "#2c4622" : colors.stroke}
          strokeWidth={isSelected ? 2 : 1}
          rx="4"
          className="transition-all duration-200 cursor-pointer hover:opacity-80"
          onClick={() => onAreaClick?.(area)}
          onMouseEnter={() => setHoveredArea(areaId)}
          onMouseLeave={() => setHoveredArea(null)}
        />

        {/* Vertical text for narrow areas */}
        <text
          x={x + width / 2}
          y={y + height / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={colors.text}
          className="text-[8px] font-medium pointer-events-none"
          transform={`rotate(-90 ${x + width / 2} ${y + height / 2})`}
        >
          {area.name}
        </text>

        {/* Hover tooltip */}
        {isHovered && (
          <g>
            <rect
              x={x + width + 10}
              y={y}
              width="120"
              height="50"
              fill="white"
              stroke="#e5e7eb"
              strokeWidth="1"
              rx="6"
              filter="drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))"
            />
            <text x={x + width + 70} y={y + 20} textAnchor="middle" fill="#1f2937" className="text-[10px] font-bold">
              {area.name}
            </text>
            <text x={x + width + 70} y={y + 35} textAnchor="middle" fill="#6b7280" className="text-[8px]">
              Parte de: Cocina
            </text>
          </g>
        )}
      </g>
    )
  }

  const renderLegend = (x: number, y: number) => (
    <g>
      <rect x={x} y={y} width="170" height="45" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="6" opacity="0.95" />

      {/* Row 1 */}
      <rect x={x + 8} y={y + 8} width="12" height="12" fill="#d1fae5" stroke="#10b981" strokeWidth="1" rx="2" />
      <text x={x + 24} y={y + 17} fill="#374151" className="text-[8px]">
        Excelente
      </text>

      <rect x={x + 70} y={y + 8} width="12" height="12" fill="#dcfce7" stroke="#22c55e" strokeWidth="1" rx="2" />
      <text x={x + 86} y={y + 17} fill="#374151" className="text-[8px]">
        Bueno
      </text>

      <rect x={x + 122} y={y + 8} width="12" height="12" fill="#fef9c3" stroke="#eab308" strokeWidth="1" rx="2" />
      <text x={x + 138} y={y + 17} fill="#374151" className="text-[8px]">
        Regular
      </text>

      {/* Row 2 */}
      <rect x={x + 8} y={y + 26} width="12" height="12" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" rx="2" />
      <text x={x + 24} y={y + 35} fill="#374151" className="text-[8px]">
        Deficiente
      </text>

      <rect x={x + 70} y={y + 26} width="12" height="12" fill="#fecaca" stroke="#f87171" strokeWidth="1" rx="2" />
      <text x={x + 86} y={y + 35} fill="#374151" className="text-[8px]">
        Cerrada
      </text>

      <rect x={x + 122} y={y + 26} width="12" height="12" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1" rx="2" />
      <text x={x + 138} y={y + 35} fill="#374151" className="text-[8px]">
        Pendiente
      </text>
    </g>
  )

  return (
    <div className="w-full bg-card rounded-xl border border-border p-4 overflow-hidden">
      {floor === "planta-baja" ? renderPlantaBaja() : renderPrimerNivel()}
    </div>
  )
}
