
"use client"

import { useCallback, useEffect, useState } from "react"
import type { Prisma } from "@/generated/prisma/client"

export type ProtocoloDeExameComRelacoes =
    Prisma.ProtocoloDeExameGetPayload<{
        include: {
            prestador: {
                select: {
                    id: true
                    nome: true
                }
            }
            unidadeDeAtendimento: {
                select: {
                    id: true
                    nome: true
                }
            }
            listaDePacientes: true
        }
    }>

type OpcoesBusca = {
    mostrarCarregamento?: boolean
}

export function useProtocoloDeExame() {
    const [protocolos, setProtocolos] = useState<
        ProtocoloDeExameComRelacoes[]
    >([])

    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState("")

    const buscarProtocolos = useCallback(
        async ({
            mostrarCarregamento = true
        }: OpcoesBusca = {}) => {
            try {
                if (mostrarCarregamento) {
                    setCarregando(true)
                }

                setErro("")

                const resposta = await fetch(
                    "/api/protocolo-de-exames"
                )

                if (!resposta.ok) {
                    throw new Error(
                        "Não foi possível buscar os protocolos de exames."
                    )
                }

                const dados: ProtocoloDeExameComRelacoes[] =
                    await resposta.json()

                setProtocolos(dados)

            } catch (erro) {
                setErro(
                    erro instanceof Error
                        ? erro.message
                        : "Erro ao buscar os protocolos de exames."
                )
            } finally {
                if (mostrarCarregamento) {
                    setCarregando(false)
                }
            }
        },
        []
    )

    // Atualiza somente um protocolo existente na lista
    const atualizarProtocoloNaLista = useCallback(
        (protocoloAtualizado: ProtocoloDeExameComRelacoes) => {
            setProtocolos((anteriores) =>
                anteriores.map((protocolo) =>
                    protocolo.id === protocoloAtualizado.id
                        ? protocoloAtualizado
                        : protocolo
                )
            )
        },
        []
    )

    // Remove um protocolo da lista local
    const removerProtocoloDaLista = useCallback(
        (protocoloId: number) => {
            setProtocolos((anteriores) =>
                anteriores.filter(
                    (protocolo) => protocolo.id !== protocoloId
                )
            )
        },
        []
    )

    useEffect(() => {
        buscarProtocolos()
    }, [buscarProtocolos])

    return {
        protocolos,
        carregando,
        erro,
        buscarProtocolos,
        atualizarProtocoloNaLista,
        removerProtocoloDaLista,
    }
}
