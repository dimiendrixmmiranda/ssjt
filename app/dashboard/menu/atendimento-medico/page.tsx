'use client'
import { FaCalendarAlt, FaCheck, FaClipboardList, FaEye, FaPlay, FaPlus, FaTimes, FaUserAlt, FaUserFriends } from "react-icons/fa";
import Template from "../Template";
import { FaUserDoctor } from "react-icons/fa6";
import { MdDriveFileRenameOutline, MdEditDocument, MdOutlineHealthAndSafety } from "react-icons/md";
import { RiChatHistoryLine, RiExpandHeightFill } from "react-icons/ri";
import { TiDocumentText } from "react-icons/ti";
import { IoDocumentTextOutline } from "react-icons/io5";
import { GiHealthCapsule } from "react-icons/gi";
import { useEffect, useState } from "react";
import { Especialidade, Local, Procedimento } from "@/generated/prisma/client";
import { useEspecialidades } from "@/hooks/useEspecialidades";
import { useProcedimentos } from "@/hooks/useProcedimentos";
import { VscSaveAs } from "react-icons/vsc";
import { usePacientes } from "@/hooks/usePacientes";
import { InputText } from "primereact/inputtext";
import InputTexto from "@/components/inputs/InputTexto";
import { IoIosArrowForward } from "react-icons/io";
import { TbPoint } from "react-icons/tb";
import { tr } from "date-fns/locale";
import { usePrestadores } from "@/hooks/usePrestadores";
import { UsuarioLogado } from "@/interface/UsuarioLogado";
import { useRouter } from "next/navigation";
import { useLocais } from "@/hooks/useListaDeLocais";
import InputSelect from "@/components/inputs/InputSelect";
import { AiOutlineSelect } from "react-icons/ai";
import { opcoesCategoriaDaConsulta, opcoesSituacaoDeEncaminhamento } from "@/constants/dados";
import { SituacaoDeEncaminhamento } from "@/generated/prisma/enums"
import DocumentoRequisicaoProcedimentos from "@/components/pdf/requisicoes/procedimentos/DocumentoRequisicaoDeProcedimentos";
import DocumentoRequisicaoConsultas from "@/components/pdf/requisicoes/consultas/DocumentoRequisicaoDeConsultas";
import { gerarCodigoDeBarras } from "@/utils/gerarCodigoDeBarras";
import { pdf } from "@react-pdf/renderer";
import { PDFDocument } from "pdf-lib";

interface EspecialidadeSelecionada {
    especialidade: Especialidade
    situacao: SituacaoDeEncaminhamento
    categoria: "NORMAL" | "TFD"
    tipoDeConsulta: "PRIMEIRA_CONSULTA" | "RETORNO" | null
}
interface ProcedimentoSelecionado {
    procedimento: Procedimento
    situacao: SituacaoDeEncaminhamento
}

const opcoesTipoDeConsulta = [
    {
        valor: "",
        label: "Selecione"
    },
    {
        valor: "PRIMEIRA_CONSULTA",
        label: "Primeira consulta"
    },
    {
        valor: "RETORNO",
        label: "Retorno"
    }
]

export default function Page() {
    const { especialidades } = useEspecialidades()
    const { procedimentos } = useProcedimentos()
    const { pacientes } = usePacientes()
    const { prestadores } = usePrestadores()
    const { locais } = useLocais()
    const router = useRouter()

    const [localSelecionado, setLocalSelecionado] = useState<Local | null>(null)
    useEffect(() => {
        if (locais.length === 0) return

        const postoCentral = locais.find(
            local => local.id === 1
        )

        setLocalSelecionado(postoCentral ?? null)
    }, [locais])

    const [especialidadeParaAdicionar, setEspecialidadeParaAdicionar] = useState<Especialidade | null>(null)
    const [situacaoDeEncaminhamentoConsulta, setSituacaoDeEncaminhamentoConsulta] = useState("NORMAL")
    const [especialidadesSelecionadas, setEspecialidadesSelecionadas] = useState<EspecialidadeSelecionada[]>([])
    const [categoriaDaConsulta, setCategoriaDaConsulta] = useState<"NORMAL" | "TFD" | "">("")
    const [tipoDeConsulta, setTipoDeConsulta] = useState<"PRIMEIRA_CONSULTA" | "RETORNO" | "">("")

    const [procedimentoParaAdicionar, setProcedimentoParaAdicionar] = useState<Procedimento | null>(null)
    const [situacaoDeEncaminhamentoProcedimento, setSituacaoDeEncaminhamentoProcedimento] = useState("NORMAL")
    const [procedimentosSelecionados, setProcedimentosSelecionados] = useState<ProcedimentoSelecionado[]>([])

    const [usuarioLogado, setUsuarioLogado] = useState<UsuarioLogado | null>(null)
    const [carregandoUsuario, setCarregandoUsuario] = useState(true)
    const [buscaEspecialidade, setBuscaEspecialidade] = useState("")

    const [buscaProcedimento, setBuscaProcedimento] = useState("")

    const [botaoAreaDaConsultaAtiva, setBotaoAreaDaConsultaAtiva] = useState<"QUEIXAS" | 'EXAME_FISICO' | 'DIAGNOSTICO' | 'HISTORICO'>('QUEIXAS')
    const [queixas, setQueixas] = useState("")
    const [exameFisico, setExameFisico] = useState("")
    const [diagnostico, setDiagnostico] = useState("")
    const [CID, setCID] = useState("")
    const [tipoDeAtendimento, setTipoDeAtendimento] = useState<"TODOS" | 'CONSULTA' | 'PROCEDIMENTO' | 'CIRURGIA-TFD'>('TODOS')

    const [pacienteSelecionado, setPacienteSelecionado] = useState<(typeof pacientes)[number] | null>(null)
    const [consultaId, setConsultaId] = useState<number | null>(null)
    const [salvandoAtendimento, setSalvandoAtendimento] = useState(false)
    const [erroAtendimento, setErroAtendimento] = useState("")

    const [urlRequisicoes, setUrlRequisicoes] = useState<string[]>([])
    const [gerandoRequisicao, setGerandoRequisicao] = useState(false)
    const [urlRequisicao, setUrlRequisicao] = useState<string | null>(null)

    const prestadorSelecionado = prestadores.find(prestador => prestador.email === usuarioLogado?.email)


    useEffect(() => {
        let ativo = true

        async function buscarUsuarioLogado() {
            try {
                const resposta = await fetch("/api/usuario-logado")

                if (!resposta.ok) {
                    router.replace("/")
                    return
                }

                const dados = await resposta.json()

                if (!dados.usuario) {
                    router.replace("/")
                    return
                }

                if (ativo) {
                    setUsuarioLogado(dados.usuario)
                }

            } catch (erro) {
                console.error("Erro ao buscar usuário logado:", erro)
                router.replace("/")
            } finally {
                if (ativo) {
                    setCarregandoUsuario(false)
                }
            }
        }

        buscarUsuarioLogado()

        return () => {
            ativo = false
        }
    }, [router])


    const especialidadesFiltradas = especialidades.filter(especialidade =>
        especialidade.nome.toLowerCase().includes(buscaEspecialidade.toLowerCase()) &&
        !especialidadesSelecionadas.some(
            item => item.especialidade.id === especialidade.id
        )
    )

    const procedimentosFiltrados = procedimentos.filter(procedimento =>
        procedimento.nome.toLowerCase().includes(buscaProcedimento.toLowerCase()) &&
        !procedimentosSelecionados.some(
            item => item.procedimento.id === procedimento.id
        )
    )

    const handleAlterarTipoDeAtendimento = (tipo: "TODOS" | "CONSULTA" | "PROCEDIMENTO" | "CIRURGIA-TFD") => {
        setTipoDeAtendimento(tipo)
    }

    async function handleIniciarAtendimento(pacienteId: number) {
        try {
            setErroAtendimento("")

            if (!prestadorSelecionado) {
                throw new Error("Não foi possível identificar o cadastro do médico.")
            }

            if (!localSelecionado) {
                throw new Error("Nenhum local de atendimento foi selecionado.")
            }

            const resposta = await fetch("/api/consultas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    pacienteId,
                    prestadorId: prestadorSelecionado.id,
                    localId: localSelecionado.id,
                    tipoDeConsulta: "PRIMEIRA_CONSULTA"
                })
            })

            const dados = await resposta.json()

            if (!resposta.ok) {
                throw new Error(dados.erro || "Não foi possível iniciar o atendimento.")
            }

            setPacienteSelecionado(
                pacientes.find(p => p.id === pacienteId) ?? null
            )

            setConsultaId(dados.consulta.id)

            setQueixas("")
            setExameFisico("")
            setDiagnostico("")
            setCID("")
            setEspecialidadesSelecionadas([])
            setProcedimentosSelecionados([])

        } catch (erro) {
            setErroAtendimento(
                erro instanceof Error
                    ? erro.message
                    : "Erro ao iniciar atendimento."
            )
        }
    }

    async function handleSalvarAtendimento() {
        if (!consultaId) {
            setErroAtendimento("Nenhuma consulta foi iniciada.")
            return
        }

        // Abre a guia imediatamente, durante o clique do usuário.
        const novaAba = window.open("about:blank", "_blank")

        if (novaAba) {
            novaAba.document.write("<p>Gerando requisições...</p>")
        }

        try {
            setSalvandoAtendimento(true)
            setErroAtendimento("")
            setGerandoRequisicao(false)
            setUrlRequisicao(null)

            const resposta = await fetch(`/api/consultas/${consultaId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    queixas,
                    exameFisico,
                    diagnostico,
                    cid: CID,
                    status: "FINALIZADA",

                    especialidades: especialidadesSelecionadas.map(item => ({
                        especialidadeId: item.especialidade.id,
                        situacao: item.situacao,
                        categoria: item.categoria,
                        tipoDeConsulta: item.tipoDeConsulta
                    })),

                    procedimentos: procedimentosSelecionados.map(item => ({
                        procedimentoId: item.procedimento.id,
                        situacao: item.situacao
                    }))
                })
            })

            const dados = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    dados.erro || "Não foi possível salvar o atendimento."
                )
            }

            const encaminhamentos = dados.encaminhamentos ?? []

            console.log("Consulta retornada:", dados.consulta)
            console.log("Encaminhamentos recebidos:", encaminhamentos)

            encaminhamentos.forEach((encaminhamento: any) => {
                console.log("Encaminhamento:", encaminhamento.id)
                console.log("Paciente:", encaminhamento.paciente)
                console.log("Unidade:", encaminhamento.unidadeDeOrigem)
                console.log("Médico:", encaminhamento.medicoSolicitante)
                console.log("Procedimento:", encaminhamento.procedimento)
                console.log("Especialidade:", encaminhamento.especialidadeEncaminhada)
            })
            if (encaminhamentos.length > 0) {
                setGerandoRequisicao(true)

                const blob = await gerarPdfUnico(encaminhamentos)

                console.log("PDF gerado:", blob)
                console.log("Tamanho do PDF:", blob.size)

                if (blob.size === 0) {
                    throw new Error("O PDF foi gerado vazio.")
                }

                const url = URL.createObjectURL(blob)

                setUrlRequisicao(url)

                if (novaAba && !novaAba.closed) {
                    novaAba.location.href = url
                }
            } else {
                novaAba?.close()

                console.log("Nenhum encaminhamento foi retornado pela API.")
            }

            // Limpa os campos
            setConsultaId(null)
            setPacienteSelecionado(null)
            setQueixas("")
            setExameFisico("")
            setDiagnostico("")
            setCID("")
            setEspecialidadesSelecionadas([])
            setProcedimentosSelecionados([])

            alert(
                encaminhamentos.length > 0
                    ? "Atendimento salvo e requisições geradas com sucesso!"
                    : "Atendimento salvo com sucesso! Nenhuma requisição foi gerada."
            )

        } catch (erro) {
            console.error("Erro ao salvar atendimento ou gerar PDF:", erro)

            novaAba?.close()

            setErroAtendimento(
                erro instanceof Error
                    ? erro.message
                    : "Erro ao salvar atendimento."
            )
        } finally {
            setSalvandoAtendimento(false)
            setGerandoRequisicao(false)
        }
    }

    function handleCancelarAtendimento() {
        setPacienteSelecionado(null)
        setConsultaId(null)
        setErroAtendimento("")
    }

    function handleAdicionarEspecialidade() {
        if (!especialidadeParaAdicionar) {
            alert("Selecione uma especialidade.")
            return
        }

        if (!categoriaDaConsulta) {
            alert("Selecione a categoria do encaminhamento: NORMAL ou TFD.")
            return
        }

        if (categoriaDaConsulta === "NORMAL" && !tipoDeConsulta) {
            alert("Selecione se o encaminhamento é para primeira consulta ou retorno.")
            return
        }

        const jaAdicionada = especialidadesSelecionadas.some(
            item => item.especialidade.id === especialidadeParaAdicionar.id
        )

        if (jaAdicionada) {
            alert("Essa especialidade já foi adicionada.")
            return
        }

        setEspecialidadesSelecionadas(prev => [
            ...prev,
            {
                especialidade: especialidadeParaAdicionar,
                situacao: situacaoDeEncaminhamentoConsulta as SituacaoDeEncaminhamento,
                categoria: categoriaDaConsulta,
                tipoDeConsulta: categoriaDaConsulta === "NORMAL"
                    ? tipoDeConsulta as "PRIMEIRA_CONSULTA" | "RETORNO"
                    : null
            }
        ])

        setEspecialidadeParaAdicionar(null)
        setSituacaoDeEncaminhamentoConsulta("NORMAL")
        setCategoriaDaConsulta("")
        setTipoDeConsulta("")
        setBuscaEspecialidade("")
    }

    function handleAdicionarProcedimento() {
        if (!procedimentoParaAdicionar) {
            alert("Selecione um procedimento.")
            return
        }

        const jaAdicionado = procedimentosSelecionados.some(
            item => item.procedimento.id === procedimentoParaAdicionar.id
        )

        if (jaAdicionado) {
            alert("Esse procedimento já foi adicionado.")
            return
        }

        setProcedimentosSelecionados(prev => [
            ...prev,
            {
                procedimento: procedimentoParaAdicionar,
                situacao: situacaoDeEncaminhamentoProcedimento as SituacaoDeEncaminhamento
            }
        ])

        setProcedimentoParaAdicionar(null)
        setSituacaoDeEncaminhamentoProcedimento("NORMAL")
        setBuscaProcedimento("")
    }

    const gerarRequisicaoExames = async (encaminhamento: any) => {
        const codigoDeBarras = gerarCodigoDeBarras(
            String(encaminhamento.id)
        )

        let documento

        if (encaminhamento.tipo === "PROCEDIMENTO") {
            documento = (
                <DocumentoRequisicaoProcedimentos
                    encaminhamento={encaminhamento}
                    codigoDeBarras={codigoDeBarras}
                />
            )
        } else if (encaminhamento.tipo === "CONSULTA") {
            documento = (
                <DocumentoRequisicaoConsultas
                    encaminhamento={encaminhamento}
                    codigoDeBarras={codigoDeBarras}
                />
            )
        } else {
            throw new Error("Tipo de encaminhamento inválido.")
        }

        const blob = await pdf(documento).toBlob()

        return URL.createObjectURL(blob)
    }

    async function gerarPdfUnico(encaminhamentos: any[]) {
        const pdfFinal = await PDFDocument.create()

        console.log("Iniciando geração de PDFs:", encaminhamentos.length)

        for (const encaminhamento of encaminhamentos) {
            console.log("Gerando encaminhamento:", encaminhamento)

            const codigoDeBarras = gerarCodigoDeBarras(
                String(encaminhamento.id)
            )

            let documento

            if (encaminhamento.tipo === "PROCEDIMENTO") {
                documento = (
                    <DocumentoRequisicaoProcedimentos
                        encaminhamento={encaminhamento}
                        codigoDeBarras={codigoDeBarras}
                    />
                )
            } else if (encaminhamento.tipo === "CONSULTA") {
                documento = (
                    <DocumentoRequisicaoConsultas
                        encaminhamento={encaminhamento}
                        codigoDeBarras={codigoDeBarras}
                    />
                )
            } else {
                console.warn(
                    "Tipo de encaminhamento ignorado:",
                    encaminhamento.tipo
                )
                continue
            }

            const blob = await pdf(documento).toBlob()

            console.log("PDF individual:", blob.size, "bytes")

            const pdfIndividual = await PDFDocument.load(
                await blob.arrayBuffer()
            )

            const paginas = await pdfFinal.copyPages(
                pdfIndividual,
                pdfIndividual.getPageIndices()
            )

            paginas.forEach(pagina => pdfFinal.addPage(pagina))
        }

        if (pdfFinal.getPageCount() === 0) {
            throw new Error("Nenhuma página foi adicionada ao PDF final.")
        }

        const bytes = await pdfFinal.save()

        console.log("Total de páginas do PDF:", pdfFinal.getPageCount())

        const arrayBuffer = new ArrayBuffer(bytes.byteLength)
        new Uint8Array(arrayBuffer).set(bytes)

        return new Blob([arrayBuffer], {
            type: "application/pdf"
        })

    }


    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4 h-full mb-10">
                <div className="p-4 flex flex-col gap-4 row-span-2">
                    <div className="flex items-center justify-between gap-6">
                        <div className="flex items-center my-auto gap-2 text-verde-escuro">
                            <FaUserDoctor className="text-5xl" />
                            <div className="flex flex-col">
                                <h3 className="text-3xl font-bold">Atendimento Médico</h3>
                                <p className="-mt-1">Realização de atendimentos, consulte e registre informações do paciente</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 border border-verde-escuro rounded-lg p-4">
                    <div className="flex justify-between">
                        <div className="flex items-center gap-2 font-bold">
                            <FaUserFriends className="text-3xl" />
                            <h4 className="text-2xl">Pacientes do Período de Atendimento</h4>
                        </div>
                        <div>
                            <p><b>Período:</b> Manhã</p>
                        </div>
                    </div>
                    <div className="w-full max-w-full overflow-x-auto border border-verde-escuro rounded-xl">
                        <ul className="grid grid-cols-[40px_1fr_200px_200px_130px_140px_240px] min-w-[1500px] bg-verde/20 p-2 rounded-t-xl">
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>#</p>
                            </li>
                            <li className="text-lg font-bold">
                                <p>Paciente</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Data de Nascimento</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Horário de Chegada</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Pré-Consulta</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Status</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Ações</p>
                            </li>
                        </ul>
                        <ul className="mt-2 min-w-[1500px]">
                            {
                                pacientes.map(((paciente, i) => {
                                    return (
                                        <li key={i} className="px-2 transition-all duration-300 py-2 hover:bg-verde/10">
                                            <ul className="grid grid-cols-[40px_1fr_200px_200px_130px_140px_240px]">
                                                <li className="flex items-center relative">
                                                    <p className="pl-2">{i + 1}</p>
                                                </li>
                                                <li className="flex items-center">
                                                    <p>{paciente.nomeDoPaciente}</p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p>
                                                        {paciente.dataDeNascimento
                                                            ? new Date(
                                                                paciente.dataDeNascimento.toString().split("T")[0] + "T00:00:00"
                                                            ).toLocaleDateString("pt-BR")
                                                            : ""}
                                                    </p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p>08:40h</p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p className="border border-verde-escuro rounded-xl p-2 bg-verde/20 text-center">Pré-Consulta</p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p>Status</p>
                                                </li>
                                                <li className="flex justify-center items-center gap-4">
                                                    <button
                                                        type="button"
                                                        disabled={!prestadorSelecionado || !!consultaId}
                                                        onClick={() => handleIniciarAtendimento(paciente.id)}
                                                        className="flex items-center gap-1 px-4 py-2 bg-verde text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        <FaPlay />
                                                        <p>Atender</p>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={handleCancelarAtendimento}
                                                        className="flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 whitespace-nowrap"
                                                    >
                                                        <FaTimes />
                                                        <p>Cancelar</p>
                                                    </button>
                                                </li>
                                            </ul>
                                        </li>
                                    )
                                }))
                            }
                        </ul>
                    </div>
                </div>

                {/* Informações */}
                {
                    pacienteSelecionado ? (
                        <div className="flex flex-col gap-5">
                            <div className="grid grid-cols-2 gap-5">
                                <div className="flex items-center border border-verde-escuro p-4 rounded-xl gap-4">
                                    <div className="font-bold text-6xl p-8 rounded-full bg-verde-escuro/10 text-verde-escuro">
                                        <FaUserAlt />
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <h4 className="text-2xl font-bold line-clamp-1">{pacienteSelecionado?.nomeDoPaciente}</h4>
                                        <span ><b className="font-semibold">Nascimento:</b> 08/03/2001</span>
                                        <span ><b className="font-semibold">Idade:</b> 25 anos 9 meses 14 dias</span>
                                        <span ><b className="font-semibold">CPF:</b> {pacienteSelecionado?.CPF}</span>
                                    </div>
                                </div>
                                <div>
                                    <div className="rounded-lg overflow-hidden border border-verde-escuro h-full flex flex-col">
                                        <div className="bg-verde/20 p-2 flex items-center justify-between font-bold">
                                            <div className="flex items-center gap-2">
                                                <FaClipboardList />
                                                <h4>Pré-Consulta:</h4>
                                            </div>
                                            <div className="flex items-center gap-2 p-1 px-2 rounded-lg bg-verde/40">
                                                <FaCheck />
                                                <p>Realizado em 15/04/2026 ás 08:15</p>
                                            </div>
                                        </div>
                                        <div className="p-2 flex-1">
                                            <ul className="grid grid-cols-4 max-w-[500px] mx-auto">
                                                <li className="flex flex-col justify-center items-center relative">
                                                    <RiExpandHeightFill className="text-xl" />
                                                    <p>Altura</p>
                                                    <h5 className="text-xl font-bold">1,80m</h5>
                                                    <div className="w-[2px] h-full bg-verde absolute top-0 right-0" />
                                                </li>
                                                <li className="flex flex-col justify-center items-center relative">
                                                    <RiExpandHeightFill className="text-xl" />
                                                    <p>Altura</p>
                                                    <h5 className="text-xl font-bold">1,80m</h5>
                                                    <div className="w-[2px] h-full bg-verde absolute top-0 right-0" />
                                                </li>
                                                <li className="flex flex-col justify-center items-center relative">
                                                    <RiExpandHeightFill className="text-xl" />
                                                    <p>Altura</p>
                                                    <h5 className="text-xl font-bold">1,80m</h5>
                                                    <div className="w-[2px] h-full bg-verde absolute top-0 right-0" />
                                                </li>
                                                <li className="flex flex-col justify-center items-center">
                                                    <RiExpandHeightFill className="text-xl" />
                                                    <p>Altura</p>
                                                    <h5 className="text-xl font-bold">1,80m</h5>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="flex items-center p-1 justify-between border-t border-verde-escuro">
                                            <div className="flex items-center gap-1">
                                                <MdEditDocument />
                                                <span>Observações sobre a Pré-Consulta</span>
                                            </div>
                                            <div>
                                                <button className="flex items-center gap-1 bg-verde p-1 px-2 text-white font-semibold rounded-lg">
                                                    <FaEye />
                                                    <p>Visualizar</p>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5 ">
                                <div className="border border-verde-escuro rounded-xl p-2 flex flex-col gap-2">
                                    <div className="grid grid-cols-4 gap-2">
                                        <button
                                            className={`flex items-center justify-center py-2 rounded-t-lg gap-1 transition-all duration-300 ${botaoAreaDaConsultaAtiva === 'QUEIXAS'
                                                ? "bg-verde-escuro text-white"
                                                : "bg-verde/10 text-verde-escuro hover:bg-verde/20"
                                                }`}
                                            onClick={() => setBotaoAreaDaConsultaAtiva('QUEIXAS')}
                                        >
                                            <IoDocumentTextOutline />
                                            <p>Queixas</p>
                                        </button>

                                        <button
                                            className={`flex items-center justify-center py-2 rounded-t-lg gap-1 transition-all duration-300 ${botaoAreaDaConsultaAtiva === 'EXAME_FISICO'
                                                ? "bg-verde-escuro text-white"
                                                : "bg-verde/10 text-verde-escuro hover:bg-verde/20"
                                                }`}
                                            onClick={() => setBotaoAreaDaConsultaAtiva('EXAME_FISICO')}
                                        >
                                            <GiHealthCapsule />
                                            <p>Exame Físico</p>
                                        </button>

                                        <button
                                            className={`flex items-center justify-center py-2 rounded-t-lg gap-1 transition-all duration-300 ${botaoAreaDaConsultaAtiva === 'DIAGNOSTICO'
                                                ? "bg-verde-escuro text-white"
                                                : "bg-verde/10 text-verde-escuro hover:bg-verde/20"
                                                }`}
                                            onClick={() => setBotaoAreaDaConsultaAtiva('DIAGNOSTICO')}
                                        >
                                            <MdOutlineHealthAndSafety />
                                            <p>Diagnóstico</p>
                                        </button>

                                        <button
                                            className={`flex items-center justify-center py-2 rounded-t-lg gap-1 transition-all duration-300 ${botaoAreaDaConsultaAtiva === 'HISTORICO'
                                                ? "bg-verde-escuro text-white"
                                                : "bg-verde/10 text-verde-escuro hover:bg-verde/20"
                                                }`}
                                            onClick={() => setBotaoAreaDaConsultaAtiva('HISTORICO')}
                                        >
                                            <RiChatHistoryLine />
                                            <p>Histórico</p>
                                        </button>
                                    </div>
                                    <div className="h-[450px] overflow-y-scroll">
                                        {
                                            botaoAreaDaConsultaAtiva === 'QUEIXAS' && (
                                                <div className="p-2 h-full">
                                                    <div className="flex flex-col justify-center w-full gap-1 h-full">
                                                        <label htmlFor="queixas" className="">Informe as queixas do paciente:</label>
                                                        <textarea value={queixas} onChange={(e) => setQueixas(e.target.value)} name="queixas" id="queixas" className="border border-verde rounded-lg p-4 w-full h-full"></textarea>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        {
                                            botaoAreaDaConsultaAtiva === 'EXAME_FISICO' && (
                                                <div className="p-2 h-full">
                                                    <div className="flex flex-col justify-center w-full gap-1 h-full">
                                                        <label htmlFor="queixas" className="">Relatos do Exame Físico:</label>
                                                        <textarea value={exameFisico} onChange={(e) => setExameFisico(e.target.value)} name="exameFisico" id="exameFisico" className="border border-verde-escuro rounded-lg p-4 w-full h-full"></textarea>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        {
                                            botaoAreaDaConsultaAtiva === 'DIAGNOSTICO' && (
                                                <div className="p-2 h-full overflow-y-scroll flex flex-col gap-4">
                                                    <div>
                                                        <InputTexto
                                                            icone={<MdDriveFileRenameOutline />}
                                                            id="cid"
                                                            label="CID:"
                                                            nome="cid"
                                                            placeholder={`Informe o CID...`}
                                                            setValor={setCID}
                                                            valor={CID} />
                                                    </div>
                                                    <div className="flex flex-col justify-center w-full gap-1 h-full">
                                                        <label htmlFor="queixas" className="">Possível Diagnóstico:</label>
                                                        <textarea value={diagnostico} onChange={(e) => setDiagnostico(e.target.value)} name="diagnostico" id="diagnostico" className="border border-verde-escuro rounded-lg p-4 w-full h-full"></textarea>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        {
                                            botaoAreaDaConsultaAtiva === 'HISTORICO' && (
                                                <div className="p-2">
                                                    <div className="flex flex-col w-full">
                                                        <div className="flex items-center bg-verde-escuro font-bold text-white p-2 gap-2 rounded-t-lg">
                                                            <FaCalendarAlt className="text-xl" />
                                                            <h4 className="text-lg">Histórico de Consultas</h4>
                                                        </div>
                                                        <div>
                                                            <ul className="relative flex flex-col">
                                                                {/* Linha vertical que conecta todos os atendimentos */}
                                                                <div className="absolute left-[19px] top-6 bottom-6 w-[2px] bg-verde-escuro" />
                                                                {Array.from({ length: 3 }).map((_, i) => (
                                                                    <li key={i} className="p-2 flex gap-4 items-center relative">
                                                                        {/* Ponto da timeline */}
                                                                        <div className="w-6 shrink-0 flex justify-center z-10">
                                                                            <span className="w-3 h-3 rounded-full bg-verde-escuro ring-4 ring-white" />
                                                                        </div>
                                                                        {/* Informações do atendimento */}
                                                                        <div className="flex items-center gap-3 bg-verde/20 p-2 w-full rounded-lg">
                                                                            <div className="flex flex-col border-r-2 border-verde-escuro pr-2">
                                                                                <p className="font-bold">14/12/2026</p>
                                                                                <span className="text-sm text-center">10:02</span>
                                                                            </div>

                                                                            <div className="flex flex-col border-r-2 border-verde-escuro pr-2 flex-1">
                                                                                <p className="font-bold">Dr. Aurélio Filipaki</p>
                                                                                <span className="text-sm">Posto de Saúde Central</span>
                                                                            </div>
                                                                            <div>
                                                                                <p className="text-sm bg-verde text-white px-2 py-1 rounded-lg">
                                                                                    Clínico Geral
                                                                                </p>
                                                                            </div>
                                                                            <button className="flex items-center">
                                                                                <IoIosArrowForward className="text-lg" />
                                                                            </button>
                                                                        </div>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col gap-3 w-full">
                                                        <div className="flex items-center bg-verde-escuro font-bold text-white p-2 gap-2 rounded-t-lg">
                                                            <TiDocumentText className="text-xl" />
                                                            <h4 className="text-lg">Encaminhamentos</h4>
                                                        </div>
                                                        <div className="grid grid-cols-4 gap-2">
                                                            <button className={`border border-verde rounded-lg py-1 font-semibold`} onClick={() => handleAlterarTipoDeAtendimento("TODOS")}>
                                                                <p>Todos</p>
                                                            </button>
                                                            <button className={`border border-verde rounded-lg py-1 font-semibold`} onClick={() => handleAlterarTipoDeAtendimento("CONSULTA")}>
                                                                <p>Consultas</p>
                                                            </button>
                                                            <button className={`border border-verde rounded-lg py-1 font-semibold`} onClick={() => handleAlterarTipoDeAtendimento("PROCEDIMENTO")}>
                                                                <p>Procedimentos</p>
                                                            </button>
                                                            <button className={`border border-verde rounded-lg py-1 font-semibold`} onClick={() => handleAlterarTipoDeAtendimento("CIRURGIA-TFD")}>
                                                                <p>Cirurgias</p>
                                                            </button>
                                                        </div>
                                                        <div className="w-full overflow-x-auto rounded-lg border border-verde/30">
                                                            <table className="w-full text-sm text-left">
                                                                <thead className="bg-verde/20 text-verde-escuro">
                                                                    <tr>
                                                                        <th className="px-4 py-3 font-bold">Especialidade/Procedimento</th>
                                                                        <th className="px-4 py-3 font-bold whitespace-nowrap">Médico Solicitante</th>
                                                                        <th className="px-4 py-3 font-bold text-center whitespace-nowrap">Data da Solicitação</th>
                                                                        <th className="px-4 py-3 font-bold text-center">Situação</th>
                                                                        <th className="px-4 py-3 font-bold text-center">Detalhes</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody className="divide-y divide-verde/20">
                                                                    {Array.from({ length: 3 }).map((_, i) => (
                                                                        <tr className="hover:bg-verde/5 transition-colors">
                                                                            <td className="px-4 py-3 font-semibold">
                                                                                Dermatologia
                                                                            </td>
                                                                            <td className="px-4 py-3">
                                                                                Aurélio Filipaki
                                                                            </td>
                                                                            <td className="px-4 py-3 text-center whitespace-nowrap">
                                                                                12/03/2026
                                                                            </td>
                                                                            <td className="px-4 py-3 text-center">
                                                                                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-lg font-semibold text-xs">
                                                                                    Aguardando
                                                                                </span>
                                                                            </td>
                                                                            <td className="px-4 py-3 text-center">
                                                                                <button className="text-verde-escuro hover:text-verde font-semibold inline-flex items-center gap-1">
                                                                                    Visualizar
                                                                                    <IoIosArrowForward />
                                                                                </button>
                                                                            </td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        }
                                    </div>
                                </div>
                                <div className="border border-verde-escuro rounded-xl p-2 flex flex-col gap-4">
                                    <div className="flex items-center gap-2 font-bold">
                                        <FaUserFriends className="text-3xl" />
                                        <h4 className="text-2xl">Consultas e Exames Encaminhados</h4>
                                    </div>
                                    <div className="flex flex-col gap-5 h-full justify-between">
                                        {/* ESPECIALIDADES */}
                                        <div className="grid grid-cols-[1fr_1fr] gap-3 items-end">

                                            {/* Busca de especialidade */}
                                            <div className="flex flex-col gap-1 relative">
                                                <label className="font-semibold text-zinc-700">
                                                    Consultas
                                                </label>

                                                <input
                                                    type="text"
                                                    value={
                                                        especialidadeParaAdicionar?.nome ??
                                                        buscaEspecialidade
                                                    }
                                                    onChange={e => {
                                                        setEspecialidadeParaAdicionar(null)
                                                        setCategoriaDaConsulta("")
                                                        setTipoDeConsulta("")
                                                        setBuscaEspecialidade(e.target.value)
                                                    }}
                                                    placeholder="Digite o nome da especialidade..."
                                                    autoComplete="off"
                                                    className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                                                />

                                                {buscaEspecialidade.trim() !== "" &&
                                                    !especialidadeParaAdicionar && (
                                                        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg overflow-hidden">
                                                            {especialidadesFiltradas.length > 0 ? (
                                                                especialidadesFiltradas.map(especialidade => (
                                                                    <button
                                                                        type="button"
                                                                        key={especialidade.id}
                                                                        onClick={() => {
                                                                            setEspecialidadeParaAdicionar(especialidade)
                                                                            setCategoriaDaConsulta("")
                                                                            setTipoDeConsulta("")
                                                                            setBuscaEspecialidade("")
                                                                        }}
                                                                        className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-zinc-100"
                                                                    >
                                                                        {especialidade.nome}
                                                                    </button>
                                                                ))
                                                            ) : (
                                                                <div className="px-4 py-3 text-sm text-zinc-500">
                                                                    Nenhuma especialidade encontrada.
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}
                                            </div>

                                            {/* Categoria */}
                                            <div className="flex flex-col gap-1">
                                                <InputSelect
                                                    icone={<AiOutlineSelect />}
                                                    id="categoriaDaConsulta"
                                                    label="Categoria"
                                                    nome="categoriaDaConsulta"
                                                    setValor={(valor) => {
                                                        setCategoriaDaConsulta(valor as "NORMAL" | "TFD")
                                                        setTipoDeConsulta("")
                                                    }}
                                                    valor={categoriaDaConsulta}
                                                    opcoes={opcoesCategoriaDaConsulta.filter(opcao =>
                                                        opcao.valor === null ||
                                                        especialidadeParaAdicionar?.categoria.includes(
                                                            opcao.valor as "NORMAL" | "TFD"
                                                        )
                                                    )}
                                                />
                                            </div>

                                            {/* Tipo de consulta */}
                                            <div className="flex flex-col gap-1">
                                                {categoriaDaConsulta === "NORMAL" ? (
                                                    <InputSelect
                                                        icone={<AiOutlineSelect />}
                                                        id="tipoDeConsulta"
                                                        label="Tipo de consulta"
                                                        nome="tipoDeConsulta"
                                                        setValor={valor =>
                                                            setTipoDeConsulta(
                                                                valor as "PRIMEIRA_CONSULTA" | "RETORNO"
                                                            )
                                                        }
                                                        valor={tipoDeConsulta}
                                                        opcoes={opcoesTipoDeConsulta}
                                                    />
                                                ) : (
                                                    <>
                                                        <label className="font-semibold text-zinc-700">
                                                            Tipo de consulta
                                                        </label>
                                                        <div className="border rounded-lg px-3 py-2 text-zinc-400 bg-zinc-100">
                                                            Não se aplica
                                                        </div>
                                                    </>
                                                )}
                                            </div>

                                            {/* Situação */}
                                            <div className="flex flex-col gap-1">
                                                <InputSelect
                                                    icone={<AiOutlineSelect />}
                                                    id="situacao"
                                                    label="Prioridade"
                                                    nome="situacao"
                                                    setValor={setSituacaoDeEncaminhamentoConsulta}
                                                    valor={situacaoDeEncaminhamentoConsulta}
                                                    opcoes={opcoesSituacaoDeEncaminhamento}
                                                />
                                            </div>

                                            {/* Adicionar */}
                                            <div className="col-span-2">
                                                <button
                                                    type="button"
                                                    onClick={handleAdicionarEspecialidade}
                                                    disabled={!especialidadeParaAdicionar}
                                                    className="flex items-center justify-center gap-2 border border-verde px-2 h-[40px] w-full rounded-lg hover:bg-verde hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                                                >
                                                    <FaPlus />
                                                    <p>Adicionar</p>
                                                </button>
                                            </div>

                                            {/* Especialidades adicionadas */}
                                            {especialidadesSelecionadas.length > 0 && (
                                                <div className="mt-4 border border-green-200 rounded-lg overflow-hidden col-span-2">

                                                    <div className="bg-green-100 px-3 py-2">
                                                        <span className="text-sm font-semibold text-green-800">
                                                            Especialidades adicionadas ({especialidadesSelecionadas.length})
                                                        </span>
                                                    </div>

                                                    <div className="divide-y divide-green-100">
                                                        {especialidadesSelecionadas.map((item) => (
                                                            <div
                                                                key={item.especialidade.id}
                                                                className="flex items-center justify-between gap-3 p-3"
                                                            >
                                                                <div className="flex flex-col min-w-0">
                                                                    <span className="text-sm font-semibold text-green-900">
                                                                        {item.especialidade.nome}
                                                                    </span>

                                                                    <span className="text-xs text-zinc-500 mt-1">
                                                                        Encaminhamento para especialidade
                                                                    </span>

                                                                    <span className="text-xs text-zinc-500">
                                                                        Categoria: {item.categoria}
                                                                        {item.tipoDeConsulta && (
                                                                            <>
                                                                                {" | "}
                                                                                {item.tipoDeConsulta === "PRIMEIRA_CONSULTA"
                                                                                    ? "Primeira consulta"
                                                                                    : "Retorno"}
                                                                            </>
                                                                        )}
                                                                    </span>
                                                                </div>

                                                                <div className="flex items-center gap-3 shrink-0">
                                                                    <span
                                                                        className={`text-xs font-semibold px-3 py-1 rounded-lg ${item.situacao === "URGENTE"
                                                                            ? "bg-red-100 text-red-700"
                                                                            : item.situacao === "PRIORIDADE"
                                                                                ? "bg-orange-100 text-orange-700"
                                                                                : item.situacao === "POUCO_URGENTE"
                                                                                    ? "bg-yellow-100 text-yellow-700"
                                                                                    : "bg-green-100 text-green-700"
                                                                            }`}
                                                                    >
                                                                        {item.situacao.replaceAll("_", " ")}
                                                                    </span>

                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setEspecialidadesSelecionadas(prev =>
                                                                                prev.filter(
                                                                                    especialidade =>
                                                                                        especialidade.especialidade.id !==
                                                                                        item.especialidade.id
                                                                                )
                                                                            )
                                                                        }}
                                                                        className="text-red-600 hover:text-red-800 font-bold text-xl"
                                                                        title="Remover especialidade"
                                                                    >
                                                                        ×
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>


                                        {/* PROCEDIMENTOS */}
                                        <div className="flex flex-col gap-3">
                                            <h5 className="font-bold">
                                                Encaminho o paciente a realizar os seguintes procedimentos:
                                            </h5>

                                            <div className="grid grid-cols-[1fr_180px_100px] gap-4 items-end">

                                                {/* Busca de procedimento */}
                                                <div className="flex flex-col gap-1 relative">
                                                    <label className="font-semibold text-zinc-700">
                                                        Procedimentos e exames
                                                    </label>

                                                    <input
                                                        type="text"
                                                        value={
                                                            procedimentoParaAdicionar?.nome ??
                                                            buscaProcedimento
                                                        }
                                                        onChange={e => {
                                                            setProcedimentoParaAdicionar(null)
                                                            setBuscaProcedimento(e.target.value)
                                                        }}
                                                        placeholder="Digite o nome do procedimento..."
                                                        autoComplete="off"
                                                        className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                                                    />

                                                    {buscaProcedimento.trim() !== "" &&
                                                        !procedimentoParaAdicionar && (
                                                            <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg overflow-hidden">

                                                                {procedimentosFiltrados.length > 0 ? (
                                                                    procedimentosFiltrados.map(procedimento => (
                                                                        <button
                                                                            type="button"
                                                                            key={procedimento.id}
                                                                            onClick={() => {
                                                                                setProcedimentoParaAdicionar(procedimento)
                                                                                setBuscaProcedimento("")
                                                                            }}
                                                                            className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-zinc-100"
                                                                        >
                                                                            {procedimento.nome}
                                                                        </button>
                                                                    ))
                                                                ) : (
                                                                    <div className="px-4 py-3 text-sm text-zinc-500">
                                                                        Nenhum procedimento encontrado.
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )}
                                                </div>

                                                {/* Situação */}
                                                <div className="flex flex-col gap-1">
                                                    <InputSelect
                                                        icone={<AiOutlineSelect />}
                                                        id="situacaoProcedimento"
                                                        label="Situação"
                                                        nome="situacaoProcedimento"
                                                        setValor={setSituacaoDeEncaminhamentoProcedimento}
                                                        valor={situacaoDeEncaminhamentoProcedimento}
                                                        opcoes={opcoesSituacaoDeEncaminhamento}
                                                    />
                                                </div>

                                                {/* Adicionar */}
                                                <div>
                                                    <button
                                                        type="button"
                                                        onClick={handleAdicionarProcedimento}
                                                        disabled={!procedimentoParaAdicionar}
                                                        className="flex items-center justify-center gap-2 border border-verde px-2 h-[40px] w-full rounded-lg hover:bg-verde hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                                                    >
                                                        <FaPlus />
                                                        <p>Adicionar</p>
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Lista de procedimentos adicionados */}
                                            <div className="border border-verde/30 rounded-lg overflow-hidden">

                                                <div className="bg-verde/20 p-2 font-bold">
                                                    Procedimentos adicionados ({procedimentosSelecionados.length})
                                                </div>

                                                {procedimentosSelecionados.length > 0 ? (
                                                    <ul className="divide-y divide-verde/20">
                                                        {procedimentosSelecionados.map(item => (
                                                            <li
                                                                key={item.procedimento.id}
                                                                className="flex items-center justify-between gap-3 p-3"
                                                            >
                                                                <div className="flex flex-col">
                                                                    <span className="font-semibold">
                                                                        {item.procedimento.nome}
                                                                    </span>

                                                                    <span className="text-sm text-zinc-500">
                                                                        Encaminhamento para procedimento
                                                                    </span>
                                                                </div>

                                                                <div className="flex items-center gap-3">
                                                                    <span
                                                                        className={`px-3 py-1 rounded-lg text-xs font-bold ${item.situacao === "URGENTE"
                                                                            ? "bg-red-100 text-red-700"
                                                                            : item.situacao === "POUCO_URGENTE"
                                                                                ? "bg-orange-100 text-orange-700"
                                                                                : item.situacao === "PRIORIDADE"
                                                                                    ? "bg-yellow-100 text-yellow-700"
                                                                                    : "bg-green-100 text-green-700"
                                                                            }`}
                                                                    >
                                                                        {item.situacao.replaceAll("_", " ")}
                                                                    </span>

                                                                    <button
                                                                        type="button"
                                                                        title="Remover procedimento"
                                                                        onClick={() =>
                                                                            setProcedimentosSelecionados(prev =>
                                                                                prev.filter(
                                                                                    selecionado =>
                                                                                        selecionado.procedimento.id !==
                                                                                        item.procedimento.id
                                                                                )
                                                                            )
                                                                        }
                                                                        className="text-red-600 hover:text-red-800 font-bold"
                                                                    >
                                                                        <FaTimes />
                                                                    </button>
                                                                </div>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p className="text-center text-zinc-500 p-4">
                                                        Nenhum procedimento adicionado.
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Vai ser alterado */}
                                        {/* PROCEDIMENTOS LABORATORIAIS*/}
                                        {/* <div>
                                    <h5 className="font-bold">Encaminho o paciente a realizar os seguintes exames laboratoriais:</h5>
                                    <div className="flex flex-col gap-1 relative">
                                        <label className="font-semibold text-zinc-700">
                                            Procedimentos e exames
                                        </label>

                                        <input
                                            type="text"
                                            value={buscaProcedimento}
                                            onChange={e => setBuscaProcedimento(e.target.value)}
                                            placeholder="Digite o nome do procedimento..."
                                            autoComplete="off"
                                            className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                                        />

                                        {buscaProcedimento.trim() !== "" && (
                                            <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg overflow-hidden">

                                                {procedimentosFiltrados.length > 0 ? (
                                                    procedimentosFiltrados.map(procedimento => (
                                                        <button
                                                            type="button"
                                                            key={procedimento.id}
                                                            onClick={() => {
                                                                setProcedimentosSelecionados(prev => [
                                                                    ...prev,
                                                                    procedimento
                                                                ])
                                                                setBuscaProcedimento("")
                                                            }}
                                                            className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-zinc-100"
                                                        >
                                                            {procedimento.nome}
                                                        </button>
                                                    ))
                                                ) : (
                                                    <div className="px-4 py-3 text-sm text-zinc-500">
                                                        Nenhum procedimento encontrado.
                                                    </div>
                                                )}

                                            </div>
                                        )}
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {procedimentosSelecionados.map(procedimento => (
                                                <span key={procedimento.id} className="bg-green-50 text-green-800 border border-green-200 rounded-lg px-3 py-1.5 text-sm flex items-center gap-2">
                                                    {procedimento.nome}

                                                    <button
                                                        type="button"
                                                        onClick={() => setProcedimentosSelecionados(prev =>
                                                            prev.filter(item => item.id !== procedimento.id)
                                                        )}
                                                        className="font-bold"
                                                    >
                                                        ×
                                                    </button>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center border border-verde-escuro p-4 rounded-xl gap-4 h-full">
                            <h3 className="font-bold text-4xl text-center">Nenhum Paciente Selecionado</h3>
                        </div>
                    )
                }

                <div className="ml-auto flex items-center gap-4">
                    {urlRequisicao && (
                        <a
                            href={urlRequisicao}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-verde-escuro underline font-semibold p-2 px-6 rounded-lg border border-verde-escuro duration-300 transition-all hover:bg-verde-escuro hover:text-white"
                        >
                            Abrir PDF das requisições
                        </a>
                    )}

                    <button
                        type="button"
                        onClick={handleSalvarAtendimento}
                        disabled={!consultaId || salvandoAtendimento}
                        className="flex items-center gap-2 border border-verde-escuro px-4 py-2 rounded-lg text-xl font-bold duration-300 transition-all hover:bg-verde hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <VscSaveAs />
                        <p>{salvandoAtendimento ? "Salvando..." : "Salvar Atendimento"}</p>
                    </button>
                </div>

                {gerandoRequisicao && (
                    <p className="text-verde-escuro font-semibold">
                        Gerando PDF das requisições...
                    </p>
                )}
                {erroAtendimento && (
                    <p className="text-red-600 font-semibold">{erroAtendimento}</p>
                )}
            </div>
        </Template>
    )
}