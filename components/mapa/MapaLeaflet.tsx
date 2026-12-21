
'use client'

import { useEffect } from "react"
import L from "leaflet"
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap
} from "react-leaflet"

import "leaflet/dist/leaflet.css"

interface PacienteMapa {
    id: number
    nomeDoPaciente: string
    latitude: number
    longitude: number
}

interface MapaLeafletProps {
    pacientes: PacienteMapa[]
}

// Ícone dos marcadores
const iconePaciente = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
})

// Centraliza o mapa nos pacientes encontrados
function AjustarVisualizacao({
    pacientes
}: {
    pacientes: PacienteMapa[]
}) {
    const mapa = useMap()

    useEffect(() => {
        if (pacientes.length === 0) return

        const coordenadas = pacientes.map(
            paciente => L.latLng(
                paciente.latitude,
                paciente.longitude
            )
        )

        if (coordenadas.length === 1) {
            mapa.setView(coordenadas[0], 16)
        } else {
            mapa.fitBounds(
                L.latLngBounds(coordenadas),
                { padding: [40, 40], maxZoom: 16 }
            )
        }
    }, [mapa, pacientes])

    return null
}

export default function MapaLeaflet({
    pacientes
}: MapaLeafletProps) {
    const centroInicial: [number, number] = [-23.499, -49.91]

    return (
        <MapContainer
            center={centroInicial}
            zoom={13}
            scrollWheelZoom={true}
            className="w-full h-full"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <AjustarVisualizacao pacientes={pacientes} />

            {pacientes.map((paciente) => (
                <Marker
                    key={paciente.id}
                    position={[
                        paciente.latitude,
                        paciente.longitude
                    ]}
                    icon={iconePaciente}
                >
                    <Popup>
                        <div className="flex flex-col gap-1">
                            <strong>
                                {paciente.nomeDoPaciente}
                            </strong>

                            <span>
                                Paciente cadastrado no SSJT
                            </span>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    )
}
