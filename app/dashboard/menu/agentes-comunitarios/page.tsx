
'use client'

import { FaList, FaRegBuilding } from "react-icons/fa"
import Template from "../Template"
import { FormEvent, useState } from "react"
import { HiOutlinePencilAlt, HiSaveAs } from "react-icons/hi"
import InputTexto from "@/components/inputs/InputTexto"
import { AiOutlineClear } from "react-icons/ai"
import { useAgentesComunitarios } from "@/hooks/useAgentesComunitarios"
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado"

export default function Page() {
    const [nome, setNome] = useState("")

    const {
        agentes,
        buscarAgentes,
        carregando: carregandoLista
    } = useAgentesComunitarios()

    const [carregando, setCarregando] = useState(false)

    const [dialogConfirmacao, setDialogConfirmacao] = useState(false)
    const [dialogResultado, setDialogResultado] = useState(false)

    const [tituloResultado, setTituloResultado] = useState("")
    const [mensagemResultado, setMensagemResultado] = useState("")

    // Limpar formulário
    function limparFormulario() {
        setNome("")
    }

    // Validar formulário e abrir confirmação
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!nome.trim()) {
            setTituloResultado("Campo obrigatório")
            setMensagemResultado("Informe o nome do agente comunitário.")
            setDialogResultado(true)
            return
        }

        setDialogConfirmacao(true)
    }

    // Cadastrar agente comunitário
    async function cadastrarAgente() {
        try {
            setCarregando(true)
            setDialogConfirmacao(false)

            const resposta = await fetch("/api/criar-agente-comunitario", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome: nome.trim()
                })
            })

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro || "Não foi possível cadastrar o agente."
                )
            }

            await buscarAgentes()

            limparFormulario()

            setTituloResultado("Cadastro realizado!")
            setMensagemResultado(
                resultado.mensagem || "Agente comunitário cadastrado com sucesso!"
            )

        } catch (erro) {
            console.error("Erro ao cadastrar agente:", erro)

            setTituloResultado("Erro ao cadastrar agente")
            setMensagemResultado(
                erro instanceof Error
                    ? erro.message
                    : "Ocorreu um erro inesperado."
            )

        } finally {
            setCarregando(false)
            setDialogResultado(true)
        }
    }

    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4 max-h-[100vh] overflow-y-scroll">

                {/* Cabeçalho */}
                <div className="flex items-center gap-2">
                    <div className="font-bold text-5xl">
                        <FaRegBuilding />
                    </div>

                    <div>
                        <h3 className="font-bold text-2xl">
                            Agentes Comunitários de Saúde
                        </h3>
                        <p>
                            Gerenciamento dos funcionários Agentes Comunitários de Saúde.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-6">

                    {/* Formulário de cadastro */}
                    <form
                        onSubmit={handleSubmit}
                        className="p-4 border-2 border-verde-escuro rounded-lg flex flex-col gap-4"
                    >
                        <div className="flex flex-col">
                            <InputTexto
                                icone={<HiOutlinePencilAlt />}
                                id="nome"
                                label="Nome do Agente"
                                nome="nome"
                                placeholder="Digite o nome do agente..."
                                setValor={setNome}
                                valor={nome}
                                estiloPersonalizado="col-span-2"
                            />
                        </div>

                        <div className="flex items-center gap-3 ml-auto">
                            <button
                                type="button"
                                onClick={limparFormulario}
                                disabled={carregando}
                                className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600 disabled:opacity-50"
                            >
                                <AiOutlineClear className="text-2xl" />
                                <p>Limpar</p>
                            </button>

                            <button
                                type="submit"
                                disabled={carregando}
                                className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde disabled:opacity-50"
                            >
                                <HiSaveAs className="text-2xl" />
                                <p>Salvar</p>
                            </button>
                        </div>
                    </form>

                    {/* Lista de agentes cadastrados */}
                    <div className="p-4 border-2 border-verde-escuro rounded-lg flex flex-col gap-4 min-w-0">

                        <div className="flex items-center gap-2 font-bold text-xl">
                            <FaList />
                            <h2>Agentes Cadastrados</h2>
                        </div>

                        <div className="w-full min-w-0 max-w-full overflow-x-auto">
                            <table className="w-full table-fixed border-collapse text-left">
                                <thead>
                                    <tr className="border-b-2 border-verde-escuro">
                                        <th className="p-2">
                                            Nome do Agente
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {carregandoLista ? (
                                        <tr>
                                            <td className="p-4 text-center">
                                                Carregando agentes...
                                            </td>
                                        </tr>
                                    ) : agentes.length === 0 ? (
                                        <tr>
                                            <td className="p-4 text-center">
                                                Nenhum agente comunitário cadastrado.
                                            </td>
                                        </tr>
                                    ) : (
                                        agentes.map((agente) => (
                                            <tr
                                                key={agente.id}
                                                className="border-b border-gray-300 hover:bg-gray-100 transition-colors"
                                            >
                                                <td className="p-2">
                                                    {agente.nome}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dialog de confirmação de cadastro */}
            <DialogPersonalizado
                visivel={dialogConfirmacao}
                titulo="Confirmar cadastro"
                mensagem={`Deseja realmente cadastrar o agente comunitário "${nome}"?`}
                textoConfirmar="Confirmar"
                textoCancelar="Cancelar"
                mostrarCancelar={true}
                aoConfirmar={cadastrarAgente}
                aoCancelar={() => setDialogConfirmacao(false)}
            />

            {/* Dialog de resultado */}
            <DialogPersonalizado
                visivel={dialogResultado}
                titulo={tituloResultado}
                mensagem={mensagemResultado}
                textoConfirmar="Entendi"
                mostrarCancelar={false}
                aoConfirmar={() => setDialogResultado(false)}
                aoCancelar={() => setDialogResultado(false)}
            />

        </Template>
    )
}
