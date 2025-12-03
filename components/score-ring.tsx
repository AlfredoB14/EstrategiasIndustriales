import { cn } from "@/lib/utils"

interface ScoreRingProps {
  score: number
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
}

export function ScoreRing({ score, size = "md", showLabel = true }: ScoreRingProps) {
  const sizes = {
    sm: { ring: 40, stroke: 4, text: "text-xs" },
    md: { ring: 60, stroke: 6, text: "text-sm" },
    lg: { ring: 100, stroke: 8, text: "text-xl" },
  }

  const { ring, stroke, text } = sizes[size]
  const radius = (ring - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  const getColor = (score: number) => {
    if (score >= 90) return "stroke-emerald-500"
    if (score >= 75) return "stroke-green-500"
    if (score >= 50) return "stroke-yellow-500"
    return "stroke-red-500"
  }

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={ring} height={ring} className="-rotate-90">
        <circle
          cx={ring / 2}
          cy={ring / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-muted"
        />
        <circle
          cx={ring / 2}
          cy={ring / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn("transition-all duration-500", getColor(score))}
        />
      </svg>
      {showLabel && <span className={cn("absolute font-bold", text)}>{score}%</span>}
    </div>
  )
}
