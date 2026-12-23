'use client'

import {
    MapContainer,
    TileLayer
} from "react-leaflet"

import MapaAreasDeAtuacao, {
    AreaParaMapa
} from "./MapaAreasDeAtuacao"

interface EditorMapaAreasProps {
    cor: string
    areas: AreaParaMapa[]
    onChange: (areas: AreaParaMapa[]) => void
}

export default function EditorMapaAreas({
    cor,
    areas,
    onChange
}: EditorMapaAreasProps) {

    return (
        <div className="w-full h-[450px] rounded-xl overflow-hidden">
            <MapContainer
                center={[-23.499, -49.91]}
                zoom={13}
                scrollWheelZoom
                className="w-full h-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapaAreasDeAtuacao
                    cor={cor}
                    areas={areas}
                    onChange={onChange}
                />
            </MapContainer>
        </div>
    )
}