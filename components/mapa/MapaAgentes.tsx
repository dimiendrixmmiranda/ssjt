
'use client'

import { Paciente } from "@/generated/prisma/client"
import { PacienteComRelacoes } from "@/hooks/usePacientes"
import dynamic from "next/dynamic"

interface MapaAgentesProps {
    pacientes: PacienteComRelacoes[]
    pacienteEncontrado: PacienteComRelacoes | null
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

export default function MapaAgentes({ pacientes, pacienteEncontrado }: MapaAgentesProps) {
    return (
        <div className="w-full h-[500px] rounded-lg overflow-hidden border border-gray-300">
            <MapaLeaflet
                pacientes={pacientes}
                pacienteEncontrado={pacienteEncontrado}
            />
        </div>
    )
}
