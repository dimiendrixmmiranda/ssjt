
'use client'

import { AgenteComunitarioComAreas } from "@/hooks/useAgentesComunitarios"
import { PacienteComRelacoes } from "@/hooks/usePacientes"
import dynamic from "next/dynamic"

interface MapaAgentesProps {
    pacientes: PacienteComRelacoes[]
    pacienteEncontrado: PacienteComRelacoes | null
    agentes: AgenteComunitarioComAreas[]
}

const MapaLeaflet = dynamic(
    () => import("@/components/mapa/MapaLeaflet"),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-full flex items-center justify-center">
                Carregando mapa...
            </div>
        )
    }
)

export default function MapaAgentes({
    pacientes,
    pacienteEncontrado,
    agentes
}: MapaAgentesProps) {
    return (
        <div className="w-full h-[500px] rounded-lg overflow-hidden border border-gray-300">
            <MapaLeaflet
                pacientes={pacientes}
                pacienteEncontrado={pacienteEncontrado}
                agentes={agentes}
            />
        </div>
    )
}