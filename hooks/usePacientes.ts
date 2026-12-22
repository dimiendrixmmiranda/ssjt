
"use client"

import { Prisma } from "@/generated/prisma/client"
import { useEffect, useState } from "react"

export type PacienteComRelacoes = Prisma.PacienteGetPayload<{
    include: {
        unidadeDeSaude: {
            select: {
                id: true
                nome: true
            }
        }
        agenteComunitario: true
    }
}>

export function usePacientes() {
    const [pacientes, setPacientes] = useState<PacienteComRelacoes[]>([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState("")

    async function buscarPaciente() {
        try {
            setCarregando(true)
            setErro("")

            const resposta = await fetch("/api/criar-paciente")

            if (!resposta.ok) {
                throw new Error("Não foi possível buscar os pacientes.")
            }

            const dados: PacienteComRelacoes[] = await resposta.json()

            setPacientes(dados)

        } catch (erro) {
            setErro(
                erro instanceof Error
                    ? erro.message
                    : "Erro ao buscar pacientes."
            )
        } finally {
            setCarregando(false)
        }
    }

    useEffect(() => {
        buscarPaciente()
    }, [])

    return {
        pacientes,
        carregando,
        erro,
        buscarPaciente,
    }
}
