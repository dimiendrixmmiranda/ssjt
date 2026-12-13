
'use client'

import { useState } from "react"
import { FaPlus } from "react-icons/fa"
import { HiMiniTrash, HiOutlineCalendarDateRange } from "react-icons/hi2"
import { AiOutlineSelect } from "react-icons/ai"
import { MdDriveFileRenameOutline } from "react-icons/md"

import InputSelect from "@/components/inputs/InputSelect"
import InputData from "@/components/inputs/InputData"
import InputTexto from "@/components/inputs/InputTexto"

import { Prisma } from "@/generated/prisma/client"

type ProtocoloComRelacionamentos = Prisma.ProtocoloDeExameGetPayload<{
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

interface FormularioPacienteProps {
    protocoloId: number
    procedimentos: { id: number; nome: string }[]
    opcoesTipoDeExame: { valor: string; label: string }[]
    opcoesAgentesComunitarios: { valor: string; label: string }[]
    onPacienteAdicionado: (protocolo: ProtocoloComRelacionamentos) => void
    onResultado: (titulo: string, mensagem: string) => void
}

export default function FormularioPaciente({
    protocoloId,
    procedimentos,
    opcoesTipoDeExame,
    opcoesAgentesComunitarios,
    onPacienteAdicionado,
    onResultado,
}: FormularioPacienteProps) {
    const [nomeDoPaciente, setNomeDoPaciente] = useState("")
    const [dataDeNascimento, setDataDeNascimento] = useState("")
    const [tipoDoExame, setTipoDoExame] = useState("")
    const [listaDeTiposDoExame, setListaDeTiposDoExame] = useState<string[]>([])
    const [endereco, setEndereco] = useState("")
    const [agenteComunitarioSelecionado, setAgenteComunitarioSelecionado] = useState("")
    const [carregando, setCarregando] = useState(false)

    const limparFormulario = () => {
        setNomeDoPaciente("")
        setDataDeNascimento("")
        setTipoDoExame("")
        setListaDeTiposDoExame([])
        setEndereco("")
        setAgenteComunitarioSelecionado("")
    }

    const adicionarExame = () => {
        if (!tipoDoExame) return

        if (listaDeTiposDoExame.includes(tipoDoExame)) {
            onResultado("Exame já adicionado", "Esse exame já está na lista.")
            return
        }

        setListaDeTiposDoExame((atual) => [...atual, tipoDoExame])
        setTipoDoExame("")
    }

    const removerExameSelecionado = (id: string) => {
        setListaDeTiposDoExame((atual) =>
            atual.filter((exame) => exame !== id)
        )
    }

    const adicionarPacienteAoProtocolo = async () => {
        if (
            !nomeDoPaciente.trim() ||
            !dataDeNascimento ||
            listaDeTiposDoExame.length === 0
        ) {
            onResultado(
                "Campos obrigatórios",
                "Informe o nome, a data de nascimento e pelo menos um tipo de exame."
            )
            return
        }

        const tiposDeExames = listaDeTiposDoExame
            .map((id) =>
                procedimentos.find(
                    (procedimento) => String(procedimento.id) === String(id)
                )?.nome
            )
            .filter((nome): nome is string => Boolean(nome))

        if (tiposDeExames.length !== listaDeTiposDoExame.length) {
            onResultado(
                "Erro",
                "Não foi possível identificar todos os exames selecionados."
            )
            return
        }

        try {
            setCarregando(true)

            const resposta = await fetch(`/api/protocolo-de-exames/${protocoloId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    listaDePacientes: [
                        {
                            nomeDoPaciente: nomeDoPaciente.trim(),
                            dataDeNascimento,
                            tiposDeExames,
                            endereco,
                            agenteComunitarioId: agenteComunitarioSelecionado
                                ? Number(agenteComunitarioSelecionado)
                                : null,
                            recebido: false,
                        },
                    ],
                }),
            })

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro || "Não foi possível adicionar o paciente."
                )
            }

            limparFormulario()
            onPacienteAdicionado(resultado.protocolo)

            onResultado(
                "Cadastro realizado!",
                "Paciente adicionado ao protocolo com sucesso."
            )
        } catch (erro) {
            console.error("Erro ao adicionar paciente:", erro)

            onResultado(
                "Erro ao adicionar paciente",
                erro instanceof Error
                    ? erro.message
                    : "Ocorreu um erro inesperado."
            )
        } finally {
            setCarregando(false)
        }
    }

    return (
        <div className="flex flex-col gap-4">
            <div>
                <InputTexto
                    icone={<MdDriveFileRenameOutline />}
                    id="nomeDoPaciente"
                    label="Nome do Paciente"
                    nome="nomeDoPaciente"
                    placeholder="Nome do Paciente"
                    setValor={setNomeDoPaciente}
                    valor={nomeDoPaciente}
                />
            </div>

            <div>
                <InputData
                    icone={<HiOutlineCalendarDateRange />}
                    id="dataDeNascimento"
                    label="Data de Nascimento do Paciente"
                    nome="dataDeNascimento"
                    placeholder="Data de nascimento do Paciente"
                    setValor={setDataDeNascimento}
                    valor={dataDeNascimento}
                />
            </div>

            <div className="flex items-center gap-4">
                <InputSelect
                    icone={<AiOutlineSelect />}
                    id="tipoDeExame"
                    label="Tipo do Exame Realizado"
                    nome="tipoDoExame"
                    setValor={setTipoDoExame}
                    valor={tipoDoExame}
                    opcoes={opcoesTipoDeExame}
                />

                <div className="mt-auto">
                    <button
                        type="button"
                        onClick={adicionarExame}
                        className="flex items-center gap-2 rounded-lg px-4 h-[45px] bg-verde-escuro text-white font-bold"
                    >
                        <FaPlus />
                        <p>Adicionar</p>
                    </button>
                </div>
            </div>

            <div>
                <ul className="grid grid-cols-2 gap-2">
                    {listaDeTiposDoExame.map((exame) => {
                        const procedimento = procedimentos.find(
                            (proc) => String(proc.id) === String(exame)
                        )

                        return (
                            <li key={exame}>
                                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2 w-full">
                                    <span className="text-sm font-semibold text-verde-escuro">
                                        {procedimento?.nome}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => removerExameSelecionado(exame)}
                                        className="text-red-500 hover:text-red-700 transition ml-auto"
                                        title="Remover exame"
                                    >
                                        <HiMiniTrash />
                                    </button>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </div>

            <div>
                <InputTexto
                    icone={<MdDriveFileRenameOutline />}
                    id="endereco"
                    label="Endereço"
                    nome="endereco"
                    placeholder="Endereço do paciente:"
                    setValor={setEndereco}
                    valor={endereco}
                />
            </div>

            <div>
                <InputSelect
                    icone={<AiOutlineSelect />}
                    id="agenteComunitario"
                    label="Agente Comunitário de Saúde"
                    nome="agenteComunitario"
                    setValor={setAgenteComunitarioSelecionado}
                    valor={agenteComunitarioSelecionado}
                    opcoes={opcoesAgentesComunitarios}
                />
            </div>

            <div className="flex justify-end items-center gap-3">
                <button
                    type="button"
                    onClick={limparFormulario}
                    disabled={carregando}
                    className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600 disabled:opacity-50"
                >
                    Limpar
                </button>

                <button
                    type="button"
                    onClick={adicionarPacienteAoProtocolo}
                    disabled={carregando}
                    className="flex items-center gap-2 rounded-lg px-4 h-[45px] bg-verde-escuro text-white font-bold disabled:opacity-50"
                >
                    <FaPlus />
                    <p>{carregando ? "Adicionando..." : "Adicionar paciente"}</p>
                </button>
            </div>
        </div>
    )
}
