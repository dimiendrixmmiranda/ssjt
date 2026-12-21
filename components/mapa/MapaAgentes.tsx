
'use client'

import dynamic from "next/dynamic"

interface PacienteMapa {
    id: number
    nomeDoPaciente: string
    latitude: number
    longitude: number
}

interface MapaAgentesProps {
    pacientes: PacienteMapa[]
}

const MapaLeaflet = dynamic(
    () => import("./MapaLeaflet"),
    {
        ssr: false,
        loading: () => (
            <div className="h-[500px] w-full flex items-center justify-center bg-gray-100 rounded-lg">
                Carregando mapa...
            </div>
        )
    }
)

export default function MapaAgentes({ pacientes }: MapaAgentesProps) {
    return (
        <div className="w-full h-[500px] rounded-lg overflow-hidden border border-gray-300">
            <MapaLeaflet pacientes={pacientes} />
        </div>
    )
}
