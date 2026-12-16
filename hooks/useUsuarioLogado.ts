
'use client'

import { useUsuarioLogadoContext } from "@/context/UsuarioLogadoContext"


export function useUsuarioLogado() {
    return useUsuarioLogadoContext()
}
