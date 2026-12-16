
'use client'

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    ReactNode
} from "react"

import { useRouter } from "next/navigation"
import { Usuario } from "@/generated/prisma/client"

interface UsuarioLogadoContextData {
    usuarioLogado: Usuario | null
    carregandoUsuario: boolean
    buscarUsuarioLogado: () => Promise<void>
}

const UsuarioLogadoContext = createContext<UsuarioLogadoContextData | undefined>(undefined)

interface UsuarioLogadoProviderProps {
    children: ReactNode
}

export function UsuarioLogadoProvider({ children }: UsuarioLogadoProviderProps) {
    const router = useRouter()

    const [usuarioLogado, setUsuarioLogado] = useState<Usuario | null>(null)
    const [carregandoUsuario, setCarregandoUsuario] = useState(true)

    const buscarUsuarioLogado = useCallback(async () => {
        try {
            setCarregandoUsuario(true)

            const resposta = await fetch('/api/usuario-logado', {
                cache: 'no-store'
            })

            if (resposta.status === 401) {
                setUsuarioLogado(null)
                router.replace('/')
                return
            }

            if (!resposta.ok) {
                throw new Error('Erro ao buscar usuário logado.')
            }

            const dados = await resposta.json()

            if (!dados.usuario) {
                setUsuarioLogado(null)
                router.replace('/')
                return
            }

            setUsuarioLogado(dados.usuario)

        } catch (erro) {
            console.error('Erro ao buscar usuário logado:', erro)
        } finally {
            setCarregandoUsuario(false)
        }
    }, [router])

    useEffect(() => {
        buscarUsuarioLogado()
    }, [buscarUsuarioLogado])

    return (
        <UsuarioLogadoContext.Provider
            value={{
                usuarioLogado,
                carregandoUsuario,
                buscarUsuarioLogado
            }}
        >
            {children}
        </UsuarioLogadoContext.Provider>
    )
}

export function useUsuarioLogadoContext() {
    const contexto = useContext(UsuarioLogadoContext)

    if (!contexto) {
        throw new Error(
            'useUsuarioLogado deve ser utilizado dentro de UsuarioLogadoProvider.'
        )
    }

    return contexto
}
