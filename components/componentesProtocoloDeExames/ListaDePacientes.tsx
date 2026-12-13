'use client'

import { useMemo, useState } from "react"
import { HiMiniTrash } from "react-icons/hi2"
import {
    MdOutlineFilterList,
    MdOutlineFilterListOff
} from "react-icons/md"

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

type Paciente = ProtocoloComRelacionamentos["listaDePacientes"][number]

interface ListaPacientesProps {
    pacientes: Paciente[]
    nomePrestador: string
    agentes: {
        id: number
        nome: string
    }[]
    onSolicitarExclusao: (paciente: {
        id: number
        nome: string
    }) => void
}

export default function ListaPacientes({
    pacientes,
    nomePrestador,
    agentes,
    onSolicitarExclusao,
}: ListaPacientesProps) {

    const [filtroNomePaciente, setFiltroNomePaciente] = useState("")
    const [filtroDataNascimento, setFiltroDataNascimento] = useState("")

    const [nomePacienteAplicado, setNomePacienteAplicado] = useState("")
    const [dataNascimentoAplicada, setDataNascimentoAplicada] = useState("")

    // Aplica os filtros somente quando o usuário clicar em Filtrar
    const handleFiltrarPacientes = () => {
        setNomePacienteAplicado(filtroNomePaciente.trim())
        setDataNascimentoAplicada(filtroDataNascimento.trim())
    }

    // Limpa os filtros digitados e aplicados
    const handleLimparFiltrosPacientes = () => {
        setFiltroNomePaciente("")
        setFiltroDataNascimento("")

        setNomePacienteAplicado("")
        setDataNascimentoAplicada("")
    }

    // Filtra os pacientes
    const pacientesFiltrados = useMemo(() => {
        const nomeBusca = nomePacienteAplicado
            .trim()
            .toLocaleLowerCase("pt-BR")

        const dataBusca = dataNascimentoAplicada.replace(/\D/g, "")

        return pacientes.filter((paciente) => {

            const correspondeNome = paciente.nomeDoPaciente
                .toLocaleLowerCase("pt-BR")
                .includes(nomeBusca)

            const dataNascimentoFormatada = new Date(
                paciente.dataDeNascimento
            ).toLocaleDateString("pt-BR", {
                timeZone: "UTC",
            })

            const dataNascimentoNumerica =
                dataNascimentoFormatada.replace(/\D/g, "")

            const correspondeData =
                dataBusca === "" ||
                dataNascimentoNumerica.includes(dataBusca)

            return correspondeNome && correspondeData
        })

    }, [
        pacientes,
        nomePacienteAplicado,
        dataNascimentoAplicada,
    ])

    return (
        <div className="rounded-lg border border-verde text-black p-4 h-full flex flex-col gap-4">

            <h3 className="font-bold text-2xl">
                Lista de pacientes
            </h3>

            {/* Filtros */}
            <div className="flex items-end gap-4 flex-wrap">

                {/* Filtro por nome */}
                <div className="flex flex-col gap-1 flex-1 min-w-[220px]">
                    <label htmlFor="filtroNomePaciente">
                        Buscar por nome do paciente:
                    </label>

                    <input
                        type="search"
                        id="filtroNomePaciente"
                        value={filtroNomePaciente}
                        onChange={(e) => setFiltroNomePaciente(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault()
                                handleFiltrarPacientes()
                            }
                        }}
                        placeholder="Digite o nome do paciente..."
                        className="shadow-[0px_0px_2px_1px_var(--verde-escuro)] p-2 rounded-lg text-lg transition-all duration-200 focus:outline-verde h-[35px]"
                    />
                </div>

                {/* Filtro por data de nascimento */}
                <div className="flex flex-col gap-1 flex-1 min-w-[220px]">
                    <label htmlFor="filtroDataNascimento">
                        Buscar por data de nascimento:
                    </label>

                    <input
                        type="text"
                        id="filtroDataNascimento"
                        value={filtroDataNascimento}
                        onChange={(e) => setFiltroDataNascimento(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault()
                                handleFiltrarPacientes()
                            }
                        }}
                        placeholder="DD/MM/AAAA"
                        className="shadow-[0px_0px_2px_1px_var(--verde-escuro)] p-2 rounded-lg text-lg transition-all duration-200 focus:outline-verde h-[35px]"
                    />
                </div>

                {/* Botões */}
                <div className="flex items-center gap-2">

                    <button
                        type="button"
                        onClick={handleLimparFiltrosPacientes}
                        className="flex items-center gap-2 border border-red-600 text-red-600 p-2 rounded-lg hover:bg-red-600 hover:text-white transition-all"
                    >
                        <MdOutlineFilterListOff />
                        <span>Limpar</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleFiltrarPacientes}
                        className="flex items-center gap-2 border border-verde p-2 rounded-lg hover:bg-verde hover:text-white transition-all"
                    >
                        <MdOutlineFilterList />
                        <span>Filtrar</span>
                    </button>

                </div>
            </div>

            {/* Tabela */}
            <div className="flex flex-col w-full overflow-x-auto">
                <div className="min-w-max">

                    {/* Cabeçalho */}
                    <ul className="grid grid-cols-[300px_140px_200px_300px_300px_300px_80px] gap-4 w-full font-bold border-b p-2">
                        <li>Nome</li>
                        <li>DN</li>
                        <li>Prestador</li>
                        <li>Tipo do Exame</li>
                        <li>Endereço</li>
                        <li>Agente</li>
                        <li className="mx-auto text-center">Ações</li>
                    </ul>

                    {/* Registros */}
                    <div className="max-h-[400px] overflow-y-auto">

                        {pacientesFiltrados.length > 0 ? (

                            pacientesFiltrados.map((paciente) => {

                                const agente = agentes.find(
                                    (agente) =>
                                        agente.id === paciente.agenteComunitarioId
                                )

                                return (
                                    <div
                                        key={paciente.id}
                                        className="grid grid-cols-[300px_140px_200px_300px_300px_300px_80px] gap-4 w-full border-b p-2"
                                    >

                                        <div className="capitalize">
                                            {paciente.nomeDoPaciente}
                                        </div>

                                        <div>
                                            {new Date(
                                                paciente.dataDeNascimento
                                            ).toLocaleDateString("pt-BR", {
                                                timeZone: "UTC",
                                            })}
                                        </div>

                                        <div>
                                            {nomePrestador}
                                        </div>

                                        <div>
                                            {paciente.tiposDeExames.map(
                                                (tipo, i) => (
                                                    <div key={i}>
                                                        {tipo}
                                                    </div>
                                                )
                                            )}
                                        </div>

                                        <div className="capitalize">
                                            {paciente.endereco
                                                ? paciente.endereco
                                                : "Não informado"}
                                        </div>

                                        <div>
                                            {agente?.nome}
                                        </div>

                                        <div className="flex items-center justify-center">
                                            <button
                                                type="button"
                                                className="p-2 rounded-lg text-lg font-bold border border-red-500 text-red-500"
                                                title="Excluir paciente"
                                                onClick={() =>
                                                    onSolicitarExclusao({
                                                        id: paciente.id,
                                                        nome: paciente.nomeDoPaciente,
                                                    })
                                                }
                                            >
                                                <HiMiniTrash />
                                            </button>
                                        </div>

                                    </div>
                                )
                            })

                        ) : (

                            <p className="p-4">
                                {pacientes.length === 0
                                    ? "Nenhum paciente adicionado a este protocolo."
                                    : "Nenhum paciente encontrado com os filtros informados."}
                            </p>

                        )}

                    </div>
                </div>
            </div>
        </div>
    )
}