
'use client'

import { useRef, useState } from "react"

interface FotoDePerfilProps {
    imagemInicial: string | null
}

export default function FotoDePerfil({
    imagemInicial
}: FotoDePerfilProps) {
    const inputRef = useRef<HTMLInputElement>(null)

    const [imagem, setImagem] = useState<string | null>(
        imagemInicial
    )

    const [carregando, setCarregando] = useState(false)
    const [mensagem, setMensagem] = useState("")

    async function alterarFoto(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const arquivo = event.target.files?.[0]

        if (!arquivo) return

        if (arquivo.size > 3 * 1024 * 1024) {
            setMensagem("A imagem deve ter no máximo 3 MB.")
            event.target.value = ""
            return
        }

        const formData = new FormData()
        formData.append("foto", arquivo)

        try {
            setCarregando(true)
            setMensagem("")

            const resposta = await fetch(
                "/api/criar-usuario/foto-perfil",
                {
                    method: "POST",
                    body: formData
                }
            )

            const dados = await resposta.json()

            if (!resposta.ok) {
                throw new Error(dados.mensagem)
            }

            setImagem(dados.imagem)
            setMensagem(dados.mensagem)

        } catch (erro) {
            setMensagem(
                erro instanceof Error
                    ? erro.message
                    : "Erro ao atualizar a foto."
            )
        } finally {
            setCarregando(false)

            if (inputRef.current) {
                inputRef.current.value = ""
            }
        }
    }

    async function removerFoto() {
        try {
            setCarregando(true)
            setMensagem("")

            const resposta = await fetch(
                "/api/usuario/foto-perfil",
                {
                    method: "DELETE"
                }
            )

            const dados = await resposta.json()

            if (!resposta.ok) {
                throw new Error(dados.mensagem)
            }

            setImagem(null)
            setMensagem(dados.mensagem)

        } catch (erro) {
            setMensagem(
                erro instanceof Error
                    ? erro.message
                    : "Erro ao remover a foto."
            )
        } finally {
            setCarregando(false)
        }
    }

    return (
        <div className="flex flex-col items-center gap-3">

            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-verde bg-gray-100 flex items-center justify-center">

                {imagem ? (
                    <img
                        src={imagem}
                        alt="Foto de perfil"
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <span className="text-gray-400 text-sm">
                        Sem foto
                    </span>
                )}

            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={alterarFoto}
                className="hidden"
            />

            <div className="flex flex-wrap justify-center gap-2">

                <button
                    type="button"
                    disabled={carregando}
                    onClick={() => inputRef.current?.click()}
                    className="px-4 py-2 rounded-lg bg-verde-escuro text-white font-semibold disabled:opacity-50"
                >
                    {carregando
                        ? "Aguarde..."
                        : imagem
                            ? "Alterar foto"
                            : "Adicionar foto"}
                </button>

                {imagem && (
                    <button
                        type="button"
                        disabled={carregando}
                        onClick={removerFoto}
                        className="px-4 py-2 rounded-lg border border-red-500 text-red-600 font-semibold disabled:opacity-50"
                    >
                        Remover foto
                    </button>
                )}

            </div>
            <p className="text-xs text-gray-500">
                JPG, PNG ou WebP. Máximo de 3 MB.
            </p>
            {mensagem && (
                <p className="text-sm text-center">
                    {mensagem}
                </p>
            )}
        </div>
    )
}
