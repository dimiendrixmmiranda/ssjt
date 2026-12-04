"use client"

import { useEffect, useState } from "react"
import type { LiberacaoDeRaioX, Prisma } from "@/generated/prisma/client"

export function useLiberacaoRaioX() {
    const [liberacaoRaioX, setLiberacaoRaioX] = useState<LiberacaoDeRaioX[]>([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState("")

    async function buscarliberacaoRaioX() {
        try {
            setCarregando(true)
            setErro("")

            const resposta = await fetch("/api/liberacao-raio-x")

            if (!resposta.ok) {
                throw new Error("Não foi possível buscar os liberacaoRaioX.")
            }

            const dados: LiberacaoDeRaioX[] = await resposta.json()

            setLiberacaoRaioX(dados)
        } catch (erro) {
            setErro(
                erro instanceof Error
                    ? erro.message
                    : "Erro ao buscar liberacaoRaioX."
            )
        } finally {
            setCarregando(false)
        }
    }

    useEffect(() => {
        buscarliberacaoRaioX()
    }, [])

    return {
        liberacaoRaioX,
        carregando,
        erro,
        buscarliberacaoRaioX,
    }
}