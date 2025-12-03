export interface Area {
  id: string
  name: string
  floor: "planta-baja" | "primer-nivel"
  description: string
  position: { x: number; y: number; width: number; height: number }
  closed?: boolean
  parentId?: string
}

export interface CleaningPlan {
  id: string
  areaId: string
  activities: string[]
  tools: string[]
  frequency: "diaria" | "semanal" | "mensual"
  responsible: string
  observations: string
}

export interface ChecklistItem {
  id: string
  description: string
  category: "limpieza" | "orden" | "seguridad" | "mantenimiento"
}

export interface ZoneChecklist {
  id: string
  areaId: string
  items: ChecklistItem[]
}

export interface MonthlyChecklistEntry {
  id: string
  areaId: string
  month: string // Format: "2026-01"
  items: {
    itemId: string
    cumple: boolean | null
    observaciones: string
  }[]
  nombre: string
  firma: string
  fechaRevision: string
}

export interface ChecklistCompletion {
  id: string
  areaId: string
  areaName: string
  responsable: string
  fecha: string
  hora: string
  items: {
    id: string
    description: string
    checked: boolean
  }[]
  completado: boolean
}

export interface Capacitacion {
  id: string
  titulo: string
  descripcion: string
  fechaProgramada: string
  instructor: string
  duracion: string
  status: "programada" | "completada" | "pendiente"
}

export interface Auditoria {
  id: string
  tipo: "interna" | "cruzada" | "externa"
  titulo: string
  descripcion: string
  fechaProgramada: string
  auditor: string
  status: "programada" | "completada" | "pendiente"
  resultado?: "aprobada" | "con-observaciones" | "no-aprobada"
}

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "supervisor" | "colaborador"
  avatar?: string
}

export interface Notification {
  id: string
  type: "alerta" | "recordatorio" | "incumplimiento"
  title: string
  message: string
  areaId?: string
  date: string
  read: boolean
}

// Sample data - Areas (keeping existing structure)
export const areas: Area[] = [
  // Planta Baja areas
  {
    id: "entrada",
    name: "Entrada",
    floor: "planta-baja",
    description: "Entrada principal con piso hexagonal",
    position: { x: 5, y: 2, width: 18, height: 18 },
  },
  {
    id: "casa",
    name: "Casa",
    floor: "planta-baja",
    description: "Área cerrada - Casa principal",
    position: { x: 28, y: 2, width: 22, height: 20 },
    closed: true,
  },
  {
    id: "bodega",
    name: "Bodega",
    floor: "planta-baja",
    description: "Área cerrada - Bodega",
    position: { x: 50, y: 12, width: 6, height: 10 },
    closed: true,
  },
  {
    id: "primer-nivel-acceso",
    name: "Primer Nivel",
    floor: "planta-baja",
    description: "Acceso al primer nivel - Área de comedor",
    position: { x: 56, y: 2, width: 24, height: 28 },
  },
  {
    id: "estacionamiento",
    name: "Zona de Estacionamiento",
    floor: "planta-baja",
    description: "Área de estacionamiento para vehículos",
    position: { x: 5, y: 25, width: 50, height: 40 },
  },
  {
    id: "sanitarios",
    name: "Sanitarios",
    floor: "planta-baja",
    description: "Baños para personal y visitantes",
    position: { x: 5, y: 68, width: 15, height: 20 },
  },
  {
    id: "uso-interno-sanitarios",
    name: "Uso Interno",
    floor: "planta-baja",
    description: "Área cerrada - Uso interno",
    position: { x: 20, y: 68, width: 8, height: 20 },
    closed: true,
  },
  {
    id: "jardineras",
    name: "Jardineras",
    floor: "planta-baja",
    description: "Áreas verdes y jardinería",
    position: { x: 32, y: 68, width: 25, height: 20 },
  },
  {
    id: "uso-interno-almacen",
    name: "Uso Interno",
    floor: "planta-baja",
    description: "Área cerrada - Uso interno junto a almacén",
    position: { x: 70, y: 55, width: 10, height: 15 },
    closed: true,
  },
  {
    id: "almacen-auxiliar",
    name: "Almacén Auxiliar",
    floor: "planta-baja",
    description: "Almacén de materiales y suministros",
    position: { x: 70, y: 70, width: 10, height: 20 },
  },
  // Primer Nivel areas
  {
    id: "terraza",
    name: "Terraza",
    floor: "primer-nivel",
    description: "Área exterior de descanso",
    position: { x: 5, y: 2, width: 90, height: 15 },
  },
  {
    id: "cocina",
    name: "Cocina",
    floor: "primer-nivel",
    description: "Área de preparación de alimentos",
    position: { x: 5, y: 20, width: 22, height: 55 },
  },
  {
    id: "area-trabajo",
    name: "Área de Trabajo",
    floor: "primer-nivel",
    description: "Zona de trabajo en cocina",
    position: { x: 6, y: 25, width: 6, height: 45 },
    parentId: "cocina",
  },
  {
    id: "isla",
    name: "Isla",
    floor: "primer-nivel",
    description: "Isla de trabajo en cocina",
    position: { x: 13, y: 25, width: 6, height: 45 },
    parentId: "cocina",
  },
  {
    id: "productos",
    name: "Productos",
    floor: "primer-nivel",
    description: "Almacenamiento de productos",
    position: { x: 20, y: 25, width: 6, height: 45 },
    parentId: "cocina",
  },
  {
    id: "comensales",
    name: "Área de Comensales",
    floor: "primer-nivel",
    description: "Comedor y área de servicio de alimentos",
    position: { x: 28, y: 20, width: 67, height: 75 },
  },
]

export const cleaningPlans: CleaningPlan[] = [
  {
    id: "cp-1",
    areaId: "entrada",
    activities: ["Barrer piso hexagonal", "Trapear", "Limpiar puertas de vidrio", "Sacudir decoraciones"],
    tools: ["Escoba", "Trapeador", "Limpiador multiusos", "Franela"],
    frequency: "diaria",
    responsible: "Carlos Mendoza",
    observations: "Mantener el piso hexagonal limpio y sin obstáculos",
  },
  {
    id: "cp-2",
    areaId: "estacionamiento",
    activities: [
      "Delimitación de espacios de vehículos y áreas peatonales",
      "Retiro de objetos fuera de lugar",
      "Limpieza semanal del lugar",
    ],
    tools: ["Escoba industrial", "Manguera", "Desengrasante", "Bolsas de basura", "Pintura para señalización"],
    frequency: "semanal",
    responsible: "Carlos Mendoza",
    observations: "Mantener libre de obstáculos y bien señalizado",
  },
  {
    id: "cp-3",
    areaId: "sanitarios",
    activities: [
      "Limpieza y desinfección semanal de pisos, sanitarios y lavabos",
      "Reposición de insumos como papel y jabón",
      "Mantenimiento de higiene general",
    ],
    tools: ["Desinfectante", "Cloro", "Papel higiénico", "Jabón líquido", "Limpiador de vidrios", "Trapeador"],
    frequency: "semanal",
    responsible: "María García",
    observations: "Verificar funcionamiento de instalaciones hidráulicas",
  },
  {
    id: "cp-4",
    areaId: "jardineras",
    activities: [
      "Retiro de residuos y objetos fuera de lugar",
      "Clasificación y correcta disposición de basura",
      "Riego y poda de plantas",
      "Organización de materiales de jardinería",
    ],
    tools: ["Sistema de riego", "Tijeras de poda", "Rastrillo", "Fertilizantes", "Bolsas de basura", "Contenedores"],
    frequency: "semanal",
    responsible: "Pedro López",
    observations: "Mantener las plantas en buen estado y área verde limpia",
  },
  {
    id: "cp-5",
    areaId: "terraza",
    activities: [
      "Orden y limpieza de mesas, sillas y pisos",
      "Retiro de objetos fuera de lugar",
      "Barrido y mantenimiento del mobiliario exterior",
      "Señalización de áreas de uso y de mantenimiento",
    ],
    tools: ["Escoba", "Trapo húmedo", "Limpiador multiusos", "Señalización", "Bolsas de basura"],
    frequency: "semanal",
    responsible: "Diego Torres",
    observations: "Revisar estado del mobiliario exterior",
  },
  {
    id: "cp-6",
    areaId: "cocina",
    activities: [
      "Limpieza y desinfección de superficies, utensilios y equipos",
      "Organización de ingredientes y herramientas de trabajo",
      "Eliminación de residuos de manera correcta",
      "Control de higiene y seguridad alimentaria",
    ],
    tools: ["Desengrasante", "Sanitizante", "Esponjas industriales", "Trapos de microfibra", "Contenedores clasificados"],
    frequency: "diaria",
    responsible: "Roberto Hernández",
    observations: "Cumplir normativas de seguridad alimentaria",
  },
  {
    id: "cp-7",
    areaId: "comensales",
    activities: [
      "Organización de mesas y sillas",
      "Limpieza de mesas, sillas y pisos después de cada uso",
      "Reposición de servilletas, utensilios y manteles",
      "Verificación del estado del mobiliario y señalización de áreas de paso",
    ],
    tools: ["Trapos de microfibra", "Desinfectante alimentario", "Escoba", "Trapeador", "Servilletas", "Utensilios"],
    frequency: "diaria",
    responsible: "Laura Sánchez",
    observations: "Mantener estándares de higiene alimentaria",
  },
  {
    id: "cp-8",
    areaId: "almacen-auxiliar",
    activities: [
      "Clasificación de materiales y utensilios según categoría",
      "Ubicación de cada elemento",
      "Limpieza periódica",
    ],
    tools: ["Escoba", "Trapo", "Etiquetas", "Inventario", "Contenedores organizadores"],
    frequency: "semanal",
    responsible: "Carlos Mendoza",
    observations: "Mantener orden FIFO y clasificación clara",
  },
]

export const defaultChecklistItems: ChecklistItem[] = [
  { id: "cl-1", description: "Pisos limpios y sin manchas", category: "limpieza" },
  { id: "cl-2", description: "Superficies libres de polvo", category: "limpieza" },
  { id: "cl-3", description: "Basura recolectada y botes vacíos", category: "limpieza" },
  { id: "cl-4", description: "Materiales y herramientas en su lugar", category: "orden" },
  { id: "cl-5", description: "Señalización visible y en buen estado", category: "orden" },
  { id: "cl-6", description: "Pasillos y accesos despejados", category: "orden" },
  { id: "cl-7", description: "Extintores accesibles y vigentes", category: "seguridad" },
  { id: "cl-8", description: "Salidas de emergencia despejadas", category: "seguridad" },
  { id: "cl-9", description: "Iluminación funcionando correctamente", category: "mantenimiento" },
  { id: "cl-10", description: "Sin daños visibles en instalaciones", category: "mantenimiento" },
]

// Checklists específicos por zona
export const zoneChecklists: ZoneChecklist[] = [
  {
    id: "zc-estacionamiento",
    areaId: "estacionamiento",
    items: [
      {
        id: "est-1",
        description: "Delimitación de espacios de vehículos y áreas peatonales",
        category: "orden",
      },
      {
        id: "est-2",
        description: "Retiro de objetos fuera de lugar",
        category: "orden",
      },
      {
        id: "est-3",
        description: "Limpieza semanal del lugar",
        category: "limpieza",
      },
    ],
  },
  {
    id: "zc-sanitarios",
    areaId: "sanitarios",
    items: [
      {
        id: "san-1",
        description: "Limpieza y desinfección semanal de pisos, sanitarios y lavabos",
        category: "limpieza",
      },
      {
        id: "san-2",
        description: "Reposición de insumos como papel y jabón",
        category: "mantenimiento",
      },
      {
        id: "san-3",
        description: "Mantenimiento de higiene general",
        category: "limpieza",
      },
    ],
  },
  {
    id: "zc-jardineras",
    areaId: "jardineras",
    items: [
      {
        id: "jar-1",
        description: "Retiro de residuos y objetos fuera de lugar",
        category: "limpieza",
      },
      {
        id: "jar-2",
        description: "Clasificación y correcta disposición de basura",
        category: "orden",
      },
      {
        id: "jar-3",
        description: "Riego y poda de plantas",
        category: "mantenimiento",
      },
      {
        id: "jar-4",
        description: "Organización de materiales de jardinería",
        category: "orden",
      },
    ],
  },
  {
    id: "zc-almacen",
    areaId: "almacen-auxiliar",
    items: [
      {
        id: "alm-1",
        description: "Clasificación de materiales y utensilios según categoría",
        category: "orden",
      },
      {
        id: "alm-2",
        description: "Ubicación de cada elemento",
        category: "orden",
      },
      {
        id: "alm-3",
        description: "Limpieza periódica",
        category: "limpieza",
      },
    ],
  },
  {
    id: "zc-comensales",
    areaId: "comensales",
    items: [
      {
        id: "com-1",
        description: "Organización de mesas y sillas",
        category: "orden",
      },
      {
        id: "com-2",
        description: "Limpieza de mesas, sillas y pisos después de cada uso",
        category: "limpieza",
      },
      {
        id: "com-3",
        description: "Reposición de servilletas, utensilios y manteles",
        category: "mantenimiento",
      },
      {
        id: "com-4",
        description: "Verificación del estado del mobiliario y señalización de áreas de paso",
        category: "seguridad",
      },
    ],
  },
  {
    id: "zc-cocina",
    areaId: "cocina",
    items: [
      {
        id: "coc-1",
        description: "Limpieza y desinfección de superficies, utensilios y equipos",
        category: "limpieza",
      },
      {
        id: "coc-2",
        description: "Organización de ingredientes y herramientas de trabajo",
        category: "orden",
      },
      {
        id: "coc-3",
        description: "Eliminación de residuos de manera correcta",
        category: "limpieza",
      },
      {
        id: "coc-4",
        description: "Control de higiene y seguridad alimentaria",
        category: "seguridad",
      },
    ],
  },
  {
    id: "zc-terraza",
    areaId: "terraza",
    items: [
      {
        id: "ter-1",
        description: "Orden y limpieza de mesas, sillas y pisos",
        category: "limpieza",
      },
      {
        id: "ter-2",
        description: "Retiro de objetos fuera de lugar",
        category: "orden",
      },
      {
        id: "ter-3",
        description: "Barrido y mantenimiento del mobiliario exterior",
        category: "mantenimiento",
      },
      {
        id: "ter-4",
        description: "Señalización de áreas de uso y de mantenimiento",
        category: "seguridad",
      },
    ],
  },
]

export const capacitaciones: Capacitacion[] = [
  {
    id: "cap-1",
    titulo: "Metodología 5S",
    descripcion: "Introducción y fundamentos de la metodología 5S: Seiri, Seiton, Seiso, Seiketsu y Shitsuke",
    fechaProgramada: "2026-01-15",
    instructor: "Consultor Externo",
    duracion: "4 horas",
    status: "programada",
  },
  {
    id: "cap-2",
    titulo: "Seguridad e Higiene Laboral",
    descripcion: "Normas de seguridad, uso de EPP, prevención de accidentes y protocolos de emergencia",
    fechaProgramada: "2026-02-12",
    instructor: "Ing. Seguridad Industrial",
    duracion: "6 horas",
    status: "programada",
  },
  {
    id: "cap-3",
    titulo: "Mantenimiento y Limpieza de Áreas Comunes",
    descripcion: "Técnicas de limpieza profesional, uso correcto de productos y mantenimiento preventivo",
    fechaProgramada: "2026-03-18",
    instructor: "María García",
    duracion: "3 horas",
    status: "programada",
  },
  {
    id: "cap-4",
    titulo: "Cultura Organizacional y Disciplina",
    descripcion: "Valores de la empresa, trabajo en equipo, comunicación efectiva y compromiso organizacional",
    fechaProgramada: "2026-04-22",
    instructor: "Recursos Humanos",
    duracion: "4 horas",
    status: "programada",
  },
  {
    id: "cap-5",
    titulo: "Ergonomía y Buenas Prácticas Laborales",
    descripcion: "Posturas correctas, manejo de cargas, pausas activas y bienestar laboral",
    fechaProgramada: "2026-05-20",
    instructor: "Especialista en Salud Ocupacional",
    duracion: "3 horas",
    status: "programada",
  },
  {
    id: "cap-6",
    titulo: "Prevención de Riesgos y Señalización",
    descripcion: "Identificación de riesgos, uso de señalización, mapas de riesgo y planes de contingencia",
    fechaProgramada: "2026-06-17",
    instructor: "Ing. Seguridad Industrial",
    duracion: "4 horas",
    status: "programada",
  },
  {
    id: "cap-7",
    titulo: "Taller de Mejora Continua",
    descripcion: "Herramientas de mejora continua, identificación de oportunidades y proyectos de mejora",
    fechaProgramada: "2026-07-15",
    instructor: "Consultor Externo",
    duracion: "6 horas",
    status: "programada",
  },
]

export const auditorias: Auditoria[] = [
  {
    id: "aud-1",
    tipo: "interna",
    titulo: "Auditoría Interna Q1",
    descripcion: "Revisión de listas de chequeo y cumplimiento básico del primer trimestre",
    fechaProgramada: "2026-03-25",
    auditor: "María García",
    status: "programada",
  },
  {
    id: "aud-2",
    tipo: "cruzada",
    titulo: "Auditoría Cruzada Q1",
    descripcion: "Evaluación entre equipos distintos para obtener perspectiva objetiva",
    fechaProgramada: "2026-03-28",
    auditor: "Equipo Cocina ↔ Equipo Comensales",
    status: "programada",
  },
  {
    id: "aud-3",
    tipo: "interna",
    titulo: "Auditoría Interna Q2",
    descripcion: "Revisión de listas de chequeo y cumplimiento básico del segundo trimestre",
    fechaProgramada: "2026-06-25",
    auditor: "Carlos Mendoza",
    status: "programada",
  },
  {
    id: "aud-4",
    tipo: "cruzada",
    titulo: "Auditoría Cruzada Q2",
    descripcion: "Evaluación entre equipos distintos para obtener perspectiva objetiva",
    fechaProgramada: "2026-06-28",
    auditor: "Equipo Sanitarios ↔ Equipo Entrada",
    status: "programada",
  },
  {
    id: "aud-5",
    tipo: "externa",
    titulo: "Auditoría Externa Semestral",
    descripcion: "Análisis profesional e imparcial del sistema 5S por institución externa",
    fechaProgramada: "2026-07-10",
    auditor: "Consultoría Externa Certificada",
    status: "programada",
  },
  {
    id: "aud-6",
    tipo: "interna",
    titulo: "Auditoría Interna Q3",
    descripcion: "Revisión de listas de chequeo y cumplimiento básico del tercer trimestre",
    fechaProgramada: "2026-09-25",
    auditor: "Ana Martínez",
    status: "programada",
  },
  {
    id: "aud-7",
    tipo: "cruzada",
    titulo: "Auditoría Cruzada Q3",
    descripcion: "Evaluación entre equipos distintos para obtener perspectiva objetiva",
    fechaProgramada: "2026-09-28",
    auditor: "Equipo Terraza ↔ Equipo Jardineras",
    status: "programada",
  },
  {
    id: "aud-8",
    tipo: "interna",
    titulo: "Auditoría Interna Q4",
    descripcion: "Revisión de listas de chequeo y cumplimiento básico del cuarto trimestre",
    fechaProgramada: "2026-12-15",
    auditor: "María García",
    status: "programada",
  },
  {
    id: "aud-9",
    tipo: "externa",
    titulo: "Auditoría Externa Anual",
    descripcion: "Evaluación anual completa del sistema 5S por institución externa certificada",
    fechaProgramada: "2026-12-20",
    auditor: "Consultoría Externa Certificada",
    status: "programada",
  },
]

export const users: User[] = [
  { id: "1", name: "Admin Principal", email: "admin@empresa.com", role: "admin" },
  { id: "2", name: "María García", email: "maria@empresa.com", role: "supervisor" },
  { id: "3", name: "Carlos Mendoza", email: "carlos@empresa.com", role: "colaborador" },
  { id: "4", name: "Ana Martínez", email: "ana@empresa.com", role: "supervisor" },
  { id: "5", name: "Pedro López", email: "pedro@empresa.com", role: "supervisor" },
  { id: "6", name: "Diego Torres", email: "diego@empresa.com", role: "colaborador" },
  { id: "7", name: "Laura Sánchez", email: "laura@empresa.com", role: "supervisor" },
  { id: "8", name: "Roberto Hernández", email: "roberto@empresa.com", role: "colaborador" },
]

export const notifications: Notification[] = [
  {
    id: "1",
    type: "recordatorio",
    title: "Capacitación programada",
    message: "Recordatorio: Capacitación de Metodología 5S el 15 de enero.",
    date: "2026-01-10",
    read: false,
  },
  {
    id: "2",
    type: "alerta",
    title: "Chequeo mensual pendiente",
    message: "El chequeo mensual de Cocina no se ha completado.",
    areaId: "cocina",
    date: "2026-01-05",
    read: false,
  },
]

export const inspections: Inspection[] = [
  {
    id: "insp-1",
    areaId: "entrada",
    date: "2025-11-20",
    inspector: "María García",
    status: "bueno",
    comments: "Área en buen estado general",
    scores: {
      clasificacion: 8,
      orden: 9,
      limpieza: 8,
      estandarizacion: 7,
      disciplina: 8,
    },
    totalScore: 80,
  },
  {
    id: "insp-2",
    areaId: "sanitarios",
    date: "2025-11-18",
    inspector: "Carlos Mendoza",
    status: "excelente",
    comments: "Todo en orden",
    scores: {
      clasificacion: 10,
      orden: 9,
      limpieza: 10,
      estandarizacion: 9,
      disciplina: 10,
    },
    totalScore: 96,
  },
  {
    id: "insp-3",
    areaId: "cocina",
    date: "2025-11-15",
    inspector: "Laura Sánchez",
    status: "bueno",
    comments: "Se requiere mantenimiento menor",
    scores: {
      clasificacion: 8,
      orden: 8,
      limpieza: 9,
      estandarizacion: 7,
      disciplina: 8,
    },
    totalScore: 80,
  },
  {
    id: "insp-4",
    areaId: "comensales",
    date: "2025-11-12",
    inspector: "Ana Martínez",
    status: "regular",
    comments: "Algunas mesas necesitan limpieza profunda",
    scores: {
      clasificacion: 6,
      orden: 7,
      limpieza: 6,
      estandarizacion: 6,
      disciplina: 7,
    },
    totalScore: 64,
  },
]

export type AreaStatus = "excelente" | "bueno" | "regular" | "deficiente" | "pendiente"

export interface Inspection {
  id: string
  areaId: string
  date: string
  inspector: string
  status: AreaStatus
  comments?: string
  scores?: {
    clasificacion: number
    orden: number
    limpieza: number
    estandarizacion: number
    disciplina: number
  }
  totalScore?: number
}

export function getAreaById(id: string): Area | undefined {
  return areas.find((area) => area.id === id)
}

export function getCleaningPlanByArea(areaId: string): CleaningPlan | undefined {
  return cleaningPlans.find((cp) => cp.areaId === areaId)
}

export function getOpenAreas(): Area[] {
  return areas.filter((area) => !area.closed && !area.parentId)
}

export function calculateAreaStatus(areaId: string): AreaStatus {
  const latestInspection = getLatestInspection(areaId)
  if (!latestInspection) return "pendiente"
  return latestInspection.status
}

export function getLatestInspection(areaId: string): Inspection | undefined {
  const areaInspections = inspections
    .filter((i) => i.areaId === areaId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  return areaInspections[0]
}

export function getInspectionsByArea(areaId: string): Inspection[] {
  return inspections
    .filter((i) => i.areaId === areaId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getChecklistByArea(areaId: string): ZoneChecklist | undefined {
  return zoneChecklists.find((zc) => zc.areaId === areaId)
}

// Almacenamiento de chequeos completados (en producción esto estaría en una base de datos)
export const checklistCompletions: ChecklistCompletion[] = []

export function saveChecklistCompletion(completion: Omit<ChecklistCompletion, "id">): ChecklistCompletion {
  const newCompletion: ChecklistCompletion = {
    id: `completion-${Date.now()}`,
    ...completion,
  }
  checklistCompletions.push(newCompletion)
  return newCompletion
}

export function getChecklistCompletionsByArea(areaId: string): ChecklistCompletion[] {
  return checklistCompletions
    .filter((c) => c.areaId === areaId)
    .sort((a, b) => {
      const dateA = new Date(`${a.fecha} ${a.hora}`)
      const dateB = new Date(`${b.fecha} ${b.hora}`)
      return dateB.getTime() - dateA.getTime()
    })
}
