
'use client'

import { PDFDownloadLink } from "@react-pdf/renderer"
import { FaFilePdf } from "react-icons/fa"

import InputSelect from "@/components/inputs/InputSelect"
import { AiOutlineSelect } from "react-icons/ai"

import ProtocoloDeExamesPDF from "@/components/pdf/protocoloDeExames/ProtocoloDeExamesPDF"
import ProtocoloDeExamesPorAgentePDF from "@/components/pdf/protocoloDeExamesPorAgente/ProtocoloDeExamesPorAgentePDF"

import { Prisma } from "@/generated/prisma/client"
import { useState } from "react"
import { useLocais } from "@/hooks/useListaDeLocais"
import { opcoesDeLocais } from "@/constants/dados"
import ProtocoloDeExamesPorLocalPDF from "../pdf/protocoloDeExamesPorLocal/ProtocoloDeExamesPorLocalPDF"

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

interface Agente {
    id: number
    nome: string
    unidadeDeOrigemId: number | null
}

interface GeracaoDePDFProps {
    protocolo: ProtocoloComRelacionamentos
    agentes: Agente[]
}

export default function GeracaoDePDF({
    protocolo,
    agentes,
}: GeracaoDePDFProps) {
    const { locais } = useLocais()
    const [agenteSelecionado, setAgenteSelecionado] = useState("")
    const [localSelecionado, setLocalSelecionado] = useState("")

    const opcoesAgentes = [
        { valor: "", label: "Selecione o agente comunitário" },
        { valor: "TODOS", label: "Todos" },
        ...agentes.map((agente) => ({
            valor: String(agente.id),
            label: agente.nome,
        })),
    ]

    const locaisMunicipais = locais.filter(local => local.atendimentoDentroOuForaDoMunicipio == 'DENTRO_DO_MUNICIPIO')
    const opcoesDeLocaisNoMunicipio = opcoesDeLocais(locaisMunicipais)

    const agentesDaUnidade = agentes.filter(
        agente => agente.unidadeDeOrigemId === Number(localSelecionado)
    )

    const idsDosAgentesDaUnidade = new Set(
        agentesDaUnidade.map(agente => agente.id)
    )

    const pacientesFiltrados = protocolo.listaDePacientes.filter((paciente) => {
        if (
            !Array.isArray(paciente.tiposDeExames) ||
            paciente.tiposDeExames.length === 0
        ) {
            return false
        }

        if (agenteSelecionado === "TODOS") {
            return true
        }

        return (
            agenteSelecionado !== "" &&
            paciente.agenteComunitarioId === Number(agenteSelecionado)
        )
    })

    const pacientesFiltradosPorLocal = protocolo.listaDePacientes.filter((paciente) => {
        if (
            !Array.isArray(paciente.tiposDeExames) ||
            paciente.tiposDeExames.length === 0
        ) {
            return false
        }

        return (
            paciente.agenteComunitarioId !== null &&
            idsDosAgentesDaUnidade.has(paciente.agenteComunitarioId)
        )
    })

    const localAtual = locaisMunicipais.find(
        local => local.id === Number(localSelecionado)
    )

    const agenteAtual = {
        id: agenteSelecionado === "TODOS"
            ? 0
            : Number(agenteSelecionado),

        nome: agenteSelecionado === "TODOS"
            ? "Todos os agentes"
            : agentes.find(
                (agente) => agente.id === Number(agenteSelecionado)
            )?.nome ?? "Agente não identificado",
    }

    return (
        <div className="flex flex-col gap-4">

            {/* PDF completo */}
            <div className="flex justify-end">
                <PDFDownloadLink
                    document={
                        <ProtocoloDeExamesPDF
                            protocolo={protocolo}
                            agentes={agentes}
                        />
                    }
                    fileName={`protocolo-de-exames-${protocolo.id}.pdf`}
                    className="w-fit"
                >
                    {({ loading }) => (
                        <button
                            type="button"
                            disabled={loading}
                            className="flex items-center gap-2 rounded-lg px-4 h-[45px] bg-verde-escuro text-white font-bold disabled:opacity-50"
                        >
                            <FaFilePdf />
                            <p>
                                {loading
                                    ? "Gerando PDF..."
                                    : "Gerar Protocolo"}
                            </p>
                        </button>
                    )}
                </PDFDownloadLink>
            </div>

            {/* PDF por agente */}
            <div className="rounded-lg border border-verde text-black p-4 flex flex-row gap-4 justify-between items-center">
                <div className="flex flex-col gap-2 flex-1">
                    <p className="font-bold text-2xl">
                        Gerar protocolo específico para agente
                    </p>

                    <InputSelect
                        icone={<AiOutlineSelect />}
                        id="agenteParaGerarProtocolo"
                        label="Agente Comunitário de Saúde"
                        nome="agenteParaGerarProtocolo"
                        setValor={setAgenteSelecionado}
                        valor={agenteSelecionado}
                        opcoes={opcoesAgentes}
                    />
                </div>
                <div className="mt-auto">
                    {agenteSelecionado !== "" &&
                        pacientesFiltrados.length > 0 ? (
                        <PDFDownloadLink
                            document={
                                <ProtocoloDeExamesPorAgentePDF
                                    protocolo={{
                                        ...protocolo,
                                        listaDePacientes: pacientesFiltrados,
                                    }}
                                    agente={agenteAtual}
                                />
                            }
                            fileName={
                                agenteSelecionado === "TODOS"
                                    ? `protocolo-todos-os-agentes-${protocolo.id}.pdf`
                                    : `protocolo-agente-${agenteSelecionado}.pdf`
                            }
                        >
                            {({ loading }) => (
                                <button
                                    type="button"
                                    disabled={loading}
                                    className="flex items-center gap-2 rounded-lg px-4 h-[43px] bg-verde-escuro text-white font-bold disabled:opacity-50"
                                >
                                    <FaFilePdf />
                                    <p>
                                        {loading
                                            ? "Gerando..."
                                            : "Gerar Protocolo"}
                                    </p>
                                </button>
                            )}
                        </PDFDownloadLink>
                    ) : (
                        <button
                            type="button"
                            disabled
                            className="flex items-center gap-2 rounded-lg px-4 h-[43px] bg-gray-300 text-gray-500 font-bold cursor-not-allowed opacity-60"
                        >
                            <FaFilePdf />
                            <p>Gerar Protocolo</p>
                        </button>
                    )}
                </div>
            </div>


            {/* PDF por unidade de origem */}
            <div className="rounded-lg border border-verde text-black p-4 flex flex-row gap-4 justify-between items-center">
                <div className="flex flex-col gap-2 flex-1">
                    <p className="font-bold text-2xl">
                        Gerar protocolo por unidade de origem
                    </p>

                    <InputSelect
                        icone={<AiOutlineSelect />}
                        id="locaisParaGerarProtocolo"
                        label="Unidade de Origem"
                        nome="locaisParaGerarProtocolo"
                        setValor={setLocalSelecionado}
                        valor={localSelecionado}
                        opcoes={opcoesDeLocaisNoMunicipio}
                    />
                </div>
                <div className="mt-auto">
                    {localSelecionado !== "" &&
                        pacientesFiltradosPorLocal.length > 0 ? (
                        <PDFDownloadLink
                            document={
                                <ProtocoloDeExamesPorLocalPDF
                                    protocolo={{
                                        ...protocolo,
                                        listaDePacientes: pacientesFiltradosPorLocal,
                                    }}
                                    agente={{
                                        id: Number(localSelecionado),
                                        nome: localAtual?.nome ?? "Unidade não identificada"
                                    }}
                                />
                            }
                            fileName={`protocolo-unidade-${localSelecionado}-${protocolo.id}.pdf`}
                        >
                            {({ loading }) => (
                                <button
                                    type="button"
                                    disabled={loading}
                                    className="flex items-center gap-2 rounded-lg px-4 h-[43px] bg-verde-escuro text-white font-bold disabled:opacity-50"
                                >
                                    <FaFilePdf />
                                    <p>
                                        {loading
                                            ? "Gerando..."
                                            : "Gerar Protocolo"}
                                    </p>
                                </button>
                            )}
                        </PDFDownloadLink>
                    ) : (
                        <button
                            type="button"
                            disabled
                            className="flex items-center gap-2 rounded-lg px-4 h-[43px] bg-gray-300 text-gray-500 font-bold cursor-not-allowed opacity-60"
                        >
                            <FaFilePdf />
                            <p>Gerar Protocolo</p>
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
