
"use client"

import { useEffect, useState } from "react"
import type { Prisma } from "@/generated/prisma/client"

export type ProtocoloDeExameComRelacoes = Prisma.ProtocoloDeExameGetPayload<{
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

export function useProtocoloDeExame() {
    const [protocolos, setProtocolos] = useState<ProtocoloDeExameComRelacoes[]>([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState("")

    async function buscarProtocolos() {
        try {
            setCarregando(true)
            setErro("")

            const resposta = await fetch("/api/protocolo-de-exames")

            if (!resposta.ok) {
                throw new Error("Não foi possível buscar os protocolos de exames.")
            }

            const dados: ProtocoloDeExameComRelacoes[] = await resposta.json()

            setProtocolos(dados)
        } catch (erro) {
            setErro(
                erro instanceof Error
                    ? erro.message
                    : "Erro ao buscar os protocolos de exames."
            )
        } finally {
            setCarregando(false)
        }
    }

    useEffect(() => {
        buscarProtocolos()
    }, [])

    return {
        protocolos,
        carregando,
        erro,
        buscarProtocolos,
    }
}
