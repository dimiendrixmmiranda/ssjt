
import { AgenteComunitario } from "@/generated/prisma/client"
import { useCallback, useEffect, useState } from "react"

export function useAgentesComunitarios() {
    const [agentes, setAgentes] = useState<AgenteComunitario[]>([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState<string | null>(null)

    const buscarAgentes = useCallback(async () => {
        try {
            setCarregando(true)
            setErro(null)

            const resposta = await fetch("/api/criar-agente-comunitario")
            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro || "Não foi possível buscar os agentes comunitários."
                )
            }

            setAgentes(resultado)

        } catch (erro) {
            console.error("Erro ao buscar agentes comunitários:", erro)

            setErro(
                erro instanceof Error
                    ? erro.message
                    : "Ocorreu um erro inesperado."
            )

        } finally {
            setCarregando(false)
        }
    }, [])

    useEffect(() => {
        buscarAgentes()
    }, [buscarAgentes])

    return {
        agentes,
        carregando,
        erro,
        buscarAgentes,
        setAgentes
    }
}
