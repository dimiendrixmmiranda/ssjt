
'use client'

import { useEffect, useMemo } from "react"
import L from "leaflet"
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap,
    GeoJSON
} from "react-leaflet"

import "leaflet/dist/leaflet.css"
import { Paciente } from "@/generated/prisma/client"
import { PacienteComRelacoes } from "@/hooks/usePacientes"
import Link from "next/link"
import { FaWhatsapp } from "react-icons/fa"
import { BiSolidAmbulance } from "react-icons/bi"
import { AgenteComunitarioComAreas } from "@/hooks/useAgentesComunitarios"

interface MapaLeafletProps {
    pacientes: PacienteComRelacoes[]
    pacienteEncontrado: PacienteComRelacoes | null
    agentes: AgenteComunitarioComAreas[]
}


// Centraliza o mapa nos pacientes encontrados
function AjustarVisualizacao({
    pacientes
}: {
    pacientes: Paciente[]
}) {
    const mapa = useMap()

    useEffect(() => {
        if (pacientes.length === 0) return

        const coordenadas = pacientes.map(
            paciente => L.latLng(
                paciente.latitude!,
                paciente.longitude!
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


const gerarIconePaciente = (cor: string | null) => {
    const corMarcador = cor ?? "#3388ff"

    return L.divIcon({
        className: "",
        html: `
            <svg
                width="30"
                height="30"
                viewBox="0 0 30 30"
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle
                    cx="15"
                    cy="15"
                    r="11"
                    fill="${corMarcador}"
                    stroke="#ffffff"
                    stroke-width="3"
                />
            </svg>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -15]
    })
}

export default function MapaLeaflet({
    pacientes,
    pacienteEncontrado,
    agentes
}: MapaLeafletProps) {
    const centroInicial: [number, number] = [-23.499, -49.91]
    console.log(pacientes.map(paciente => paciente))
    // Somente pacientes com coordenadas cadastradas
    const pacientesComCoordenadas = useMemo(() => {
        return pacientes.filter(
            paciente =>
                paciente.latitude != null &&
                paciente.longitude != null
        )
    }, [pacientes])

    function FocarPaciente({
        paciente
    }: {
        paciente: PacienteComRelacoes | null
    }) {
        const mapa = useMap()

        useEffect(() => {
            if (
                !paciente ||
                paciente.latitude == null ||
                paciente.longitude == null
            ) return

            mapa.flyTo(
                [paciente.latitude, paciente.longitude],
                18,
                {
                    animate: true,
                    duration: 1.5
                }
            )
        }, [mapa, paciente])

        return null
    }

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

            <FocarPaciente paciente={pacienteEncontrado} />

            <AjustarVisualizacao
                pacientes={pacientesComCoordenadas}
            />

            {/* Áreas de atuação dos agentes comunitários */}
            {agentes.map((agente) =>
                agente.areasDeAtuacao.map((area) => (
                    <GeoJSON
                        key={`${agente.id}-${area.id}`}
                        data={
                            area.geometria as unknown as GeoJSON.GeoJsonObject
                        }
                        style={{
                            color: agente.cor ?? "#3388ff",
                            fillColor: agente.cor ?? "#3388ff",
                            fillOpacity: 0.25,
                            weight: 2,
                            opacity: 0.9
                        }}
                    >
                        <Popup>
                            <div className="flex flex-col gap-1">
                                <strong>{area.nome}</strong>
                                <span>
                                    Agente: {agente.nome}
                                </span>
                            </div>
                        </Popup>
                    </GeoJSON>
                ))
            )}

            {pacientesComCoordenadas.map((paciente) => (
                <Marker
                    key={paciente.id}
                    position={[
                        paciente.latitude!,
                        paciente.longitude!
                    ]}
                    icon={gerarIconePaciente(
                        paciente.agenteComunitario?.cor ?? null
                    )}
                >
                    <Popup className="w-[300px]">
                        <div className="flex flex-col gap-1">
                            <div className="flex flex-col gap-2">
                                <h4>Nome: {paciente.nomeDoPaciente}</h4>
                                <p className="m-0!">
                                    Data de Nascimento: {new Date(paciente.dataDeNascimento).toLocaleDateString("pt-BR", {
                                        timeZone: "UTC"
                                    })}
                                </p>
                                <p className="m-0!">
                                    Nome da mãe: {paciente.nomeDaMae}
                                </p>
                                <p className="m-0!">
                                    Agente comunitário: {
                                        paciente.agenteComunitario?.nome ?? "Não informado"
                                    }
                                </p>
                                <div className="grid grid-cols-2 gap-3">
                                    <Link href={'/'} className="m-0! flex items-center gap-1 text-verde! border border-verde-escuro! p-2 rounded-lg transition-all duration-300 hover:bg-verde-escuro hover:text-white!">
                                        <FaWhatsapp className="text-xl" />
                                        <p className="m-0! mt-[2px]!">{paciente.telefoneWhatsApp}</p>
                                    </Link>
                                    <Link href={'/'} className="m-0! flex items-center gap-1 text-red-500! border border-red-500! p-2 rounded-lg transition-all duration-300 hover:bg-red-500 hover:text-white!">
                                        <BiSolidAmbulance className="text-xl" />
                                        <p className="m-0! mt-[2px]!">{paciente.telefoneWhatsApp}</p>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    )
}
