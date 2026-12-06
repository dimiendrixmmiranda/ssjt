"use client"

import { Prisma } from "@/generated/prisma/client"
import { useEffect, useState } from "react"

export type PrestadorComRelacoes = Prisma.PrestadorGetPayload<{
    include: {
        local: true
        especialidades: {
            include: {
                especialidade: true
            }
        }
        procedimentos: {
            include: {
                procedimento: true
            }
        }
    }
}>

export function usePrestadores() {
    const [prestadores, setPrestadores] = useState<PrestadorComRelacoes[]>([])
    const [carregandoPrestadores, setCarregandoPrestadores] = useState(true)
    const [erro, setErro] = useState("")

    async function buscarPrestadores() {
        try {
            setCarregandoPrestadores(true)
            setErro("")

            const resposta = await fetch("/api/criar-prestador")

            if (!resposta.ok) {
                throw new Error("Não foi possível buscar os prestadores.")
            }

            const dados: PrestadorComRelacoes[] = await resposta.json()

            setPrestadores(dados)

        } catch (erro) {
            setErro(
                erro instanceof Error
                    ? erro.message
                    : "Erro ao buscar prestadores."
            )
        } finally {
            setCarregandoPrestadores(false)
        }
    }

    useEffect(() => {
        buscarPrestadores()
    }, [])

    return {
        prestadores,
        carregandoPrestadores,
        erro,
        buscarPrestadores,
    }
}