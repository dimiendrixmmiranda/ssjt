'use client'
import Image from "next/image";
import Template from "../Template";
import { usePacientes } from "@/hooks/usePacientes";
import { useMemo, useState } from "react";
import { IoCalendarSharp } from "react-icons/io5";
import { CiCloudSun, CiSun } from "react-icons/ci";
import { FaRegMoon, FaUserMd } from "react-icons/fa";
import { FaGear, FaUserDoctor } from "react-icons/fa6";
import { formatarDataNascimento } from "@/constants/dados";
import { usePrestadores } from "@/hooks/usePrestadores";
import { Prestador } from "@/generated/prisma/client";
import { Dialog } from "primereact/dialog";

type Periodo = "MANHA" | "TARDE" | "NOITE"

export default function Page() {
    const { prestadores } = usePrestadores()
    const { pacientes } = usePacientes()
    const [visibleDialogConfiguracoesMedico, setVisibleDialogConfiguracoesMedico] = useState(false);

    const clinicosGerais = prestadores.filter(prestador =>
        prestador.especialidades.some(
            esp => esp.especialidade.codigo === "914"
        )
    )

    const [buscaPaciente, setBuscaPaciente] = useState("")
    const [pacienteSelecionado, setPacienteSelecionado] = useState<(typeof pacientes)[number] | null>(null)
    const [periodoSelecionado, setPeriodoSelecionado] = useState<"MANHA" | "TARDE" | "NOITE">("MANHA")
    const [medicosPorPeriodo, setMedicosPorPeriodo] = useState<
        Record<Periodo, Prestador[]>
    >({
        MANHA: [],
        TARDE: [],
        NOITE: []
    })

    const [periodoDaConfiguracao, setPeriodoDaConfiguracao] = useState<Periodo>("MANHA")
    const [buscaMedicoConfiguracao, setBuscaMedicoConfiguracao] = useState("")

    const [medicoSelecionado, setMedicoSelecionado] = useState<Prestador | null>(null)

    const [pacientesDaFila, setPacientesDaFila] = useState<{
        posicao: number
        paciente: (typeof pacientes)[number]
        medico: Prestador
        periodo: "MANHA" | "TARDE" | "NOITE"
    }[]>([])
    const [periodoDaTabela, setPeriodoDaTabela] = useState<"MANHA" | "TARDE" | "NOITE">("MANHA")

    const quantidadeDeVagas = 16

    const pacientesFiltrados = useMemo(() => {
        const busca = buscaPaciente
            .trim()
            .toLocaleLowerCase("pt-BR")

        if (!busca) return []

        return pacientes
            .filter((paciente) =>
                paciente.nomeDoPaciente.toLocaleLowerCase("pt-BR").includes(busca)
            )
            .slice(0, 8)
    }, [pacientes, buscaPaciente])

    console.log(pacientes)

    const medicosDisponiveisParaAdicionar = useMemo(() => {
        const busca = buscaMedicoConfiguracao.trim().toLocaleLowerCase("pt-BR")

        return clinicosGerais.filter(medico => {
            const jaAdicionado = medicosPorPeriodo[periodoDaConfiguracao]
                .some(m => m.id === medico.id)

            const correspondeBusca = medico.nome
                .toLocaleLowerCase("pt-BR")
                .includes(busca)

            return !jaAdicionado && correspondeBusca
        }).slice(0, 8)

    }, [
        clinicosGerais,
        buscaMedicoConfiguracao,
        medicosPorPeriodo,
        periodoDaConfiguracao
    ])


    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4 h-full">
                <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center my-auto gap-2 text-verde-escuro">
                        <div className="relative w-25 h-25">
                            <Image alt="Imagem da recepção" src={'/recepcao.png'} fill className="object-contain" />
                        </div>
                        <div className="flex flex-col">
                            <h3 className="text-3xl font-bold">
                                Recepção
                            </h3>

                            <p className="-mt-1">
                                Realize o atendimento e encaminhe o paciente para o médico desejado.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1 relative">
                        <label
                            htmlFor="buscaPaciente"
                            className="font-semibold text-zinc-700"
                        >
                            Paciente
                        </label>

                        <input
                            id="buscaPaciente"
                            type="text"
                            value={
                                pacienteSelecionado
                                    ? pacienteSelecionado.nomeDoPaciente
                                    : buscaPaciente
                            }
                            onChange={(e) => {
                                setBuscaPaciente(e.target.value)
                                setPacienteSelecionado(null)
                            }}
                            placeholder="Digite o nome do paciente..."
                            autoComplete="off"
                            className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                        />

                        {!pacienteSelecionado && buscaPaciente.trim() !== "" && (
                            <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg overflow-hidden">

                                {pacientesFiltrados.length > 0 ? (
                                    pacientesFiltrados.map((paciente) => (
                                        <button
                                            type="button"
                                            key={paciente.id}
                                            onClick={() => {
                                                setPacienteSelecionado(paciente)
                                                setBuscaPaciente("")
                                            }}
                                            className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-zinc-100 transition"
                                        >
                                            <p className="font-semibold text-zinc-800">
                                                {paciente.nomeDoPaciente}
                                            </p>

                                            <div className="flex gap-4 text-xs text-zinc-500 mt-1">
                                                <span>
                                                    Nome da Mãe: {paciente.nomeDaMae}
                                                </span>
                                                <span>
                                                    CPF: {paciente.CPF}
                                                </span>
                                                <span>
                                                    Cartão SUS: {paciente.cartaoDoSus || "Não informado"}
                                                </span>
                                            </div>
                                        </button>
                                    ))
                                ) : (
                                    <div className="px-4 py-3 text-sm text-zinc-500">
                                        Nenhum paciente encontrado.
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    {
                        pacienteSelecionado && (
                            <div className="bg-verde/20 p-4 rounded-lg grid grid-cols-3">
                                <h3 className="col-span-2"><b>Nome:</b> {pacienteSelecionado.nomeDoPaciente}</h3>
                                <p><b>Data de Nascimento:</b> {formatarDataNascimento(pacienteSelecionado.dataDeNascimento)}</p>
                                <p className="col-span-2"><b>Nome da Mãe:</b> {pacienteSelecionado.nomeDaMae || 'Não Informado'}</p>
                                <p><b>CPF:</b> {pacienteSelecionado.CPF || 'Não Informado'}</p>
                                <p className="col-span-2"><b>Nome do Pai:</b> {pacienteSelecionado.nomeDoPai || 'Não Informado'}</p>
                                <p><b>Cartão do SUS:</b> {pacienteSelecionado.cartaoDoSus || 'Não Informado'}</p>
                                <p className="col-span-2"><b>Agente Cominitário:</b> {pacienteSelecionado.agenteComunitario?.nome || 'Não Informado'}</p>
                            </div>
                        )
                    }
                    <div className="bg-verde/20 grid grid-cols-[600px_1fr] rounded-lg">
                        <div className="p-4 flex flex-col gap-3">
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <IoCalendarSharp className="text-2xl" />
                                    <h4 className="font-bold text-xl">Período</h4>
                                </div>
                                <div className="flex items-center gap-2">
                                    <label htmlFor="diaDeAtendimento">Dia de Atendimento:</label>
                                    <input type="date" name="diaDeAtendimento" id="diaDeAtendimento" className="border border-verde-escuro px-2 py-1 rounded-lg"/>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="w-full">
                                    <button className={`w-full flex items-center gap-2 px-2 py-1 border border-verde rounded-lg transition-all duration-300 ${periodoSelecionado == 'MANHA' ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoSelecionado('MANHA')}>
                                        <div className="text-5xl font-bold">
                                            <CiCloudSun />
                                        </div>
                                        <div className="flex flex-col items-start my-auto">
                                            <span className="font-bold -mb-1">Manhã</span>
                                            <p>07h ás 11h</p>
                                        </div>
                                    </button>
                                </div>
                                <div className="w-full">
                                    <button className={`w-full flex items-center gap-2 px-2 py-1 border border-verde rounded-lg transition-all duration-300 ${periodoSelecionado == 'TARDE' ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoSelecionado('TARDE')}>
                                        <div className="text-5xl font-bold">
                                            <CiSun />
                                        </div>
                                        <div className="flex flex-col items-start my-auto">
                                            <span className="font-bold -mb-1">Tarde</span>
                                            <p>13h ás 17h</p>
                                        </div>
                                    </button>
                                </div>
                                <div className="w-full">
                                    <button className={`w-full flex items-center gap-2 px-2 py-1 border border-verde rounded-lg transition-all duration-300 ${periodoSelecionado == 'NOITE' ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoSelecionado('NOITE')}>
                                        <div className="text-5xl font-bold">
                                            <FaRegMoon />
                                        </div>
                                        <div className="flex flex-col items-start my-auto">
                                            <span className="font-bold -mb-1">Noite</span>
                                            <p>06h ás 10h</p>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 flex flex-col gap-3 relative">

                            <div className="flex items-center gap-2">
                                <FaUserDoctor className="text-2xl" />
                                <h4 className="font-bold text-xl">Médicos do Período</h4>
                            </div>

                            <div className="grid grid-cols-2 gap-4">

                                {medicosPorPeriodo[periodoSelecionado].length > 0 ? (

                                    medicosPorPeriodo[periodoSelecionado].map(medico => (
                                        <div key={medico.id} className="w-full">

                                            <button
                                                type="button"
                                                onClick={() => setMedicoSelecionado(medico)}
                                                className={`
                            w-full flex items-center gap-2 px-2 py-1
                            border border-verde rounded-lg
                            transition-all duration-300
                            ${medicoSelecionado?.id === medico.id
                                                        ? "bg-verde-escuro text-white"
                                                        : ""
                                                    }
                        `}
                                            >
                                                <div className="text-5xl font-bold">
                                                    <FaUserMd />
                                                </div>

                                                <div className="flex flex-col items-start my-auto">
                                                    <span className="font-bold -mb-1">
                                                        Dr. {medico.nome.split(" ")[0]}
                                                    </span>

                                                    <p>CRM {medico.crm || "Não informado"}</p>
                                                </div>

                                            </button>

                                        </div>
                                    ))

                                ) : (
                                    <p className="col-span-2 text-sm text-zinc-500 text-center my-auto py-2">
                                        Nenhum médico disponível para este período.
                                        Clique na engrenagem para configurar.
                                    </p>
                                )}

                            </div>

                            <div className="absolute right-2 top-2">
                                <button
                                    type="button"
                                    className="text-xl"
                                    onClick={() => setVisibleDialogConfiguracoesMedico(true)}
                                >
                                    <FaGear />
                                </button>
                            </div>

                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 ml-auto">
                            <span className="text-sm text-zinc-500">
                                {pacientesDaFila.length} / {quantidadeDeVagas} vagas ocupadas
                            </span>

                            <button
                                type="button"
                                disabled={
                                    !pacienteSelecionado ||
                                    !medicoSelecionado ||
                                    pacientesDaFila.length >= quantidadeDeVagas
                                }
                                onClick={() => {
                                    if (!pacienteSelecionado || !medicoSelecionado) return

                                    // Evita adicionar o mesmo paciente duas vezes no mesmo período
                                    const pacienteJaAdicionado = pacientesDaFila.some(
                                        (p) =>
                                            p.paciente.id === pacienteSelecionado.id &&
                                            p.periodo === periodoSelecionado
                                    )

                                    if (pacienteJaAdicionado) return

                                    // Procura a próxima ficha livre dentro do período selecionado
                                    const proximaPosicao = Array.from(
                                        { length: quantidadeDeVagas },
                                        (_, index) => index + 1
                                    ).find(
                                        (posicao) =>
                                            !pacientesDaFila.some(
                                                (p) =>
                                                    p.posicao === posicao &&
                                                    p.periodo === periodoSelecionado
                                            )
                                    )

                                    if (!proximaPosicao) return

                                    setPacientesDaFila((atual) => [
                                        ...atual,
                                        {
                                            posicao: proximaPosicao,
                                            paciente: pacienteSelecionado,
                                            medico: medicoSelecionado,
                                            periodo: periodoSelecionado
                                        }
                                    ])

                                    setPacienteSelecionado(null)
                                    setBuscaPaciente("")
                                }}
                                className="px-4 py-2 rounded-lg bg-verde text-white font-semibold hover:bg-verde-escuro disabled:bg-zinc-300 disabled:cursor-not-allowed transition"
                            >
                                + Adicionar paciente
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">

                        <div className="flex items-center justify-between">
                            <h4 className="font-bold text-xl">
                                Lista de Pacientes
                            </h4>

                            <span className="text-sm text-zinc-500">
                                {pacientesDaFila.filter(
                                    (p) => p.periodo === periodoDaTabela
                                ).length} / {quantidadeDeVagas} vagas ocupadas
                            </span>
                        </div>

                        <div className="border border-zinc-200 rounded-lg overflow-hidden">

                            <div className="border border-zinc-200 rounded-lg overflow-hidden">

                                {/* Abas dos períodos */}
                                <div className="flex bg-zinc-100 border-b border-zinc-200">

                                    <button
                                        type="button"
                                        onClick={() => setPeriodoDaTabela("MANHA")}
                                        className={`flex-1 py-3 font-semibold transition ${periodoDaTabela === "MANHA"
                                            ? "bg-verde-escuro text-white"
                                            : "text-zinc-600 hover:bg-zinc-200"
                                            }`}
                                    >
                                        <CiCloudSun className="inline text-xl mr-2" />
                                        Manhã
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setPeriodoDaTabela("TARDE")}
                                        className={`flex-1 py-3 font-semibold transition ${periodoDaTabela === "TARDE"
                                            ? "bg-verde-escuro text-white"
                                            : "text-zinc-600 hover:bg-zinc-200"
                                            }`}
                                    >
                                        <CiSun className="inline text-xl mr-2" />
                                        Tarde
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setPeriodoDaTabela("NOITE")}
                                        className={`flex-1 py-3 font-semibold transition ${periodoDaTabela === "NOITE"
                                            ? "bg-verde-escuro text-white"
                                            : "text-zinc-600 hover:bg-zinc-200"
                                            }`}
                                    >
                                        <FaRegMoon className="inline text-xl mr-2" />
                                        Noite
                                    </button>

                                </div>

                                {/* Médicos configurados para o período */}
                                {medicosPorPeriodo[periodoDaTabela].length > 0 ? (

                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm flex flex-col">

                                            <thead className="bg-zinc-100 text-zinc-700 flex w-full">
                                                <tr className="w-full grid grid-cols-2">
                                                    {medicosPorPeriodo[periodoDaTabela].map(medico => (
                                                        <th
                                                            key={medico.id}
                                                            className="p-3 w-full text-left border-r border-zinc-200 last:border-r-0"
                                                        >
                                                            <div className="flex items-center gap-2">
                                                                <FaUserDoctor className="text-verde-escuro text-lg" />

                                                                <div className="flex flex-col">
                                                                    <span className="font-bold">
                                                                        Dr. {medico.nome.split(" ")[0]}
                                                                    </span>
                                                                    <span className="text-xs font-normal text-zinc-500">
                                                                        CRM {medico.crm || "Não informado"}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>

                                            <tbody>
                                                <tr className="grid grid-cols-2">
                                                    {medicosPorPeriodo[periodoDaTabela].map(medico => {

                                                        const pacientesDoMedico = Array.from(
                                                            { length: quantidadeDeVagas },
                                                            (_, index) => index + 1
                                                        ).map(posicao => ({
                                                            posicao,
                                                            paciente: pacientesDaFila.find(p =>
                                                                p.posicao === posicao &&
                                                                p.periodo === periodoDaTabela &&
                                                                p.medico.id === medico.id
                                                            )
                                                        }))

                                                        return (
                                                            <td
                                                                key={medico.id}
                                                                className="p-0 align-top border-r border-zinc-200 last:border-r-0"
                                                            >
                                                                {pacientesDoMedico.map(({ posicao, paciente }) => (
                                                                    <div
                                                                        key={posicao}
                                                                        className="flex items-center justify-between gap-2 p-3 border-b border-zinc-100 hover:bg-green-50/50"
                                                                    >
                                                                        <div className="flex items-center gap-2 min-w-0">
                                                                            <span className="font-bold text-zinc-500">
                                                                                {String(posicao).padStart(2, "0")}
                                                                            </span>

                                                                            <span className="truncate">
                                                                                {paciente?.paciente.nomeDoPaciente || (
                                                                                    <span className="text-zinc-400">
                                                                                        Vaga disponível
                                                                                    </span>
                                                                                )}
                                                                            </span>
                                                                        </div>

                                                                        {paciente && (
                                                                            <button
                                                                                type="button"
                                                                                onClick={() =>
                                                                                    setPacientesDaFila(atual =>
                                                                                        atual.filter(p =>
                                                                                            !(
                                                                                                p.posicao === posicao &&
                                                                                                p.periodo === periodoDaTabela &&
                                                                                                p.medico.id === medico.id
                                                                                            )
                                                                                        )
                                                                                    )
                                                                                }
                                                                                className="text-red-600 hover:underline shrink-0"
                                                                            >
                                                                                Remover
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </td>
                                                        )
                                                    })}
                                                </tr>
                                            </tbody>

                                        </table>
                                    </div>

                                ) : (
                                    <div className="p-8 text-center">
                                        <FaUserDoctor className="text-4xl text-zinc-300 mx-auto mb-3" />

                                        <p className="font-semibold text-zinc-600">
                                            Nenhum médico configurado para este período.
                                        </p>

                                        <p className="text-sm text-zinc-400 mt-1">
                                            Utilize a engrenagem para definir os médicos disponíveis.
                                        </p>
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Dialog
                header="Definir Médicos Disponíveis"
                visible={visibleDialogConfiguracoesMedico}
                style={{ width: "50vw" }}
                breakpoints={{
                    "960px": "75vw",
                    "641px": "95vw"
                }}
                onHide={() => {
                    setVisibleDialogConfiguracoesMedico(false)
                    setBuscaMedicoConfiguracao("")
                }}
            >
                <div className="flex flex-col gap-5">

                    {/* PERÍODOS */}
                    <div className="flex bg-zinc-100 rounded-lg p-1 gap-1">

                        {([
                            { valor: "MANHA", label: "Manhã" },
                            { valor: "TARDE", label: "Tarde" },
                            { valor: "NOITE", label: "Noite" }
                        ] as const).map(periodo => (
                            <button
                                key={periodo.valor}
                                type="button"
                                onClick={() => {
                                    setPeriodoDaConfiguracao(periodo.valor)
                                    setBuscaMedicoConfiguracao("")
                                }}
                                className={`
                        flex-1 py-2 rounded-md text-sm font-semibold
                        transition-colors
                        ${periodoDaConfiguracao === periodo.valor
                                        ? "bg-white text-green-700 shadow-sm"
                                        : "text-zinc-500 hover:text-zinc-800"
                                    }
                    `}
                            >
                                {periodo.label}
                            </button>
                        ))}

                    </div>

                    {/* PESQUISAR MÉDICO */}
                    <div className="flex flex-col gap-2 relative">

                        <label
                            htmlFor="buscaMedicoConfiguracao"
                            className="font-semibold text-sm text-zinc-700"
                        >
                            Adicionar médico disponível
                        </label>

                        <input
                            id="buscaMedicoConfiguracao"
                            type="text"
                            value={buscaMedicoConfiguracao}
                            onChange={(e) => setBuscaMedicoConfiguracao(e.target.value)}
                            placeholder="Digite o nome do médico..."
                            className="
                    w-full border border-zinc-300 rounded-lg
                    px-3 py-2.5 outline-none
                    focus:border-green-600
                "
                        />

                        {/* RESULTADOS DA PESQUISA */}
                        {buscaMedicoConfiguracao.trim() !== "" && (
                            <div className="
                    absolute top-full left-0 right-0 mt-1
                    bg-white border border-zinc-200 rounded-lg
                    shadow-lg z-20 overflow-hidden
                ">

                                {medicosDisponiveisParaAdicionar.length > 0 ? (
                                    medicosDisponiveisParaAdicionar.map(medico => (
                                        <button
                                            key={medico.id}
                                            type="button"
                                            onClick={() => {
                                                setMedicosPorPeriodo(prev => ({
                                                    ...prev,
                                                    [periodoDaConfiguracao]: [
                                                        ...prev[periodoDaConfiguracao],
                                                        medico
                                                    ]
                                                }))

                                                setBuscaMedicoConfiguracao("")
                                            }}
                                            className="
                                    w-full flex items-center justify-between
                                    gap-3 px-4 py-3 text-left
                                    hover:bg-green-50 transition-colors
                                    border-b border-zinc-100 last:border-0
                                "
                                        >
                                            <div className="flex flex-col">
                                                <span className="font-medium text-sm text-zinc-800">
                                                    Dr(a). {medico.nome}
                                                </span>

                                                <span className="text-xs text-zinc-500">
                                                    CRM: {medico.crm || "Não informado"}
                                                </span>
                                            </div>

                                            <span className="text-green-700 text-sm font-semibold">
                                                + Adicionar
                                            </span>
                                        </button>
                                    ))
                                ) : (
                                    <p className="text-sm text-zinc-500 text-center py-4">
                                        Nenhum médico encontrado.
                                    </p>
                                )}

                            </div>
                        )}

                    </div>

                    {/* MÉDICOS CONFIGURADOS */}
                    <div className="flex flex-col gap-3">

                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-zinc-800">
                                Médicos disponíveis
                            </h3>

                            <span className="text-sm text-zinc-500">
                                {medicosPorPeriodo[periodoDaConfiguracao].length} médico(s)
                            </span>
                        </div>

                        {medicosPorPeriodo[periodoDaConfiguracao].length > 0 ? (

                            <div className="flex flex-col gap-2">

                                {medicosPorPeriodo[periodoDaConfiguracao].map(medico => (
                                    <div
                                        key={medico.id}
                                        className="
                                flex items-center justify-between gap-3
                                p-3 border border-zinc-200 rounded-lg
                                bg-white
                            "
                                    >
                                        <div className="flex items-center gap-3">

                                            <div className="
                                    w-10 h-10 rounded-full
                                    bg-green-100 text-green-700
                                    flex items-center justify-center
                                ">
                                                <FaUserDoctor size={18} />
                                            </div>

                                            <div className="flex flex-col">
                                                <span className="font-semibold text-sm text-zinc-800">
                                                    Dr(a). {medico.nome}
                                                </span>

                                                <span className="text-xs text-zinc-500">
                                                    CRM: {medico.crm || "Não informado"}
                                                </span>
                                            </div>

                                        </div>

                                        <button
                                            type="button"
                                            title="Remover médico"
                                            onClick={() => {
                                                setMedicosPorPeriodo(prev => ({
                                                    ...prev,
                                                    [periodoDaConfiguracao]:
                                                        prev[periodoDaConfiguracao].filter(
                                                            m => m.id !== medico.id
                                                        )
                                                }))

                                                if (
                                                    periodoSelecionado === periodoDaConfiguracao &&
                                                    medicoSelecionado?.id === medico.id
                                                ) {
                                                    setMedicoSelecionado(null)
                                                }
                                            }}
                                            className="
                                    text-red-500 hover:text-red-700
                                    hover:bg-red-50 p-2 rounded-lg
                                    transition-colors
                                "
                                        >
                                            x
                                        </button>

                                    </div>
                                ))}

                            </div>

                        ) : (

                            <div className="
                    flex flex-col items-center justify-center
                    border border-dashed border-zinc-300
                    rounded-lg py-8 text-center
                ">
                                <FaUserDoctor className="text-3xl text-zinc-300 mb-2" />

                                <p className="text-sm font-medium text-zinc-600">
                                    Nenhum médico configurado
                                </p>

                                <p className="text-xs text-zinc-400 mt-1">
                                    Pesquise e adicione os médicos disponíveis neste período.
                                </p>
                            </div>

                        )}

                    </div>
                </div>
            </Dialog>
        </Template>
    )
}