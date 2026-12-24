
'use client'

import { HiOutlineDocumentReport, HiSaveAs } from "react-icons/hi"
import Template from "../Template"
import { useState } from "react"
import { GrDocumentPdf } from "react-icons/gr"
import { IoCalendarNumberOutline } from "react-icons/io5"
import { FaRegEye } from "react-icons/fa"
import { Dialog } from "primereact/dialog"
import InputSelect from "@/components/inputs/InputSelect"
import { AiOutlineClear, AiOutlineSelect } from "react-icons/ai"
import { normalizarTexto, opcoesDeLocais, opcoesDeRetorno } from "@/constants/dados"
import { useLocais } from "@/hooks/useListaDeLocais"
import { BsCardText } from "react-icons/bs"
import InputTexto from "@/components/inputs/InputTexto"
import { pdf } from "@react-pdf/renderer"

import PreparoDraJessika from "@/components/pdf/documentosPDF/PreparoDraJessika"
import EtiquetaHectorNeurologista from "@/components/pdf/documentosPDF/EtiquetaHectorNeurologista"
import EtiquetaGastro from "@/components/pdf/documentosPDF/EtiquetaGastro"
import EtiquetaAdrianaGineco from "@/components/pdf/documentosPDF/EtiquetaAdrianaGineco"
import EtiquetaMarioVascular from "@/components/pdf/documentosPDF/EtiquetaMarioVascular"
import EtiquetaDermatoMariana from "@/components/pdf/documentosPDF/EtiquetaMarianaDermato"
import { TiEdit } from "react-icons/ti"
import ProtocoloHospitalDoOlho from "@/components/pdf/documentosPDF/ProtocoloDeAgendamentoHospitalDoOlho"
import VisualizadorPDF from "@/components/pdf/VisualizadorPDF"
import { useMemo } from "react"
import SolicitacaoDeRetorno from "@/components/pdf/documentosPDF/SolicitacaoDeRetorno"
import { PrestadorComRelacoes, usePrestadores } from "@/hooks/usePrestadores"
import CabecalhoDadosEncaminhamento from "@/components/pdf/documentosPDF/CabecalhoDadosEncaminhamento"
import { useAgentesComunitarios } from "@/hooks/useAgentesComunitarios"
import EtiquetaEdsonGineco from "@/components/pdf/documentosPDF/EtiquetaEdsonGineco"
import { Paginator, PaginatorPageChangeEvent } from "primereact/paginator"
import { MdOutlineFilterList, MdOutlineFilterListOff } from "react-icons/md"
import EtiquetaEdaRLXAndira from "@/components/pdf/documentosPDF/PreparoEndoscopiaRLXAndira"
import PreparoUltrassomRibeiro from "@/components/pdf/documentosPDF/PreparoUltrassomRibeiro"
import EtiquetaProteseDentaria from "@/components/pdf/documentosPDF/EtiquetaProteseDentaria"
import EtiquetaRessonancia from "@/components/pdf/documentosPDF/PreparoRessonancia"
import EtiquetaTesteDeEsteira from "@/components/pdf/documentosPDF/PreparoTesteDeEsteira"
import EtiquetaOrtopedia from "@/components/pdf/documentosPDF/EtiquetaOrtopedia"
import EtiquetaRessonanciaSemPreparo from "@/components/pdf/documentosPDF/PreparoRessonanciaSemPreparo"
import EtiquetaTomografia from "@/components/pdf/documentosPDF/PreparoTomografia"
import EtiquetaMamografia from "@/components/pdf/documentosPDF/EtiquetaMamografia"
import EtiquetaEspirometria from "@/components/pdf/documentosPDF/EtiquetaEspirometria"
import EtiquetaHolter from "@/components/pdf/documentosPDF/EtiquetaHolter"

type TipoDocumento =
    | "SOLICITACAO_DE_RETORNO"
    | "CABECALHO_DADOS_ENCAMINHAMENTO"
    | "PROTOCOLO_AGENDAMENTO_HOSPITAL_DO_OLHO"
    | "PREPARO_DOUTORA_JESSIKA_PSIQUIATRA"
    | "ETIQUETA_DR_HECTOR_NEUROLOGIA"
    | "ETIQUETA_DR_ANTONELY_GASTRO"
    | "ETIQUETA_DR_ADRIANA_GINECO"
    | "ETIQUETA_DR_EDSON_GINECO"
    | "ETIQUETA_DR_MARIO_VASCULAR"
    | "ETIQUETA_DR_MARIANA_DERMATO"
    | "PREPARO_ENDOSCOPIA_RLX_ANDIRA"
    | "PREPARO_ULTRASSOM_RIBEIRO"
    | "ETIQUETA_PROTESE_DENTARIA"
    | "ETIQUETA_RESSONANCIA"
    | "ETIQUETA_RESSONANCIA_SEM_PREPARO"
    | "ETIQUETA_TESTE_DE_ESTEIRA"
    | "ETIQUETA_ORTOPEDIA"
    | "ETIQUETA_TOMOGRAFIA"
    | "ETIQUETA_MAMOGRAFIA"
    | "ETIQUETA_ESPIROMETRIA"
    | "ETIQUETA_HOLTER"

export default function Page() {
    const { locais } = useLocais()
    const { prestadores } = usePrestadores()
    const { agentes } = useAgentesComunitarios()
    const prestadorRibeiroServicosMedicos = prestadores.find(prestador => prestador.id === 22)

    const locaisMunicipais = locais.filter(local => local.atendimentoDentroOuForaDoMunicipio == 'DENTRO_DO_MUNICIPIO')
    const opcoesUnidadesDoCliente = opcoesDeLocais(locaisMunicipais)
    const medicos = prestadores.filter(prestador => prestador.tipo === 'MEDICO')

    const [filtroPorNome, setFiltroPorNome] = useState("")
    const [filtroAplicado, setFiltroAplicado] = useState("")

    const [dialogDocumentoSelecionado, setDialogDocumentoSelecionado] = useState(false)
    const [documentoSelecionado, setDocumentoSelecionado] = useState<TipoDocumento | "">("")

    // Estados do formulário
    const [localDeAtendimento, setLocalDeAtendimento] = useState<string | number | null>(null)
    const [quantidadeDeEtiquetas, setQuantidadeDeEtiquetas] = useState("1")
    const [dataDaConsulta, setDataDaConsulta] = useState("")
    const [horarioDaConsulta, setHorarioDaConsulta] = useState("")

    const [nomeDoPaciente, setNomeDoPaciente] = useState("")
    const [CPF, setCPF] = useState("")
    const [dataDeNascimentoDoPaciente, setDataDeNascimentoDoPaciente] = useState("")
    const [dataDeAgendamento, setDataDeAgendamento] = useState("")
    const [horaDoAgendamento, setHoraDoAgendamento] = useState("")
    const [enderecoDoPaciente, setEnderecoDoPaciente] = useState("")
    const [agenteComunitario, setAgenteComunitario] = useState("")
    const [especialidade, setEspecialidade] = useState("")
    const [buscarEspecialidade, setBuscarEspecialidade] = useState('')
    const [especialidadeSelecionada, setEspecialidadeSelecionada] = useState('')
    const [dataDaUltimaConsulta, setDataDaUltimaConsulta] = useState("")
    const [motivoDoRetorno, setMotivoDoRetorno] = useState("")
    const [medico, setMedico] = useState("")

    const prestadorSelecionado = prestadores.find(
        prest => prest.id === Number(medico)
    )
    const [buscarMedico, setBuscarMedico] = useState('')

    const [medicoSelecionado, setMedicoSelecionado] = useState('')
    const [nomeMedicoSelecionado, setNomeMedicoSelecionado] = useState('')

    const [opcaoDeRetorno, setOpcaoDeRetorno] = useState('')
    const [retornarEm, setRetornarEm] = useState("")
    const [telefone, setTelefone] = useState("")
    const [agenteComunitarioSelecionado, setAgenteComunitarioSelecionado] = useState("")

    const opcoesProcedimentosRibeiro = [
        { valor: "", label: "Selecione o tipo de ultrassom" },

        ...(prestadorRibeiroServicosMedicos?.procedimentos ?? []).map(item => ({
            valor: String(item.procedimento.id),
            label: item.procedimento.nome
        }))
    ]
    const [procedimentoSelecionado, setProcedimentoSelecionado] = useState("")
    const procedimentoSelecionadoObjeto =
        prestadorRibeiroServicosMedicos?.procedimentos.find(
            item =>
                String(item.procedimento.id) === String(procedimentoSelecionado)
        )


    const handleFiltrar = () => {
        setFiltroAplicado(normalizarTexto(filtroPorNome.trim()))
        setFirst(0)
    }

    const handleLimparFiltros = () => {
        setFiltroPorNome("")
        setFiltroAplicado("")
        setFirst(0)
    }

    const listaDocumentos: {
        tipo: TipoDocumento
        titulo: string
        descricao: string
    }[] = [
            {
                tipo: "CABECALHO_DADOS_ENCAMINHAMENTO",
                titulo: "Cabeçalho de Encaminhamento",
                descricao: "Etiqueta para informar os dados de um paciente no encaminhamento.",
            },
            {
                tipo: "SOLICITACAO_DE_RETORNO",
                titulo: "Solicitação de Retorno",
                descricao: "Solicitação de retorno para pacientes retornarem com o médico.",
            },
            {
                tipo: "PROTOCOLO_AGENDAMENTO_HOSPITAL_DO_OLHO",
                titulo: "Protocolo Hospital do Olho",
                descricao: "Protocolo de agendamento do Hospital do Olho.",
            },
            {
                tipo: "PREPARO_DOUTORA_JESSIKA_PSIQUIATRA",
                titulo: "Preparo Doutora Jessika Psiquiatra",
                descricao: "Orientações para consulta com a psiquiatra.",
            },
            {
                tipo: "ETIQUETA_DR_HECTOR_NEUROLOGIA",
                titulo: "Etiqueta DR Hector Neurologia",
                descricao: "Orientações gerais, com data, hora e local da consulta.",
            },
            {
                tipo: "ETIQUETA_DR_ANTONELY_GASTRO",
                titulo: "Etiqueta DR Antonely Gastro",
                descricao: "Orientações gerais, com data, hora e local da consulta.",
            },
            {
                tipo: "ETIQUETA_DR_ADRIANA_GINECO",
                titulo: "Etiqueta DR Adriana Ginecologista",
                descricao: "Orientações gerais, com data, hora e local da consulta.",
            },
            {
                tipo: "ETIQUETA_DR_EDSON_GINECO",
                titulo: "Etiqueta DR Edson Ginecologista",
                descricao: "Orientações gerais, com data, hora e local da consulta.",
            },
            {
                tipo: "ETIQUETA_DR_MARIO_VASCULAR",
                titulo: "Etiqueta DR Mario Vascular",
                descricao: "Orientações gerais, com data, hora e local da consulta.",
            },
            {
                tipo: "ETIQUETA_DR_MARIANA_DERMATO",
                titulo: "Etiqueta DR Mariana Dermato",
                descricao: "Orientações gerais, com data, hora e local da consulta.",
            },
            {
                tipo: "PREPARO_ENDOSCOPIA_RLX_ANDIRA",
                titulo: "Etiqueta Endoscopia RLX",
                descricao: "Orientações gerais, com data, hora e local da consulta.",
            },
            {
                tipo: "PREPARO_ULTRASSOM_RIBEIRO",
                titulo: "Preparo Ultrassom Ribeiro",
                descricao: "Orientações para a realização do ultrassom do Doutor Henrique Ribeiro Serviços Médicos",
            },
            {
                tipo: "ETIQUETA_PROTESE_DENTARIA",
                titulo: "Etiqueta Protese Dentaria",
                descricao: "Orientações para a realização da protese dentaria",
            },
            {
                tipo: "ETIQUETA_RESSONANCIA",
                titulo: "Preparo para Ressonância",
                descricao: "Orientações para a realização de uma Ressonância",
            },
            {
                tipo: "ETIQUETA_TESTE_DE_ESTEIRA",
                titulo: "Preparo Teste de Esteira",
                descricao: "Orientações para a realização do Teste de Esteira",
            },
            {
                tipo: "ETIQUETA_ORTOPEDIA",
                titulo: "Etiqueta para Ortopedia",
                descricao: "Orientações e dados para consulta em Ortopedia",
            },
            {
                tipo: "ETIQUETA_RESSONANCIA_SEM_PREPARO",
                titulo: "Etiqueta para Ressonância sem preparo",
                descricao: "Orientações para realização de Ressônancia sem preparo",
            },
            {
                tipo: "ETIQUETA_TOMOGRAFIA",
                titulo: "Etiqueta para TOMOGRAFIA",
                descricao: "Orientações para realização de TOMOGRAFIA",
            },
            {
                tipo: "ETIQUETA_MAMOGRAFIA",
                titulo: "Etiqueta para Mamografia",
                descricao: "Orientações para realização da mamografia",
            },
            {
                tipo: "ETIQUETA_ESPIROMETRIA",
                titulo: "Etiqueta para Espirometria",
                descricao: "Orientações para realização da espirometria dr Michel",
            },
            {
                tipo: "ETIQUETA_HOLTER",
                titulo: "Etiqueta para Holter",
                descricao: "Orientações para realização do holter",
            },
        ]

    const [first, setFirst] = useState(0)
    const [rows, setRows] = useState(10)

    const documentosFiltrados = useMemo(() => {
        return listaDocumentos.filter(documento =>
            normalizarTexto(documento.titulo).includes(filtroAplicado)
        )
    }, [filtroAplicado])

    const documentosPaginados = useMemo(() => {
        return documentosFiltrados.slice(
            first,
            first + rows
        )
    }, [documentosFiltrados, first, rows])

    const totalDocumentos = documentosFiltrados.length

    const especialidadesDisponiveis = useMemo(() => {
        const especialidades = new Map<string, string>()

        medicos.forEach(medico => {
            medico.especialidades
                .filter(item => item.especialidade.ativo)
                .forEach(item => {
                    especialidades.set(
                        String(item.especialidade.id),
                        item.especialidade.nome
                    )
                })
        })

        return Array.from(especialidades.entries()).map(([id, nome]) => ({
            id,
            nome
        }))
    }, [medicos])

    const medicosDaEspecialidade = useMemo(() => {
        if (!especialidadeSelecionada) return []

        return medicos.filter(medico =>
            medico.especialidades.some(item =>
                item.especialidade.ativo &&
                String(item.especialidade.id) === especialidadeSelecionada
            )
        )
    }, [medicos, especialidadeSelecionada])

    const opcoesMedicos = [
        { valor: '', label: 'Selecione o médico' },
        ...medicosDaEspecialidade.map(medico => ({
            valor: String(medico.id),
            label: medico.nome
        }))
    ]

    const opcoesAgentesComunitarios = [
        { valor: "", label: "Selecione o agente comunitário" },
        ...agentes.map((agente) => ({
            valor: String(agente.id),
            label: agente.nome
        }))
    ]

    const opcoesMedicosOrtopedia = [
        { valor: "", label: "Selecione médico" },
        ...prestadores
            .filter((prestador) =>
                prestador.especialidades.some(
                    (prest) => prest.especialidade.codigo === "328"
                )
            )
            .map((prestador) => ({
                valor: String(prestador.id),
                label: prestador.nome
            }))
    ]
    const opcoesPrestadoresHolter = [
        { valor: "", label: "Selecione médico" },
        ...prestadores
            .filter((prestador) =>
                prestador.procedimentos.some(
                    (prest) => prest.procedimento.codigo === "445"
                )
            )
            .map((prestador) => ({
                valor: String(prestador.id),
                label: prestador.nome
            }))
    ]

    const especialidadesFiltradas = especialidadesDisponiveis.filter(item =>
        normalizarTexto(item.nome).includes(
            normalizarTexto(buscarEspecialidade)
        )
    )

    const nomeLocalSelecionado = locais.find(
        (local) => String(local.id) === String(localDeAtendimento)
    )?.nome ?? ""

    // Documentos que precisam de data e horário
    const documentosComDataEHora: TipoDocumento[] = [
        "ETIQUETA_DR_HECTOR_NEUROLOGIA",
        "ETIQUETA_DR_ANTONELY_GASTRO",
        "ETIQUETA_DR_ADRIANA_GINECO",
        "ETIQUETA_DR_EDSON_GINECO",
        "ETIQUETA_DR_MARIO_VASCULAR",
        "ETIQUETA_DR_MARIANA_DERMATO",
        "ETIQUETA_PROTESE_DENTARIA",
        "ETIQUETA_ORTOPEDIA",
    ]

    const limparFormularioDocumento = () => {
        // Dados gerais
        setLocalDeAtendimento(null)
        setQuantidadeDeEtiquetas("1")
        setDataDaConsulta("")
        setHorarioDaConsulta("")

        // Dados do paciente
        setNomeDoPaciente("")
        setDataDeNascimentoDoPaciente("")
        setEnderecoDoPaciente("")
        setTelefone("")

        // Agendamento
        setDataDeAgendamento("")
        setHoraDoAgendamento("")
        setAgenteComunitario("")

        // Especialidade e médico
        setEspecialidade("")
        setBuscarEspecialidade("")
        setEspecialidadeSelecionada("")
        setDataDaUltimaConsulta("")

        setMedico('')
        setBuscarMedico("")
        setMedicoSelecionado("")
        setNomeMedicoSelecionado("")

        // Retorno
        setOpcaoDeRetorno("")
        setRetornarEm("")

        setProcedimentoSelecionado("")
    }

    const documentoExigeDataEHora = documentosComDataEHora.includes(
        documentoSelecionado as TipoDocumento
    )

    const formatarData = (valor: string) => {
        const numeros = valor.replace(/\D/g, "").slice(0, 8)

        if (numeros.length <= 2) return numeros

        if (numeros.length <= 4) {
            return `${numeros.slice(0, 2)}/${numeros.slice(2)}`
        }

        return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`
    }

    const salvarDocumento = async () => {
        const quantidade = Number(quantidadeDeEtiquetas)

        if (!Number.isInteger(quantidade) || quantidade < 1) {
            alert("Informe uma quantidade válida de etiquetas.")
            return
        }

        if (
            documentoExigeDataEHora &&
            (
                dataDaConsulta.length !== 10 ||
                !horarioDaConsulta
            )
        ) {
            alert("Informe a data e o horário da consulta.")
            return
        }

        try {
            let documento
            let nomeArquivo = ""

            switch (documentoSelecionado) {
                case "SOLICITACAO_DE_RETORNO":
                    documento = pdf(
                        <SolicitacaoDeRetorno
                            dataDaUltimaConsulta={dataDaUltimaConsulta}
                            nomePaciente={nomeDoPaciente}
                            dataDeNascimento={dataDeNascimentoDoPaciente}
                            endereco={enderecoDoPaciente}
                            telefone={telefone}
                            especialidade={buscarEspecialidade}
                            medico={nomeMedicoSelecionado}
                            opcaoDeRetorno={opcaoDeRetorno}
                            agenteComunitario={agenteComunitario}
                            cpf={CPF}
                            dataEmissao={new Date().toLocaleDateString("pt-BR")}
                        />
                    )

                    nomeArquivo = `solicitacao-de-retorno-${nomeDoPaciente}.pdf`
                    break
                case "CABECALHO_DADOS_ENCAMINHAMENTO":
                    documento = pdf(
                        <CabecalhoDadosEncaminhamento
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `solicitacao-de-retorno-${nomeDoPaciente}.pdf`
                    break
                case "PROTOCOLO_AGENDAMENTO_HOSPITAL_DO_OLHO":
                    documento = pdf(
                        <ProtocoloHospitalDoOlho
                            quantidade={quantidade}
                            nomeDoPaciente={nomeDoPaciente}
                            dataDeNascimentoDoPaciente={dataDeNascimentoDoPaciente}
                            dataDeAgendamento={dataDeAgendamento}
                            horaDoAgendamento={horaDoAgendamento}
                            enderecoDoPaciente={enderecoDoPaciente}
                            agenteComunitario={agenteComunitario}
                            motivoDoRetorno={motivoDoRetorno}
                        />
                    )

                    nomeArquivo = `protocolo-hospital-do-olho-${quantidade}-etiquetas.pdf`
                    break
                case "PREPARO_DOUTORA_JESSIKA_PSIQUIATRA":
                    documento = pdf(
                        <PreparoDraJessika
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `preparo-dra-jessika-${quantidade}-etiquetas.pdf`
                    break

                case "ETIQUETA_DR_HECTOR_NEUROLOGIA":
                    documento = pdf(
                        <EtiquetaHectorNeurologista
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            data={dataDaConsulta}
                            hora={horarioDaConsulta}
                        />
                    )

                    nomeArquivo = `etiqueta-dr-hector-${quantidade}-etiquetas.pdf`
                    break

                case "ETIQUETA_DR_ANTONELY_GASTRO":
                    documento = pdf(
                        <EtiquetaGastro
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            data={dataDaConsulta}
                            hora={horarioDaConsulta}
                        />
                    )

                    nomeArquivo = `etiqueta-dr-antonely-gastro-${quantidade}-etiquetas.pdf`
                    break

                case "ETIQUETA_DR_ADRIANA_GINECO":
                    documento = pdf(
                        <EtiquetaAdrianaGineco
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            data={dataDaConsulta}
                            hora={horarioDaConsulta}
                        />
                    )

                    nomeArquivo = `etiqueta-dra-adriana-gineco-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_DR_EDSON_GINECO":
                    documento = pdf(
                        <EtiquetaEdsonGineco
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            data={dataDaConsulta}
                            hora={horarioDaConsulta}
                        />
                    )

                    nomeArquivo = `etiqueta-dra-edson-gineco-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_DR_MARIO_VASCULAR":
                    documento = pdf(
                        <EtiquetaMarioVascular
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            data={dataDaConsulta}
                            hora={horarioDaConsulta}
                        />
                    )

                    nomeArquivo = `etiqueta-dra-adriana-gineco-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_DR_MARIANA_DERMATO":
                    documento = pdf(
                        <EtiquetaDermatoMariana
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            data={dataDaConsulta}
                            hora={horarioDaConsulta}
                        />
                    )

                    nomeArquivo = `etiqueta-dra-adriana-gineco-${quantidade}-etiquetas.pdf`
                    break
                case "PREPARO_ENDOSCOPIA_RLX_ANDIRA":
                    documento = pdf(
                        <EtiquetaEdaRLXAndira
                            imagem="/preparo-eda.png"
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `etiqueta-dra-adriana-gineco-${quantidade}-etiquetas.pdf`
                    break
                case "PREPARO_ULTRASSOM_RIBEIRO":
                    documento = pdf(
                        <PreparoUltrassomRibeiro
                            local={nomeLocalSelecionado}
                            tipoUltrassom={
                                procedimentoSelecionadoObjeto?.procedimento.nome ?? ""
                            }
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `preparo-ultrassom-ribeiro-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_PROTESE_DENTARIA":
                    documento = pdf(
                        <EtiquetaProteseDentaria
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            data={dataDaConsulta}
                            hora={horarioDaConsulta}
                        />
                    )

                    nomeArquivo = `etiqueta-protese-dentaria-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_RESSONANCIA":
                    documento = pdf(
                        <EtiquetaRessonancia
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `etiqueta-ressonancia-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_TESTE_DE_ESTEIRA":
                    documento = pdf(
                        <EtiquetaTesteDeEsteira
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `etiqueta-teste-de-esteira-${quantidade}-etiquetas.pdf`
                    break

                case "ETIQUETA_ORTOPEDIA":
                    documento = pdf(
                        <EtiquetaOrtopedia
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            data={dataDaConsulta}
                            hora={horarioDaConsulta}
                            medico={prestadores.find((prest) => prest.id === Number(medico))?.nome || "NÃO INFORMADO"}
                        />
                    )

                    nomeArquivo = `etiqueta-dra-ortopedia-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_RESSONANCIA_SEM_PREPARO":
                    documento = pdf(
                        <EtiquetaRessonanciaSemPreparo
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `etiqueta-ressonancia-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_TOMOGRAFIA":
                    documento = pdf(
                        <EtiquetaTomografia
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `etiqueta-tomografia-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_MAMOGRAFIA":
                    documento = pdf(
                        <EtiquetaMamografia
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `etiqueta-tomografia-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_ESPIROMETRIA":
                    documento = pdf(
                        <EtiquetaEspirometria
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                        />
                    )

                    nomeArquivo = `etiqueta-espirometria-${quantidade}-etiquetas.pdf`
                    break
                case "ETIQUETA_HOLTER":
                    documento = pdf(
                        <EtiquetaHolter
                            local={nomeLocalSelecionado}
                            quantidade={quantidade}
                            medico={prestadorSelecionado}
                        />
                    )

                    nomeArquivo = `etiqueta-dra-holter-${quantidade}-etiquetas.pdf`
                    break
                default:
                    alert("Selecione um documento válido.")
                    return
            }

            const arquivo = await documento.toBlob()
            const url = URL.createObjectURL(arquivo)

            const link = document.createElement("a")
            link.href = url
            link.download = nomeArquivo

            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)

            setTimeout(() => URL.revokeObjectURL(url), 1000)
            limparFormularioDocumento()
            setDialogDocumentoSelecionado(false)
        } catch (erro) {
            console.error("Erro ao gerar documento:", erro)
            alert("Não foi possível gerar o PDF.")
        }
    }

    const documentoParaVisualizar = useMemo(() => {
        const quantidade = Math.max(1, Number(quantidadeDeEtiquetas) || 1)

        switch (documentoSelecionado) {
            case "SOLICITACAO_DE_RETORNO":
                return (
                    <SolicitacaoDeRetorno
                        dataDaUltimaConsulta={dataDaUltimaConsulta}
                        nomePaciente={nomeDoPaciente}
                        cpf={CPF}
                        agenteComunitario={agenteComunitario}
                        dataDeNascimento={dataDeNascimentoDoPaciente}
                        endereco={enderecoDoPaciente}
                        telefone={telefone}
                        especialidade={buscarEspecialidade}
                        medico={nomeMedicoSelecionado}
                        opcaoDeRetorno={opcaoDeRetorno}
                        dataEmissao={new Date().toLocaleDateString("pt-BR")}
                    />
                )
            case "CABECALHO_DADOS_ENCAMINHAMENTO":
                return (
                    <CabecalhoDadosEncaminhamento
                        quantidade={quantidade}
                    />
                )
            case "PROTOCOLO_AGENDAMENTO_HOSPITAL_DO_OLHO":
                return (
                    <ProtocoloHospitalDoOlho
                        quantidade={quantidade}
                        nomeDoPaciente={nomeDoPaciente}
                        dataDeNascimentoDoPaciente={dataDeNascimentoDoPaciente}
                        dataDeAgendamento={dataDeAgendamento}
                        horaDoAgendamento={horaDoAgendamento}
                        enderecoDoPaciente={enderecoDoPaciente}
                        agenteComunitario={agenteComunitario}
                        motivoDoRetorno={motivoDoRetorno}
                    />
                )

            case "PREPARO_DOUTORA_JESSIKA_PSIQUIATRA":
                return (
                    <PreparoDraJessika
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                    />
                )

            case "ETIQUETA_DR_HECTOR_NEUROLOGIA":
                return (
                    <EtiquetaHectorNeurologista
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        data={dataDaConsulta || "DD/MM/AAAA"}
                        hora={horarioDaConsulta || "00:00"}
                    />
                )

            case "ETIQUETA_DR_ANTONELY_GASTRO":
                return (
                    <EtiquetaGastro
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        data={dataDaConsulta || "DD/MM/AAAA"}
                        hora={horarioDaConsulta || "00:00"}
                    />
                )

            case "ETIQUETA_DR_ADRIANA_GINECO":
                return (
                    <EtiquetaAdrianaGineco
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        data={dataDaConsulta || "DD/MM/AAAA"}
                        hora={horarioDaConsulta || "00:00"}
                    />
                )
            case "ETIQUETA_DR_EDSON_GINECO":
                return (
                    <EtiquetaEdsonGineco
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        data={dataDaConsulta || "DD/MM/AAAA"}
                        hora={horarioDaConsulta || "00:00"}
                    />
                )

            case "ETIQUETA_DR_MARIO_VASCULAR":
                return (
                    <EtiquetaMarioVascular
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        data={dataDaConsulta || "DD/MM/AAAA"}
                        hora={horarioDaConsulta || "00:00"}
                    />
                )

            case "ETIQUETA_DR_MARIANA_DERMATO":
                return (
                    <EtiquetaDermatoMariana
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        data={dataDaConsulta || "DD/MM/AAAA"}
                        hora={horarioDaConsulta || "00:00"}
                    />
                )
            case "PREPARO_ENDOSCOPIA_RLX_ANDIRA":
                return (
                    <EtiquetaEdaRLXAndira
                        imagem="/preparo-eda.png"
                        quantidade={quantidade}
                    />
                )
            case "PREPARO_ULTRASSOM_RIBEIRO":
                return (
                    <PreparoUltrassomRibeiro
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        tipoUltrassom={
                            procedimentoSelecionadoObjeto?.procedimento.nome ?? ""
                        }
                        quantidade={quantidade}
                    />
                )
            case "ETIQUETA_PROTESE_DENTARIA":
                return (
                    <EtiquetaProteseDentaria
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        data={dataDaConsulta || "DD/MM/AAAA"}
                        hora={horarioDaConsulta || "00:00"}
                    />
                )
            case "ETIQUETA_RESSONANCIA":
                return (
                    <EtiquetaRessonancia
                        quantidade={quantidade}
                    />
                )
            case "ETIQUETA_TESTE_DE_ESTEIRA":
                return (
                    <EtiquetaTesteDeEsteira
                        quantidade={quantidade}
                    />
                )
            case "ETIQUETA_ORTOPEDIA":
                return (
                    <EtiquetaOrtopedia
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        data={dataDaConsulta || "DD/MM/AAAA"}
                        hora={horarioDaConsulta || "00:00"}
                        medico={prestadores.find((prest) => prest.id === Number(medico))?.nome || "NÃO INFORMADO"}
                    />
                )

            case "ETIQUETA_RESSONANCIA_SEM_PREPARO":
                return (
                    <EtiquetaRessonanciaSemPreparo
                        quantidade={quantidade}
                    />
                )
            case "ETIQUETA_TOMOGRAFIA":
                return (
                    <EtiquetaTomografia
                        quantidade={quantidade}
                    />
                )
            case "ETIQUETA_MAMOGRAFIA":
                return (
                    <EtiquetaMamografia
                        quantidade={quantidade}
                    />
                )
            case "ETIQUETA_ESPIROMETRIA":
                return (
                    <EtiquetaEspirometria
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                    />
                )
            case "ETIQUETA_HOLTER":
                return (
                    <EtiquetaHolter
                        local={nomeLocalSelecionado || "SELECIONE A UNIDADE"}
                        quantidade={quantidade}
                        medico={prestadorSelecionado}
                    />
                )
            default:
                return null
        }
    }, [
        documentoSelecionado,
        quantidadeDeEtiquetas,
        nomeDoPaciente,
        dataDeNascimentoDoPaciente,
        dataDeAgendamento,
        horaDoAgendamento,
        enderecoDoPaciente,
        agenteComunitario,
        nomeLocalSelecionado,
        dataDaConsulta,
        horarioDaConsulta,
        CPF,
        agenteComunitario,
        telefone,
        buscarEspecialidade,
        especialidadeSelecionada,
        medicoSelecionado,
        nomeMedicoSelecionado,
        opcaoDeRetorno,
        procedimentoSelecionado,
        medico
    ])

    console.log(medico)
    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4 h-full">

                {/* Cabeçalho */}
                <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center my-auto gap-2 text-verde-escuro">
                        <HiOutlineDocumentReport className="text-5xl" />

                        <div className="flex flex-col">
                            <h3 className="text-3xl font-bold">
                                Documentos
                            </h3>

                            <p className="-mt-1">
                                Biblioteca de documentos e orientações da Secretaria municipal de Saúde.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Lista de documentos */}
                <div className="flex flex-col gap-4">

                    <div className="flex items-center gap-2">
                        <div className="w-2 h-full bg-verde" />
                        <h4 className="text-2xl font-bold">
                            Documentos Recentes
                        </h4>
                    </div>

                    <div className="flex items-end gap-4">
                        {/* Filtro por nome */}
                        <div className="flex flex-col gap-1 flex-1">
                            <label htmlFor="filtroPorNome">
                                Buscar por nome do documento:
                            </label>

                            <input
                                type="search"
                                id="filtroPorNome"
                                value={filtroPorNome}
                                onChange={(e) => setFiltroPorNome(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault()
                                        handleFiltrar()
                                    }
                                }}
                                placeholder="Digite o nome do documento..."
                                className="shadow-[0px_0px_2px_1px_var(--verde-escuro)] p-2 rounded-lg text-lg transition-all duration-200 focus:outline-verde h-[35px]"
                            />
                        </div>

                        {/* Botões */}
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleLimparFiltros}
                                className="flex items-center gap-2 border border-red-600 text-red-600 p-2 rounded-lg hover:bg-red-600 hover:text-white transition-all"
                            >
                                <MdOutlineFilterListOff />
                                <span>Limpar</span>
                            </button>

                            <button
                                type="button"
                                onClick={handleFiltrar}
                                className="flex items-center gap-2 border border-verde p-2 rounded-lg hover:bg-verde hover:text-white transition-all"
                            >
                                <MdOutlineFilterList />
                                <span>Filtrar</span>
                            </button>
                        </div>
                    </div>
                    <div>
                        <ul className="flex flex-col gap-3 2xl:grid 2xl:grid-cols-2">
                            {documentosPaginados.map((documento) => (
                                <li
                                    key={documento.tipo}
                                    className="flex items-center gap-4 p-4 border border-verde rounded-lg"
                                >
                                    <div className="text-5xl">
                                        <GrDocumentPdf />
                                    </div>

                                    <div className="min-w-0">
                                        <h4 className="font-bold text-2xl">
                                            {documento.titulo}
                                        </h4>

                                        <span>
                                            {documento.descricao}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        className="ml-auto flex items-center gap-2 p-2 rounded-2xl border border-verde font-semibold transition-all duration-300 hover:bg-verde/80 hover:text-white"
                                        onClick={() => {
                                            limparFormularioDocumento()

                                            setDocumentoSelecionado(documento.tipo)

                                            setDialogDocumentoSelecionado(true)
                                        }}
                                    >
                                        <FaRegEye />
                                        <p>Visualizar</p>
                                    </button>
                                </li>
                            ))}

                            {documentosPaginados.length === 0 && (
                                <li className="col-span-2 text-center p-6 border border-zinc-300 rounded-lg">
                                    Nenhum documento encontrado.
                                </li>
                            )}
                        </ul>

                    </div>

                    {/* Paginator */}

                    <div className="flex flex-col lg:grid lg:grid-cols-[300px_1fr] mt-auto -mb-2 gap-2">
                        <p className="my-auto text-sm">
                            Mostrando{" "}
                            {totalDocumentos > 0 ? first + 1 : 0}{" "}
                            a{" "}
                            {Math.min(first + rows, totalDocumentos)}{" "}
                            de {totalDocumentos} documentos
                        </p>

                        <Paginator
                            first={first}
                            rows={rows}
                            totalRecords={totalDocumentos}
                            onPageChange={(event: PaginatorPageChangeEvent) => {
                                setFirst(event.first)
                                setRows(event.rows)
                            }}
                            className="my-auto"
                        />
                    </div>

                </div>
            </div>

            {/* Dialog */}
            <Dialog
                header={documentoSelecionado.replaceAll('_', ' ')}
                visible={dialogDocumentoSelecionado}
                className="max-w-[1000px] w-full h-[100%] 2xl:h-[90%]"
                onHide={() => {
                    setDialogDocumentoSelecionado(false)
                }}
            >
                <div className="grid grid-cols-[1fr_400px] gap-10">

                    {/* Formulário */}
                    <div>
                        <form className="flex flex-col gap-3">

                            {
                                documentoSelecionado === 'ETIQUETA_ORTOPEDIA' && (
                                    <InputSelect
                                        icone={<AiOutlineSelect />}
                                        id="medicoOrtopedia"
                                        label="Selecione o Médico Ortopedista:"
                                        nome="medicoOrtopedia"
                                        setValor={setMedico}
                                        valor={medico}
                                        opcoes={opcoesMedicosOrtopedia}
                                    />
                                )
                            }

                            {
                                documentoSelecionado === 'ETIQUETA_HOLTER' && (
                                    <InputSelect
                                        icone={<AiOutlineSelect />}
                                        id="medicoHolter"
                                        label="Selecione o Médico Responsável pelo Holter:"
                                        nome="medicoHolter"
                                        setValor={setMedico}
                                        valor={medico}
                                        opcoes={opcoesPrestadoresHolter}
                                    />
                                )
                            }
                            {/* Solicitação de Retorno */}
                            {
                                documentoSelecionado === "SOLICITACAO_DE_RETORNO" && (
                                    <>
                                        <InputTexto
                                            icone={<TiEdit />}
                                            label="Nome do paciente"
                                            id="nomeDoPaciente"
                                            nome="nomeDoPaciente"
                                            valor={nomeDoPaciente}
                                            setValor={setNomeDoPaciente}
                                            placeholder="Digite o nome completo do paciente..."
                                        />

                                        <InputTexto
                                            icone={<TiEdit />}
                                            label="Endereço"
                                            id="enderecoDoPaciente"
                                            nome="enderecoDoPaciente"
                                            valor={enderecoDoPaciente}
                                            setValor={setEnderecoDoPaciente}
                                            placeholder="Digite o endereço do paciente..."
                                        />
                                        <div className="grid grid-cols-[200px_1fr] gap-4">
                                            <div className="flex flex-col gap-1">
                                                <label htmlFor="dataDeNascimentoDoPaciente" className="font-semibold">
                                                    Data de nascimento
                                                </label>

                                                <input
                                                    type="text"
                                                    id="dataDeNascimentoDoPaciente"
                                                    value={dataDeNascimentoDoPaciente}
                                                    onChange={(e) => setDataDeNascimentoDoPaciente(formatarData(e.target.value))}
                                                    placeholder="DD/MM/AAAA"
                                                    maxLength={10}
                                                    inputMode="numeric"
                                                    className="border border-verde rounded-lg p-2"
                                                />
                                            </div>
                                            <InputTexto
                                                icone={<TiEdit />}
                                                label="CPF"
                                                id="cpf"
                                                nome="cpf"
                                                valor={CPF}
                                                setValor={setCPF}
                                                placeholder="Digite o CPF"
                                                estiloPersonalizado="gap-1"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 relative">
                                            <label className="font-semibold text-zinc-700">
                                                Especialidade
                                            </label>

                                            <input
                                                type="text"
                                                value={buscarEspecialidade}
                                                onChange={e => {
                                                    setBuscarEspecialidade(e.target.value)
                                                    setEspecialidadeSelecionada('')
                                                    setMedicoSelecionado('')
                                                }}
                                                placeholder="Digite o nome da especialidade..."
                                                autoComplete="off"
                                                className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde"
                                            />

                                            {buscarEspecialidade.trim() !== '' && !especialidadeSelecionada && (
                                                <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border rounded-lg shadow-lg max-h-52 overflow-y-auto">
                                                    {especialidadesFiltradas.length > 0 ? (
                                                        especialidadesFiltradas.map(item => (
                                                            <button
                                                                key={item.id}
                                                                type="button"
                                                                onClick={() => {
                                                                    setEspecialidadeSelecionada(item.id)
                                                                    setBuscarEspecialidade(item.nome)
                                                                    setMedicoSelecionado('')
                                                                }}
                                                                className="w-full text-left px-4 py-3 hover:bg-green-50 border-b"
                                                            >
                                                                {item.nome}
                                                            </button>
                                                        ))
                                                    ) : (
                                                        <p className="px-4 py-3 text-sm text-zinc-500">
                                                            Nenhuma especialidade encontrada.
                                                        </p>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <InputSelect
                                            icone={<AiOutlineSelect />}
                                            id="medicoSelecionado"
                                            label="Médico solicitante"
                                            nome="medicoSelecionado"
                                            valor={medicoSelecionado}
                                            setValor={(valor) => {
                                                const id = String(valor)
                                                const medicoEncontrado = medicosDaEspecialidade.find(
                                                    prestador => String(prestador.id) === id
                                                )
                                                setMedicoSelecionado(id)
                                                setNomeMedicoSelecionado(medicoEncontrado?.nome ?? '')
                                            }}
                                            opcoes={opcoesMedicos}
                                        />

                                        <div className="grid grid-cols-[1fr_190px] gap-4">
                                            <InputSelect
                                                icone={<AiOutlineSelect />}
                                                id="agenteComunitario"
                                                label="Agente Comunitário de Saúde"
                                                nome="agenteComunitario"
                                                setValor={(valor) => {
                                                    const agenteEncontrado = agentes.find(
                                                        agente => String(agente.id) === String(valor)
                                                    )

                                                    setAgenteComunitarioSelecionado(String(valor))
                                                    setAgenteComunitario(agenteEncontrado?.nome ?? "")
                                                }}
                                                valor={agenteComunitarioSelecionado}
                                                opcoes={opcoesAgentesComunitarios}
                                            />
                                            <InputTexto
                                                icone={<TiEdit />}
                                                label="Telefone"
                                                id="telefone"
                                                nome="telefone"
                                                valor={telefone}
                                                setValor={setTelefone}
                                                placeholder="Digite o telefone do paciente..."
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <label htmlFor="dataDaUltimaConsulta" className="font-semibold">
                                                Data da ultima consulta
                                            </label>

                                            <input
                                                type="text"
                                                id="dataDaUltimaConsulta"
                                                value={dataDaUltimaConsulta}
                                                onChange={(e) => setDataDaUltimaConsulta(formatarData(e.target.value))}
                                                placeholder="DD/MM/AAAA"
                                                maxLength={10}
                                                inputMode="numeric"
                                                className="border border-verde rounded-lg p-2"
                                            />
                                        </div>

                                        <InputSelect
                                            icone={<AiOutlineSelect />}
                                            id="opcoesDeRetorno"
                                            label="Opções de Retorno"
                                            nome="opcoesDeRetorno"
                                            valor={opcaoDeRetorno}
                                            setValor={(valor) => setOpcaoDeRetorno(String(valor))}
                                            opcoes={opcoesDeRetorno}
                                        />
                                    </>
                                )
                            }
                            {/* Hospital do Olho */}
                            {documentoSelecionado === "PROTOCOLO_AGENDAMENTO_HOSPITAL_DO_OLHO" && (
                                <>

                                    <InputTexto
                                        icone={<TiEdit />}
                                        label="Nome do paciente"
                                        id="nomeDoPaciente"
                                        nome="nomeDoPaciente"
                                        valor={nomeDoPaciente}
                                        setValor={setNomeDoPaciente}
                                        placeholder="Digite o nome completo do paciente..."
                                    />

                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="dataDeNascimentoDoPaciente" className="font-semibold">
                                            Data de nascimento
                                        </label>

                                        <input
                                            type="text"
                                            id="dataDeNascimentoDoPaciente"
                                            value={dataDeNascimentoDoPaciente}
                                            onChange={(e) => setDataDeNascimentoDoPaciente(formatarData(e.target.value))}
                                            placeholder="DD/MM/AAAA"
                                            maxLength={10}
                                            inputMode="numeric"
                                            className="border border-verde rounded-lg p-2"
                                        />
                                    </div>

                                    <InputTexto
                                        icone={<TiEdit />}
                                        label="Motivo do Retorno"
                                        id="motivoDoRetorno"
                                        nome="motivoDoRetorno"
                                        valor={motivoDoRetorno}
                                        setValor={setMotivoDoRetorno}
                                        placeholder="Digite o motivo do retorno do paciente..."
                                    />

                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="dataDeAgendamento" className="font-semibold">
                                            Data do agendamento
                                        </label>

                                        <input
                                            type="text"
                                            id="dataDeAgendamento"
                                            value={dataDeAgendamento}
                                            onChange={(e) => setDataDeAgendamento(formatarData(e.target.value))}
                                            placeholder="DD/MM/AAAA"
                                            maxLength={10}
                                            inputMode="numeric"
                                            className="border border-verde rounded-lg p-2"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="horaDoAgendamento" className="font-semibold">
                                            Horário do agendamento
                                        </label>

                                        <input
                                            type="time"
                                            id="horaDoAgendamento"
                                            value={horaDoAgendamento}
                                            onChange={(e) => setHoraDoAgendamento(e.target.value)}
                                            className="border border-verde rounded-lg p-2"
                                        />
                                    </div>

                                    <InputTexto
                                        icone={<TiEdit />}
                                        label="Endereço do paciente"
                                        id="enderecoDoPaciente"
                                        nome="enderecoDoPaciente"
                                        valor={enderecoDoPaciente}
                                        setValor={setEnderecoDoPaciente}
                                        placeholder="Digite o endereço completo do paciente..."
                                    />

                                    <InputTexto
                                        icone={<TiEdit />}
                                        label="Agente comunitário de saúde"
                                        id="agenteComunitario"
                                        nome="agenteComunitario"
                                        valor={agenteComunitario}
                                        setValor={setAgenteComunitario}
                                        placeholder="Digite o nome do agente comunitário..."
                                    />
                                </>
                            )}

                            {/* Unidade para Jessika */}
                            {documentoSelecionado === "PREPARO_DOUTORA_JESSIKA_PSIQUIATRA" && (
                                <InputSelect
                                    icone={<AiOutlineSelect />}
                                    id="unidadeCliente"
                                    label="Unidade de atendimento"
                                    nome="unidadeCliente"
                                    setValor={setLocalDeAtendimento}
                                    valor={localDeAtendimento}
                                    opcoes={opcoesUnidadesDoCliente}
                                />
                            )}

                            {/* Unidade para Jessika */}
                            {documentoSelecionado === "ETIQUETA_ESPIROMETRIA" && (
                                <InputSelect
                                    icone={<AiOutlineSelect />}
                                    id="unidadeCliente"
                                    label="Unidade de atendimento"
                                    nome="unidadeCliente"
                                    setValor={setLocalDeAtendimento}
                                    valor={localDeAtendimento}
                                    opcoes={opcoesUnidadesDoCliente}
                                />
                            )}


                            {/* Campos das etiquetas: Hector, Antonely e Adriana */}
                            {documentoExigeDataEHora && (
                                <>
                                    <InputSelect
                                        icone={<AiOutlineSelect />}
                                        id="unidadeCliente"
                                        label="Local de atendimento"
                                        nome="unidadeCliente"
                                        setValor={setLocalDeAtendimento}
                                        valor={localDeAtendimento}
                                        opcoes={opcoesUnidadesDoCliente}
                                    />

                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="dataDaConsulta" className="font-semibold">
                                            Data da consulta
                                        </label>

                                        <input
                                            type="text"
                                            id="dataDaConsulta"
                                            value={dataDaConsulta}
                                            onChange={(e) => setDataDaConsulta(formatarData(e.target.value))}
                                            placeholder="DD/MM/AAAA"
                                            maxLength={10}
                                            inputMode="numeric"
                                            className="border border-verde rounded-lg p-2"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="horarioDaConsulta" className="font-semibold">
                                            Horário da consulta
                                        </label>

                                        <input
                                            type="time"
                                            id="horarioDaConsulta"
                                            value={horarioDaConsulta}
                                            onChange={(e) => setHorarioDaConsulta(e.target.value)}
                                            className="border border-verde rounded-lg p-2"
                                        />
                                    </div>
                                </>
                            )}

                            {
                                documentoSelecionado != "PROTOCOLO_AGENDAMENTO_HOSPITAL_DO_OLHO" && documentoSelecionado != "SOLICITACAO_DE_RETORNO" && (
                                    <>
                                        {/* Quantidade */}
                                        <InputTexto
                                            label="Quantidade de etiquetas"
                                            id="quantidadeDeEtiquetas"
                                            nome="quantidadeDeEtiquetas"
                                            valor={quantidadeDeEtiquetas}
                                            setValor={setQuantidadeDeEtiquetas}
                                            icone={<BsCardText />}
                                            placeholder="Digite a quantidade de etiquetas..."
                                        />
                                    </>
                                )
                            }

                            {
                                documentoSelecionado === 'PREPARO_ULTRASSOM_RIBEIRO' && (
                                    <>
                                        {/* Local */}
                                        <InputSelect
                                            icone={<AiOutlineSelect />}
                                            id="unidadeCliente"
                                            label="Local de atendimento"
                                            nome="unidadeCliente"
                                            setValor={setLocalDeAtendimento}
                                            valor={localDeAtendimento}
                                            opcoes={opcoesUnidadesDoCliente}
                                        />
                                        {/* Tipo de Ultrassom */}
                                        <InputSelect
                                            icone={<AiOutlineSelect />}
                                            id="procedimentoSelecionado"
                                            label="Tipo de ultrassom"
                                            nome="procedimentoSelecionado"
                                            valor={procedimentoSelecionado}
                                            setValor={(valor) => {
                                                console.log("ID selecionado:", valor)
                                                setProcedimentoSelecionado(String(valor))
                                            }}
                                            opcoes={opcoesProcedimentosRibeiro}
                                        />
                                    </>
                                )
                            }



                            {/* Ações */}
                            <div className="flex items-center gap-3 ml-auto mt-3">

                                <button
                                    type="button"
                                    onClick={limparFormularioDocumento}
                                    className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600"
                                >
                                    <AiOutlineClear className="text-2xl" />
                                    Limpar
                                </button>

                                <button
                                    type="button"
                                    onClick={salvarDocumento}
                                    className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde"
                                >
                                    <HiSaveAs className="text-2xl" />
                                    Salvar
                                </button>

                            </div>
                        </form>
                    </div>

                    {/* Visualização PDF */}
                    <div className="w-full h-[600px] border border-verde rounded-xl overflow-hidden">
                        <VisualizadorPDF documento={documentoParaVisualizar} />
                    </div>
                </div>
            </Dialog>
        </Template>
    )
}