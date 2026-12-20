
'use client'

import { useMemo, useState } from "react"
import { Paginator, PaginatorPageChangeEvent } from "primereact/paginator"

import { Prisma } from "@/generated/prisma/client"

import {
    MdSearch,
    MdOutlineFilterList,
    MdOutlineFilterListOff,
} from "react-icons/md"

import { HiOutlineCalendarDateRange } from "react-icons/hi2"
import { TbEyeCog } from "react-icons/tb"
import { SiModelcontextprotocol } from "react-icons/si"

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

type PacienteProtocolado =
    ProtocoloComRelacionamentos["listaDePacientes"][number] & {
        protocoloId: number
        nomePrestador: string
        nomeUnidade: string
        dataDaRealizacaoDoExame: Date
    }

interface ListaGeralDePacientesProps {
    protocolos: ProtocoloComRelacionamentos[]
    onAbrirProtocolo: (protocoloId: number) => void
}

export default function ListaGeralDePacientes({
    protocolos,
    onAbrirProtocolo,
}: ListaGeralDePacientesProps) {

    // Valores digitados
    const [filtroNome, setFiltroNome] = useState("")
    const [filtroDataNascimento, setFiltroDataNascimento] = useState("")

    // Valores aplicados
    const [nomeAplicado, setNomeAplicado] = useState("")
    const [dataNascimentoAplicada, setDataNascimentoAplicada] = useState("")

    const [pesquisaRealizada, setPesquisaRealizada] = useState(false)

    // Paginação
    const [first, setFirst] = useState(0)
    const [rows, setRows] = useState(6)

    // Reúne todos os pacientes de todos os protocolos
    const pacientesProtocolados = useMemo<PacienteProtocolado[]>(() => {
        return protocolos.flatMap((protocolo) =>
            protocolo.listaDePacientes.map((paciente) => ({
                ...paciente,
                protocoloId: protocolo.id,
                nomePrestador: protocolo.prestador.nome,
                nomeUnidade: protocolo.unidadeDeAtendimento.nome,
                dataDaRealizacaoDoExame: protocolo.dataDaRealizacaoDoExame,
            }))
        )
    }, [protocolos])

    // Aplica os filtros
    const pacientesFiltrados = useMemo(() => {

        if (!pesquisaRealizada) return []

        return pacientesProtocolados.filter((paciente) => {

            const correspondeNome = paciente.nomeDoPaciente
                .toLowerCase()
                .includes(nomeAplicado.toLowerCase().trim())

            const dataNascimento = new Date(
                paciente.dataDeNascimento
            ).toLocaleDateString("en-CA", {
                timeZone: "UTC",
            })

            const correspondeData =
                !dataNascimentoAplicada ||
                dataNascimento === dataNascimentoAplicada

            return correspondeNome && correspondeData
        })

    }, [
        pacientesProtocolados,
        nomeAplicado,
        dataNascimentoAplicada,
        pesquisaRealizada,
    ])

    // Resultados paginados
    const pacientesPaginados = useMemo(() => {
        return pacientesFiltrados.slice(first, first + rows)
    }, [pacientesFiltrados, first, rows])

    const handleFiltrar = () => {
        if (!filtroNome.trim() && !filtroDataNascimento) {
            alert("Informe o nome do paciente ou a data de nascimento.")
            return
        }

        setNomeAplicado(filtroNome)
        setDataNascimentoAplicada(filtroDataNascimento)
        setPesquisaRealizada(true)
        setFirst(0)
    }

    const handleLimparFiltros = () => {
        setFiltroNome("")
        setFiltroDataNascimento("")

        setNomeAplicado("")
        setDataNascimentoAplicada("")

        setPesquisaRealizada(false)
        setFirst(0)
    }

    const onPageChange = (event: PaginatorPageChangeEvent) => {
        setFirst(event.first)
        setRows(event.rows)
    }

    console.log(pesquisaRealizada)

    return (
        <div className="flex flex-col gap-4 pb-6">
            {/* Área de pesquisa */}
            <div className="flex flex-col gap-3">
                <div className="flex items-center my-auto gap-2 text-verde-escuro">
                    <SiModelcontextprotocol className="text-5xl" />
                    <div className="flex flex-col">
                        <h3 className="text-3xl font-bold">
                            Buscar Laudo por Nome do Paciente:
                        </h3>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 items-end">

                    {/* Nome */}
                    <div className="flex flex-col gap-1">
                        <label htmlFor="buscaPaciente" className="font-semibold">
                            Nome do paciente:
                        </label>

                        <div className="flex items-center gap-2 border rounded-lg px-3 h-11">
                            <MdSearch className="text-xl text-gray-500" />

                            <input
                                id="buscaPaciente"
                                type="text"
                                value={filtroNome}
                                onChange={(e) => setFiltroNome(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") handleFiltrar()
                                }}
                                placeholder="Digite o nome do paciente..."
                                className="w-full outline-none bg-transparent"
                            />
                        </div>
                    </div>

                    {/* Data de nascimento */}
                    <div className="flex flex-col gap-1">
                        <label htmlFor="buscaDataNascimento" className="font-semibold">
                            Data de nascimento:
                        </label>

                        <div className="flex items-center gap-2 border rounded-lg px-3 h-11">
                            <HiOutlineCalendarDateRange className="text-xl text-gray-500" />

                            <input
                                id="buscaDataNascimento"
                                type="date"
                                value={filtroDataNascimento}
                                onChange={(e) => setFiltroDataNascimento(e.target.value)}
                                className="w-full outline-none bg-transparent"
                            />
                        </div>
                    </div>

                    {/* Botões */}
                    <div className="flex items-center gap-2">

                        <button
                            type="button"
                            onClick={handleLimparFiltros}
                            className="flex items-center gap-2 border border-red-600 text-red-600 p-2 rounded-lg hover:bg-red-600 hover:text-white transition-all"
                        >
                            <MdOutlineFilterListOff />
                            Limpar
                        </button>

                        <button
                            type="button"
                            onClick={handleFiltrar}
                            className="flex items-center gap-2 border border-verde p-2 rounded-lg hover:bg-verde hover:text-white transition-all"
                        >
                            <MdOutlineFilterList />
                            Filtrar
                        </button>

                    </div>
                </div>
            </div>

            {/* Resultados */}
            {pesquisaRealizada ? (
                <div className="flex flex-col gap-3">
                    {pacientesFiltrados.length > 0 ? (
                        <div className="overflow-x-auto border rounded-lg">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-verde-escuro text-white">
                                    <tr>
                                        <th className="p-3">Paciente</th>
                                        <th className="p-3">Nascimento</th>
                                        <th className="p-3">Prestador</th>
                                        <th className="p-3">Tipo do Exame</th>
                                        <th className="p-3">Local</th>
                                        <th className="p-3">Realização</th>
                                        <th className="p-3 text-center">Ação</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pacientesPaginados.map((paciente) => (
                                        <tr
                                            key={`${paciente.protocoloId}-${paciente.id}`}
                                            className="border-b hover:bg-gray-50"
                                        >
                                            <td className="p-3 font-semibold">
                                                {paciente.nomeDoPaciente}
                                            </td>

                                            <td className="p-3">
                                                {new Date(
                                                    paciente.dataDeNascimento
                                                ).toLocaleDateString("pt-BR", {
                                                    timeZone: "UTC",
                                                })}
                                            </td>

                                            <td className="p-3">
                                                {paciente.nomePrestador}
                                            </td>

                                            <td className="p-3">
                                                {paciente.tiposDeExames.map(tipo => {
                                                    return (
                                                        <p>{tipo}</p>
                                                    )
                                                })}
                                            </td>

                                            <td className="p-3">
                                                {paciente.nomeUnidade}
                                            </td>

                                            <td className="p-3">
                                                {new Date(
                                                    paciente.dataDaRealizacaoDoExame
                                                ).toLocaleDateString("pt-BR", {
                                                    timeZone: "UTC",
                                                })}
                                            </td>

                                            <td className="p-3 text-center">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        onAbrirProtocolo(paciente.protocoloId)
                                                    }
                                                    className="inline-flex items-center justify-center gap-2 border border-verde-escuro rounded-lg px-3 py-2 hover:bg-verde-escuro hover:text-white transition-all"
                                                >
                                                    <TbEyeCog />
                                                    Consultar
                                                </button>
                                            </td>
                                        </tr>

                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="border rounded-lg p-6 text-center text-gray-500">
                            Nenhum paciente encontrado com os filtros informados.
                        </div>
                    )}
                    {/* Paginação */}
                    {pacientesFiltrados.length > 0 && (
                        <Paginator
                            first={first}
                            rows={rows}
                            totalRecords={pacientesFiltrados.length}
                            onPageChange={onPageChange}
                            rowsPerPageOptions={[6, 12, 18, 24]}
                            template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                            className="mt-2"
                        />
                    )}
                </div>
            ): (
                <div>
                    <h3 className="text-center font-semibold text-2xl">Nenhuma pesquisa realizada</h3>
                </div>
            )}
        </div>
    )
}
