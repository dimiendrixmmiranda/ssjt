'use client'

import { useEffect, useRef } from "react"
import { useMap } from "react-leaflet"
import L from "leaflet"

import "@geoman-io/leaflet-geoman-free"
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css"

import "leaflet/dist/leaflet.css"

export interface AreaParaMapa {
    id: number | string
    nome: string
    geometria: GeoJSON.Polygon
}

interface MapaAreasDeAtuacaoProps {
    cor: string
    areas: AreaParaMapa[]
    onChange: (areas: AreaParaMapa[]) => void
}


export function obterGeometria(camada: L.Layer): GeoJSON.Polygon {
    const poligono = camada as L.Polygon

    return poligono.toGeoJSON().geometry as GeoJSON.Polygon
}

export default function MapaAreasDeAtuacao({
    cor,
    areas,
    onChange
}: MapaAreasDeAtuacaoProps) {

    const mapa = useMap()

    const grupoRef = useRef<L.FeatureGroup | null>(null)
    const areasRef = useRef<AreaParaMapa[]>(areas)
    const onChangeRef = useRef(onChange)

    // Mantém os valores mais recentes disponíveis nos eventos do mapa
    useEffect(() => {
        areasRef.current = areas
        onChangeRef.current = onChange
    }, [areas, onChange])

    // Configura o desenho e os controles do Geoman
    useEffect(() => {
        const grupo = L.featureGroup().addTo(mapa)

        grupoRef.current = grupo

        mapa.pm.setGlobalOptions({
            layerGroup: grupo,
            allowSelfIntersection: false
        })

        mapa.pm.addControls({
            position: "topleft",

            drawMarker: false,
            drawCircle: false,
            drawCircleMarker: false,
            drawPolyline: false,
            drawRectangle: false,
            drawText: false,

            drawPolygon: true,

            editMode: true,
            dragMode: false,
            cutPolygon: false,
            removalMode: true,
            rotateMode: false
        })

        // Quando o usuário desenhar uma nova área
        const aoCriarArea = (evento: any) => {
            const camada = evento.layer as L.Layer

            const nome = window.prompt(
                "Informe o nome desta área de atuação:"
            )

            if (!nome?.trim()) {
                grupo.removeLayer(camada)
                return
            }

            const poligono = camada as L.Polygon

            poligono.setStyle({
                color: cor,
                fillColor: cor,
                fillOpacity: 0.35,
                weight: 2
            })

            const novaArea: AreaParaMapa = {
                id: `nova-${Date.now()}`,
                nome: nome.trim(),
                geometria: obterGeometria(camada)
            }

            const novasAreas = [
                ...areasRef.current,
                novaArea
            ]

            areasRef.current = novasAreas
            onChangeRef.current(novasAreas)
        }

        // Quando uma área for editada
        const aoEditarArea = () => {
            const novasAreas = grupo.getLayers().map((camada: any) => {
                const areaExistente = areasRef.current.find(
                    area => String(area.id) === String(camada.options.areaId)
                )

                return {
                    id: camada.options.areaId,
                    nome: areaExistente?.nome ?? "Área",
                    geometria: obterGeometria(camada)
                }
            })

            areasRef.current = novasAreas
            onChangeRef.current(novasAreas)
        }

        // Quando uma área for excluída
        const aoExcluirArea = () => {
            const novasAreas = grupo.getLayers().map((camada: any) => {
                const areaExistente = areasRef.current.find(
                    area => String(area.id) === String(camada.options.areaId)
                )

                return {
                    id: camada.options.areaId,
                    nome: areaExistente?.nome ?? "Área",
                    geometria: obterGeometria(camada)
                }
            })

            areasRef.current = novasAreas
            onChangeRef.current(novasAreas)
        }

        mapa.on("pm:create", aoCriarArea)
        mapa.on("pm:edit", aoEditarArea)
        mapa.on("pm:remove", aoExcluirArea)

        return () => {
            mapa.off("pm:create", aoCriarArea)
            mapa.off("pm:edit", aoEditarArea)
            mapa.off("pm:remove", aoExcluirArea)

            mapa.pm.removeControls()
            mapa.removeLayer(grupo)

            grupoRef.current = null
        }
    }, [mapa, cor])

    // Carrega as áreas já cadastradas
    useEffect(() => {
        const grupo = grupoRef.current

        if (!grupo) return

        grupo.clearLayers()

        areas.forEach((area) => {
            const camada = L.geoJSON(area.geometria, {
                style: {
                    color: cor,
                    fillColor: cor,
                    fillOpacity: 0.35,
                    weight: 2
                }
            })

            camada.eachLayer((layer: any) => {
                layer.options.areaId = area.id
                grupo.addLayer(layer)
            })
        })

    }, [mapa, cor, areas])

    return null
}