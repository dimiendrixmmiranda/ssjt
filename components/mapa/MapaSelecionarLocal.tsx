
'use client'

import { useEffect, useState } from 'react'
import L from 'leaflet'

import {
    MapContainer,
    TileLayer,
    Marker,
    useMap,
    useMapEvents
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

interface MapaSelecionarLocalProps {
    latitude: number | null
    longitude: number | null
    onChange: (latitude: number, longitude: number) => void
}

// Ícone do marcador
const iconeLocal = L.divIcon({
    className: '',
    html: `
        <div style="
            background-color: #07994C;
            width: 30px;
            height: 30px;
            border: 3px solid white;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 2px 6px rgba(0,0,0,0.4);
        ">
        </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 30]
})

// Controla os cliques no mapa
function SelecionarLocal({
    onChange
}: {
    onChange: (latitude: number, longitude: number) => void
}) {

    useMapEvents({
        click(e) {
            onChange(
                e.latlng.lat,
                e.latlng.lng
            )
        }
    })

    return null
}

// Atualiza o centro do mapa quando as coordenadas mudam
function CentralizarMapa({
    latitude,
    longitude
}: {
    latitude: number
    longitude: number
}) {

    const mapa = useMap()

    useEffect(() => {
        mapa.setView(
            [latitude, longitude],
            17
        )
    }, [latitude, longitude, mapa])

    return null
}

export default function MapaSelecionarLocal({
    latitude,
    longitude,
    onChange
}: MapaSelecionarLocalProps) {

    const [localizacaoAtual, setLocalizacaoAtual] = useState(false)
    const [erroLocalizacao, setErroLocalizacao] = useState('')

    // Centro inicial: Brasil
    const centroInicial: [number, number] = [
        -23.49971004503132,
        -49.92515033123619
    ]

    const latitudeMapa = latitude ?? centroInicial[0]
    const longitudeMapa = longitude ?? centroInicial[1]

    const buscarMinhaLocalizacao = () => {

        if (!navigator.geolocation) {
            setErroLocalizacao(
                'Seu navegador não oferece suporte à geolocalização.'
            )
            return
        }

        setLocalizacaoAtual(true)
        setErroLocalizacao('')

        navigator.geolocation.getCurrentPosition(
            (posicao) => {

                const lat = posicao.coords.latitude
                const lng = posicao.coords.longitude

                onChange(lat, lng)

                setLocalizacaoAtual(false)
            },
            () => {
                setErroLocalizacao(
                    'Não foi possível obter sua localização. Verifique a permissão do navegador.'
                )

                setLocalizacaoAtual(false)
            },
            {
                enableHighAccuracy: true,
                timeout: 15000
            }
        )
    }

    return (
        <div className="w-full flex flex-col gap-3">

            <div className="flex items-center justify-between gap-3 flex-wrap">

                <div>
                    <h3 className="font-semibold text-gray-800">
                        Localização da residência
                    </h3>

                    <p className="text-sm text-gray-500">
                        Clique no mapa para marcar a residência do paciente.
                    </p>
                </div>
            </div>

            {erroLocalizacao && (
                <p className="text-sm text-red-600">
                    {erroLocalizacao}
                </p>
            )}

            <div className="w-full h-[400px] rounded-xl overflow-hidden border border-gray-300 z-0">

                <MapContainer
                    center={[latitudeMapa, longitudeMapa]}
                    zoom={latitude !== null && longitude !== null ? 17 : 13}
                    scrollWheelZoom
                    className="w-full h-full"
                >

                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <SelecionarLocal onChange={onChange} />

                    <CentralizarMapa
                        latitude={latitudeMapa}
                        longitude={longitudeMapa}
                    />

                    {latitude !== null && longitude !== null && (
                        <Marker
                            position={[latitude, longitude]}
                            icon={iconeLocal}
                        />
                    )}

                </MapContainer>

            </div>

            <div className="grid grid-cols-2 gap-3">

                <div className="bg-gray-50 border rounded-lg p-3">
                    <span className="text-xs text-gray-500">
                        Latitude
                    </span>

                    <p className="font-medium text-gray-800">
                        {latitude !== null
                            ? latitude.toFixed(7)
                            : 'Não selecionada'
                        }
                    </p>
                </div>

                <div className="bg-gray-50 border rounded-lg p-3">
                    <span className="text-xs text-gray-500">
                        Longitude
                    </span>

                    <p className="font-medium text-gray-800">
                        {longitude !== null
                            ? longitude.toFixed(7)
                            : 'Não selecionada'
                        }
                    </p>
                </div>
            </div>
        </div>
    )
}
