'use client'
import { BsBuilding, BsCalendar2Date, BsCalendar2Week } from "react-icons/bs";
import Template from "../Template";
import { FaHandHoldingMedical, FaRegCalendarAlt, FaRegClock, FaRegTrashAlt, FaUser } from "react-icons/fa";
import { useState } from "react";
import { Dialog } from "primereact/dialog";
import { useLocais } from "@/hooks/useListaDeLocais";
import InputSelect from "@/components/inputs/InputSelect";
import { MdDriveFileRenameOutline, MdLocationOn, MdMedicalInformation, MdOutlineDoorFront, MdOutlineLocationCity } from "react-icons/md";
import { AgendamentoDePrestador, Local, PeriodoDeAtendimento, TipoDoPrestador } from "@/generated/prisma/browser";
import { AiOutlineClear } from "react-icons/ai";
import { HiSaveAs } from "react-icons/hi";
import { usePrestadores } from "@/hooks/usePrestadores";
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado";
import { useAgendamentoDePrestadores } from "@/hooks/useAgendamentoDePrestadores";
import { FiEdit } from "react-icons/fi";
import { RiExternalLinkFill } from "react-icons/ri";
import Calendario from "@/components/calendario/Calendario";
import { useUsuarios } from "@/hooks/useListaDeUsuarios";
import InputData from "@/components/inputs/InputData";
import { LinhaAgendaPDF } from "@/components/pdf/TabelaAgenda";
import { DocumentoAgenda } from "@/components/pdf/DocumentoAgenda";
import { CalendarioPeriodo } from "@/components/agenda/CalendarioPeriodo";
import { GiMagnifyingGlass } from "react-icons/gi";
import { Especialidade } from "@/generated/prisma/client";
import { useProcedimentos } from "@/hooks/useProcedimentos";
import { InputText } from "primereact/inputtext";
import InputTexto from "@/components/inputs/InputTexto";
import { useUsuarioLogadoContext } from "@/context/UsuarioLogadoContext";

export default function Page() {
    type AgendamentoDaAgenda = (typeof agendamentoDePrestadores)[number]

    const { usuarios } = useUsuarios()
    const { locais, carregandoLocais } = useLocais()
    const { prestadores, carregandoPrestadores } = usePrestadores()
    const { agendamentoDePrestadores, buscarAgendamentoDePrestadores } = useAgendamentoDePrestadores()
    const { procedimentos } = useProcedimentos()
    const { usuarioLogado, carregandoUsuario } = useUsuarioLogadoContext()

    console.log(usuarioLogado)

    const locaisNoMunicipio = locais.filter(local => local.atendimentoDentroOuForaDoMunicipio === 'DENTRO_DO_MUNICIPIO')

    const [dialogAgendaGeral, setDialogAgendaGeral] = useState(false)
    const [dialogAgenda, setDialogAgenda] = useState(false)
    const [dataSelecionada, setDataSelecionada] = useState<Date | null>(new Date())
    const [localSelecionado, setLocalSelecionado] = useState<Local | null>(null)
    const [unidadeDeAtendimento, setUnidadeDeAtendimento] = useState<Local | null>(null)

    const [tipoDePrestador, setTipoDePrestador] = useState<TipoDoPrestador>(TipoDoPrestador.MEDICO)
    const [buscarPrestador, setBuscarPrestador] = useState("")
    const [prestadorAtual, setPrestadorAtual] = useState<(typeof prestadores)[number] | null>(null)

    // Especialidade e procedimento selecionado para o agendamento
    const [especialidadeSelecionadaId, setEspecialidadeSelecionadaId] = useState<number | null>(null)
    const [procedimentosSelecionadosIds, setProcedimentosSelecionadosIds] = useState<number[]>([])
    const todosProcedimentosSelecionados = prestadorAtual
        ? prestadorAtual.procedimentos.length > 0 &&
        prestadorAtual.procedimentos.every((item) =>
            procedimentosSelecionadosIds.includes(item.procedimento.id)
        )
        : false;

    const [periodoDeAtendimento, setPeriodoDeAtendimento] = useState<PeriodoDeAtendimento>(PeriodoDeAtendimento.MANHA)
    const [salaDeAtendimento, setSalaDeAtendimento] = useState<number | null>(null)
    const [quantidadeDePacientes, setQuantidadeDePacientes] = useState('')

    const [dialogConfirmacao, setDialogConfirmacao] = useState(false)
    const [dialogResultado, setDialogResultado] = useState(false)

    const [tituloResultado, setTituloResultado] = useState("")
    const [mensagemResultado, setMensagemResultado] = useState("")

    const [carregandoCadastro, setCarregandoCadastro] = useState(false)
    const [periodoDeAtendimentoDoDiaSelecionado, setPeriodoDeAtendimentoDoDiaSelecionado] = useState<PeriodoDeAtendimento>(PeriodoDeAtendimento.MANHA)
    const [dialogAtualizarAgendamentoPrestador, setDialogAtualizarAgendamentoPrestador] = useState(false)

    const [agendamentoAtual, setAgendamentoAtual] = useState<AgendamentoDaAgenda | null>(null)

    // Edição
    const [editarData, setEditarData] = useState("")
    const [editarPeriodo, setEditarPeriodo] = useState<PeriodoDeAtendimento>(PeriodoDeAtendimento.MANHA)
    const [editarSala, setEditarSala] = useState<number | null>(null)
    const [carregandoEdicao, setCarregandoEdicao] = useState(false)
    const [editarProcedimentosSelecionadosIds, setEditarProcedimentosSelecionadosIds] = useState<number[]>([])
    const [editarEspecialidadeSelecionadaId, setEditarEspecialidadeSelecionadaId] =
        useState<number | null>(null)
    const [novaQuantidadeDePacientes, setNovaQuantidadeDePacientes] = useState('')


    const [dialogGerarPdfAgendaDePrestadores, setDialogGerarPdfAgendaDePrestadores] = useState(false)

    // Filtros
    const [dataDeInicio, setDataDeInicio] = useState("")
    const [dataDeFim, setDataDeFim] = useState("")

    // Excluir
    const [dialogConfirmarExclusao, setDialogConfirmarExclusao] = useState(false)
    const [agendamentoParaExcluir, setAgendamentoParaExcluir] = useState<number | null>(null)

    function confirmarExclusaoAgendamento(agendamentoId: number) {
        setAgendamentoParaExcluir(agendamentoId)
        setDialogConfirmarExclusao(true)
    }

    // Executa o cadastro após a confirmação

    async function cadastrarAgendamento() {
        try {
            setCarregandoCadastro(true)

            const resposta = await fetch("/api/criar-agendamento-de-prestadores", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    data: formatarDataISO(dataSelecionada!),

                    prestadorId: prestadorAtual!.id,
                    unidadeDeAtendimentoId: unidadeDeAtendimento!.id,
                    quantidadeDePacientes: quantidadeDePacientes,

                    periodo: periodoDeAtendimento,
                    salaNumero: salaDeAtendimento,

                    // Médico: envia a especialidade escolhida
                    especialidadeId:
                        prestadorAtual!.tipo === TipoDoPrestador.MEDICO
                            ? especialidadeSelecionadaId
                            : null,

                    // Prestador de serviços: envia os exames selecionados
                    procedimentosSelecionadosIds:
                        prestadorAtual!.tipo ===
                            TipoDoPrestador.PRESTADOR_DE_SERVICOS_MEDICOS
                            ? [...new Set(procedimentosSelecionadosIds)]
                            : [],
                }),
            })

            const resultado = await resposta.json()

            setDialogConfirmacao(false)

            if (!resposta.ok) {
                throw new Error(
                    resultado.mensagem ||
                    "Não foi possível cadastrar o agendamento."
                )
            }

            await buscarAgendamentoDePrestadores()

            setTituloResultado("Agendamento cadastrado!")
            setMensagemResultado(
                resultado.mensagem ||
                "O atendimento foi cadastrado com sucesso."
            )

            limparAtendimento()
            setSalaDeAtendimento(null)

            setDialogResultado(true)

        } catch (erro) {
            setDialogConfirmacao(false)

            setTituloResultado("Erro ao cadastrar")
            setMensagemResultado(
                erro instanceof Error
                    ? erro.message
                    : "Ocorreu um erro ao cadastrar o agendamento."
            )

            setDialogResultado(true)

        } finally {
            setCarregandoCadastro(false)
        }
    }

    async function atualizarAgendamento() {
        if (!agendamentoAtual) {
            setTituloResultado("Agendamento não selecionado")
            setMensagemResultado("Selecione um agendamento para atualizar.")
            setDialogResultado(true)
            return
        }

        if (!editarData) {
            setTituloResultado("Data não selecionada")
            setMensagemResultado("Selecione uma nova data para o atendimento.")
            setDialogResultado(true)
            return
        }

        if (!editarSala) {
            setTituloResultado("Sala não selecionada")
            setMensagemResultado("Selecione uma sala para o atendimento.")
            setDialogResultado(true)
            return
        }

        try {
            setCarregandoEdicao(true)

            const resposta = await fetch(
                `/api/criar-agendamento-de-prestadores/${agendamentoAtual.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        data: editarData,
                        periodo: editarPeriodo,
                        salaNumero: editarSala,
                        quantidadeDePacientes: novaQuantidadeDePacientes,
                        procedimentosSelecionadosIds:
                            agendamentoAtual.prestador.tipo ===
                                TipoDoPrestador.PRESTADOR_DE_SERVICOS_MEDICOS
                                ? editarProcedimentosSelecionadosIds
                                : [],
                    }),
                }
            )

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro ||
                    "Não foi possível atualizar o agendamento."
                )
            }

            // Atualiza a lista de agendamentos
            await buscarAgendamentoDePrestadores()

            // Atualiza a visualização da agenda
            setDataSelecionada(
                new Date(`${editarData}T12:00:00`)
            )

            setPeriodoDeAtendimentoDoDiaSelecionado(editarPeriodo)

            // Fecha o diálogo de edição
            setDialogAtualizarAgendamentoPrestador(false)
            setAgendamentoAtual(null)

            // Exibe o resultado
            setTituloResultado("Agendamento atualizado!")
            setMensagemResultado(
                resultado.mensagem ||
                "O agendamento foi atualizado com sucesso."
            )

            setDialogResultado(true)

        } catch (erro) {
            setTituloResultado("Erro ao atualizar")

            setMensagemResultado(
                erro instanceof Error
                    ? erro.message
                    : "Ocorreu um erro ao atualizar o agendamento."
            )

            setDialogResultado(true)

        } finally {
            setCarregandoEdicao(false)
        }
    }

    function selecionarPrestador(id: number) {
        const prestador = prestadores.find(
            (item) =>
                item.id === id &&
                item.ativo &&
                item.tipo === tipoDePrestador
        )

        if (!prestador) return

        setPrestadorAtual(prestador)
        setBuscarPrestador("")

        // Limpa a seleção anterior
        setEspecialidadeSelecionadaId(null)
        setProcedimentosSelecionadosIds([])
    }

    function removerPrestador() {
        setPrestadorAtual(null)
        setBuscarPrestador("")

        setEspecialidadeSelecionadaId(null)
        setProcedimentosSelecionadosIds([])
    }

    function limparAtendimento() {
        removerPrestador()
    }

    function selecionarProcedimento(procedimentoId: number) {
        setProcedimentosSelecionadosIds((selecionados) => {
            if (selecionados.includes(procedimentoId)) {
                return selecionados.filter(
                    (id) => id !== procedimentoId
                )
            }

            return [...selecionados, procedimentoId]
        })
    }

    function selecionarTodosProcedimentos() {
        if (!prestadorAtual) return;

        const todosIds = prestadorAtual.procedimentos.map(
            (item) => item.procedimento.id
        );

        if (todosProcedimentosSelecionados) {
            setProcedimentosSelecionadosIds([]);
        } else {
            setProcedimentosSelecionadosIds(todosIds);
        }
    }

    // Formata a data sem sofrer alteração de fuso horário
    // Formato ISO: YYYY-MM-DD (banco de dados e API)
    function formatarDataISO(data: Date): string {
        const ano = data.getFullYear()
        const mes = String(data.getMonth() + 1).padStart(2, "0")
        const dia = String(data.getDate()).padStart(2, "0")

        return `${ano}-${mes}-${dia}`
    }

    // Formato brasileiro: DD/MM/YYYY (exibição)
    function formatarDataBR(data: Date): string {
        const dia = String(data.getDate()).padStart(2, "0")
        const mes = String(data.getMonth() + 1).padStart(2, "0")
        const ano = data.getFullYear()

        return `${dia}/${mes}/${ano}`
    }

    // Valida os campos e abre a confirmação
    function handleSubmitAgendamento() {
        if (!dataSelecionada) {
            setTituloResultado("Data não selecionada")
            setMensagemResultado("Selecione uma data para o atendimento.")
            setDialogResultado(true)
            return
        }

        if (!prestadorAtual) {
            setTituloResultado("Prestador não selecionado")
            setMensagemResultado("Selecione um médico ou prestador de serviços médicos.")
            setDialogResultado(true)
            return
        }
        if (
            prestadorAtual.tipo === TipoDoPrestador.MEDICO &&
            especialidadeSelecionadaId === null
        ) {
            setTituloResultado("Especialidade não selecionada")
            setMensagemResultado(
                "Selecione a especialidade que será atendida neste dia."
            )
            setDialogResultado(true)
            return
        }

        if (
            prestadorAtual.tipo ===
            TipoDoPrestador.PRESTADOR_DE_SERVICOS_MEDICOS &&
            procedimentosSelecionadosIds.length === 0
        ) {
            setTituloResultado("Exame não selecionado")
            setMensagemResultado(
                "Selecione pelo menos um exame que será realizado neste dia."
            )
            setDialogResultado(true)
            return
        }

        if (!unidadeDeAtendimento) {
            setTituloResultado("Unidade não selecionada")
            setMensagemResultado("Selecione uma unidade de atendimento.")
            setDialogResultado(true)
            return
        }

        if (!salaDeAtendimento) {
            setTituloResultado("Sala não selecionada")
            setMensagemResultado("Selecione uma sala para o atendimento.")
            setDialogResultado(true)
            return
        }

        setDialogConfirmacao(true)
    }

    // Cancelamento da confirmação
    function cancelarCadastro() {
        setDialogConfirmacao(false)

        setTituloResultado("Cadastro cancelado")
        setMensagemResultado("O cadastro do agendamento foi cancelado.")

        setDialogResultado(true)
    }

    function formatarDataPersonalizado(data: string | Date): string {
        const dataFormatada = new Date(data)

        return `dia ${new Intl.DateTimeFormat("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        }).format(dataFormatada)}, ${new Intl.DateTimeFormat("pt-BR", {
            weekday: "long",
        }).format(dataFormatada)}`
    }

    function abrirEdicaoAgendamento(agendamento: AgendamentoDaAgenda) {
        setAgendamentoAtual(agendamento)

        setEditarData(String(agendamento.data).slice(0, 10))
        setEditarPeriodo(agendamento.periodo)
        setEditarSala(agendamento.salaNumero)
        setQuantidadeDePacientes(String(agendamento.quantidadeDePacientes))

        // Carrega os procedimentos que já estão selecionados
        setEditarProcedimentosSelecionadosIds(
            agendamento.procedimentosSelecionados?.map(
                (item) => item.procedimentoId
            ) ?? []
        )

        setDialogAtualizarAgendamentoPrestador(true)
    }

    // Agendamentos da unidade, data e período selecionados
    const agendamentosDoDiaPeriodo = (agendamentoDePrestadores ?? []).filter(
        (agendamento) => {
            if (!localSelecionado || !dataSelecionada) return false

            const dataAgendamento = String(agendamento.data).slice(0, 10)
            const dataAtual = formatarDataISO(dataSelecionada)

            return (
                agendamento.unidadeDeAtendimentoId === localSelecionado.id &&
                dataAgendamento === dataAtual &&
                agendamento.periodo === periodoDeAtendimentoDoDiaSelecionado
            )
        }
    )

    const prestadoresFiltrados = prestadores.filter(
        (prestador) =>
            prestador.ativo &&
            prestador.tipo === tipoDePrestador &&
            prestador.nome.toLowerCase().includes(
                buscarPrestador.trim().toLowerCase()
            )
    )

    const listaDeAgendamentosDoDia = (agendamentoDePrestadores ?? []).filter(
        (agendamento) => {
            if (!localSelecionado || !dataSelecionada) return false

            const dataAgendamento = new Date(agendamento.data)
                .toISOString()
                .slice(0, 10)

            const dataAtual = formatarDataISO(dataSelecionada)
            return (
                agendamento.unidadeDeAtendimentoId === localSelecionado.id &&
                dataAgendamento === dataAtual
            )
        }
    )

    const periodos = [
        { valor: PeriodoDeAtendimento.MANHA, nome: "Manhã" },
        { valor: PeriodoDeAtendimento.TARDE, nome: "Tarde" },
        { valor: PeriodoDeAtendimento.NOITE, nome: "Noite" },
    ]

    const eventosCalendario = (agendamentoDePrestadores ?? [])
        .filter((agendamento) =>
            agendamento.unidadeDeAtendimentoId === localSelecionado?.id
        )
        .map((agendamento) => ({
            data: String(agendamento.data).slice(0, 10),
            cor: agendamento.prestador.cor,
            profissional: agendamento.prestador.nome,
        }));

    const eventosCalendarioTotal = (agendamentoDePrestadores ?? [])
        .map((agendamento) => ({
            data: String(agendamento.data).slice(0, 10),
            cor: agendamento.prestador.cor,
            profissional: agendamento.prestador.nome,
        }));

    const buscarUsuarioPorId = (usuarioId: string) => {
        return usuarios.find((usuario) => usuario.id === usuarioId);
    };


    const gerarPdfAgendaDePrestadores = async () => {

        if (!dataDeInicio || !dataDeFim) {
            console.error("Informe a data de início e a data de fim.")
            return
        }

        if (dataDeInicio > dataDeFim) {
            console.error("A data de início não pode ser maior que a data de fim.")
            return
        }

        // if (!localSelecionado) {
        //     console.error("Nenhuma unidade de atendimento selecionada.")
        //     return
        // }

        // Filtra e ordena os agendamentos
        const agendamentosFiltrados = agendamentoDePrestadores
            .filter((agendamento) => {
                const dataAgendamento = String(agendamento.data).slice(0, 10)

                const correspondeAoPeriodo =
                    dataAgendamento >= dataDeInicio &&
                    dataAgendamento <= dataDeFim

                const correspondeAoLocal =
                    localSelecionado === null ||
                    agendamento.unidadeDeAtendimentoId === localSelecionado.id

                return correspondeAoPeriodo && correspondeAoLocal
            })

        // Converte os dados para o formato esperado pelo PDF
        const dadosPDF: LinhaAgendaPDF[] = agendamentosFiltrados.map(
            (agendamento) => {
                const data = String(agendamento.data).slice(0, 10)
                const [ano, mes, dia] = data.split("-")

                const periodo = {
                    MANHA: "Manhã",
                    TARDE: "Tarde",
                    NOITE: "Noite",
                }[agendamento.periodo]

                return {
                    data: `${dia}/${mes}/${ano}`,
                    profissional: agendamento.prestador.nome,
                    especialidade: agendamento.prestador.especialidades?.[0]?.especialidade?.nome ?? "",
                    procedimento: agendamento.prestador.procedimentos?.[0]?.procedimento?.nome ?? "",
                    periodo: periodo ?? String(agendamento.periodo),
                    sala: `Sala ${agendamento.salaNumero}`,
                    observacoes: agendamento.observacoes ?? "-",
                    localDeAtendimento: agendamento.unidadeDeAtendimento.nome,
                    quantidadeDePacientes: String(agendamento.quantidadeDePacientes ?? 0),
                }
            }
        )

        try {
            // Importa o gerador de PDF somente no navegador
            const { pdf } = await import("@react-pdf/renderer")

            const documento = pdf(
                <DocumentoAgenda
                    nomeUnidade={localSelecionado?.nome ?? "Todas as Unidades de Saúde do Município"}
                    dataDeInicio={new Date(`${dataDeInicio}T12:00:00`)}
                    dataDeFim={new Date(`${dataDeFim}T12:00:00`)}
                    agendamentos={dadosPDF}
                />
            )

            // Gera o arquivo PDF
            const arquivo = await documento.toBlob()

            // Inicia o download
            const url = URL.createObjectURL(arquivo)
            const link = document.createElement("a")

            link.href = url
            link.download = localSelecionado
                ? `agenda-${localSelecionado.nome.toLowerCase().replace(/\s+/g, "-")}.pdf`
                : "agenda-geral-do-municipio.pdf"

            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)

            setTimeout(() => URL.revokeObjectURL(url), 1000)

        } catch (erro) {
            console.error("Erro ao gerar PDF:", erro)
        }
    }

    async function excluirAgendamentoDePrestador(agendamentoId: number) {
        try {
            const resposta = await fetch(
                `/api/criar-agendamento-de-prestadores/${agendamentoId}`,
                { method: "DELETE" }
            )

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(resultado.erro || "Não foi possível excluir o agendamento.")
            }

            await buscarAgendamentoDePrestadores()

            setDialogConfirmarExclusao(false)
            setAgendamentoParaExcluir(null)

            setTituloResultado("Agendamento excluído!")
            setMensagemResultado("O agendamento foi excluído com sucesso.")
            setDialogResultado(true)

        } catch (erro) {
            console.error("Erro ao excluir agendamento:", erro)

            setTituloResultado("Erro ao excluir!")
            setMensagemResultado(
                erro instanceof Error ? erro.message : "Ocorreu um erro inesperado."
            )
            setDialogResultado(true)
        }
    }

    const filtroPorDiaAgendaGeralDePrestadores = agendamentoDePrestadores.filter(
        agendamento => {
            const dataBanco = String(agendamento.data).slice(0, 10)

            const ano = dataSelecionada!.getFullYear()
            const mes = String(dataSelecionada!.getMonth() + 1).padStart(2, "0")
            const dia = String(dataSelecionada!.getDate()).padStart(2, "0")

            const dataSelecionadaFormatada = `${ano}-${mes}-${dia}`

            return dataBanco === dataSelecionadaFormatada
        }
    )

    const [buscarPrestadorGeral, setBuscarPrestadorGeral] = useState('')

    const agendamentosFiltradosGeral = agendamentoDePrestadores.filter((agendamento) => {
        const busca = buscarPrestadorGeral
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")

        if (!busca) return true

        const nomePrestador = agendamento.prestador.nome
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")

        const especialidades = agendamento.prestador.especialidades
            .map(esp => esp.especialidade.nome)
            .join(" ")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")

        const procedimentos = agendamento.prestador.procedimentos
            .map(proc => proc.procedimento.nome)
            .join(" ")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")

        return (
            nomePrestador.includes(busca) ||
            especialidades.includes(busca) ||
            procedimentos.includes(busca)
        )
    })

    const acharProcedimento = (id: number) => {
        return procedimentos.find(
            procedimento => procedimento.id === id
        )?.nome ?? "Procedimento não encontrado"
    }

    if (carregandoLocais) {
        return (
            <Template>
                <div className="text-verde-escuro flex flex-col justify-center items-center gap-4 min-h-[100vh] max-h-[100vh] overflow-y-scroll p-4">
                    <h3 className="font-bold text-6xl">Carregando...</h3>
                </div>
            </Template>
        )
    }

    function alterarTipoDePrestador(tipo: TipoDoPrestador) {
        setTipoDePrestador(tipo)

        removerPrestador()

        setEspecialidadeSelecionadaId(null)
        setProcedimentosSelecionadosIds([])
    }

    function selecionarProcedimentoNaEdicao(procedimentoId: number) {
        setEditarProcedimentosSelecionadosIds((selecionados) => {
            if (selecionados.includes(procedimentoId)) {
                return selecionados.filter(
                    (id) => id !== procedimentoId
                )
            }

            return [...selecionados, procedimentoId]
        })
    }

    const procedimentosDisponiveisNaEdicao =
        agendamentoAtual?.prestador.procedimentos ?? []

    const todosProcedimentosSelecionadosNaEdicao =
        procedimentosDisponiveisNaEdicao.length > 0 &&
        procedimentosDisponiveisNaEdicao.every((item) =>
            editarProcedimentosSelecionadosIds.includes(
                item.procedimento.id
            )
        )

    function selecionarTodosProcedimentosNaEdicao() {
        if (todosProcedimentosSelecionadosNaEdicao) {
            setEditarProcedimentosSelecionadosIds([])
        } else {
            setEditarProcedimentosSelecionadosIds(
                procedimentosDisponiveisNaEdicao.map(
                    (item) => item.procedimento.id
                )
            )
        }
    }

    return (
        <Template>
            <div className="text-verde-escuro flex flex-col gap-4 p-4">
                <div className="flex items-center gap-2">
                    <div className="font-bold text-5xl">
                        <BsCalendar2Week />
                    </div>
                    <div>
                        <h3 className="font-bold text-2xl">Agenda</h3>
                        <p>Selecione um local para visualizar e gerenciar a agenda de atendimentos.</p>
                    </div>
                </div>
                <div>
                    <ul className="grid grid-cols-2 gap-4 3xl:grid-cols-3">
                        <li className="rounded-lg border border-verde-escuro p-4 flex flex-col gap-2 relative">
                            <div className="text-6xl">
                                <BsBuilding />
                            </div>
                            <h2 className="font-bold text-xl">Agenda Geral de Prestadores</h2>
                            <span className="max-w-[400px]">Consulte a agenda geral dos prestadores que realizam atendimentos no município.</span>
                            <p className="mt-auto">
                                <button className="underline text-lg flex items-center gap-2"
                                    onClick={() => {
                                        setDialogGerarPdfAgendaDePrestadores(true)
                                        setLocalSelecionado(null)
                                    }}>
                                    <p>Gerar PDF da agenda</p>
                                    <RiExternalLinkFill />
                                </button>
                            </p>
                            <button
                                className="flex items-center justify-center gap-2 bg-white border border-verde-escuro cursor-pointer transition-all duration-300 font-bold text-lg py-2 rounded-lg hover:bg-verde-escuro hover:text-white"
                                onClick={() => {
                                    setDialogAgendaGeral(true)
                                }}
                            >
                                <FaRegCalendarAlt />
                                <p>Ver Agenda</p>
                            </button>
                        </li>
                        {
                            locaisNoMunicipio.map((local) => {
                                return (
                                    <li key={local.id} className="rounded-lg border border-verde-escuro p-4 flex flex-col gap-2 relative">
                                        <div className="text-6xl">
                                            <BsBuilding />
                                        </div>
                                        <h2 className="font-bold text-xl">{local.nome}</h2>
                                        <span className="max-w-[400px]">{local.rua}, {local.numero} - {local.bairro} ({local.complemento})</span>
                                        <p className="mt-auto">
                                            <button className="underline text-lg flex items-center gap-2" onClick={() => {
                                                setDialogGerarPdfAgendaDePrestadores(true)
                                                setLocalSelecionado(local)
                                            }}>
                                                <p>Gerar PDF da agenda</p>
                                                <RiExternalLinkFill />
                                            </button>
                                        </p>
                                        <button
                                            className="flex items-center justify-center gap-2 bg-white border border-verde-escuro cursor-pointer transition-all duration-300 font-bold text-lg py-2 rounded-lg hover:bg-verde-escuro hover:text-white"
                                            onClick={() => {
                                                setLocalSelecionado(local)
                                                setUnidadeDeAtendimento(local)
                                                setDialogAgenda(true)
                                            }}
                                        >
                                            <FaRegCalendarAlt />
                                            <p>Ver Agenda</p>
                                        </button>

                                        <div className="absolute top-2 right-2 w-[60px] h-[60px] flex flex-col justify-center items-center rounded-full p-2 border border-verde-escuro">
                                            <p className="font-semibold text-xs">Salas</p>
                                            <span className="font-bold text-3xl -mt-1">{local.quantidadeDeSalas}</span>
                                        </div>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </div>
            </div>

            {/* Dialog todos os agendamentos do municipio */}
            <Dialog header={"Agenda Geral de Prestadores"} visible={dialogAgendaGeral} className="max-w-[1000px] w-full" onHide={() => { setDialogAgendaGeral(false); setDataSelecionada(new Date()) }}>
                <div className="grid grid-cols-2 gap-4 w-full min-w-0 overflow-hidden">
                    <div className="flex h-full">
                        <Calendario
                            eventos={eventosCalendarioTotal}
                            dataSelecionada={dataSelecionada}
                            onSelecionarData={setDataSelecionada}
                        />
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border  overflow-y-scroll max-h-[445px] w-full barra-de-rolagem-1">
                        {
                            filtroPorDiaAgendaGeralDePrestadores.length <= 0 ? (
                                <div className="p-4 w-full h-full flex justify-center items-center">
                                    <h2 className="font-bold text-6xl text-center">Nenhum agendamento nesse dia!</h2>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-2">
                                    <h2 className="font-bold text-xl bg-blue-950 text-white p-4 text-center">
                                        Atendimento no dia {formatarDataBR(dataSelecionada!)}
                                    </h2>
                                    <ul className="flex flex-col gap-2 p-4">
                                        {
                                            filtroPorDiaAgendaGeralDePrestadores.map((agendamentoPrestador, i) => {
                                                console.log(agendamentoPrestador)
                                                const usuarioQueCriou = usuarios.find(usuario => usuario.id === agendamentoPrestador.criadoPorId)

                                                return (
                                                    <li key={i} className="shadow-sm rounded-lg p-2 overflow-hidden relative border text-black" style={{ borderColor: agendamentoPrestador.prestador.cor }}>
                                                        <div className={`w-1 h-full absolute top-0 left-0`} style={{ backgroundColor: agendamentoPrestador.prestador.cor }} />
                                                        <div className="flex items-center gap-2 border-b pb-2">
                                                            <div className="rounded-lg p-2 text-2xl w-fit text-white" style={{ backgroundColor: `${agendamentoPrestador.prestador.cor}` }}>
                                                                <MdMedicalInformation />
                                                            </div>
                                                            <div className="flex flex-col w-full">
                                                                <h3 className="font-bold text-xl">{agendamentoPrestador.prestador.nome}</h3>
                                                                <p className="-mt-[2px] max-h-[20px] overflow-y-scroll">
                                                                    {agendamentoPrestador.procedimentosSelecionados
                                                                        .map(prod =>
                                                                            procedimentos.find(p => p.id === prod.procedimentoId)?.nome
                                                                        )
                                                                        .filter(Boolean)
                                                                        .join(", ")
                                                                    }
                                                                </p>
                                                                <p className="-mt-[2px]">{agendamentoPrestador.prestador.especialidades.map(esp => esp.especialidade.nome)}</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-col gap-2 mt-2">
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center">
                                                                    <MdLocationOn className="text-2xl" />
                                                                    <p className="font-semibold">{agendamentoPrestador.unidadeDeAtendimento.nome}</p>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <MdLocationOn className="text-2xl" />
                                                                    <p className="font-semibold">Pacientes: {agendamentoPrestador.quantidadeDePacientes}</p>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-4">
                                                                <div className="flex items-center gap-1">
                                                                    <FaRegClock className="text-2xl" />
                                                                    <p>{agendamentoPrestador.periodo}</p>
                                                                </div>
                                                                <div className="flex items-center gap-1 ml-auto">
                                                                    <p>
                                                                        {(() => {
                                                                            const data = String(agendamentoPrestador.data).slice(0, 10)
                                                                            const [ano, mes, dia] = data.split("-")

                                                                            return new Date(
                                                                                Number(ano),
                                                                                Number(mes) - 1,
                                                                                Number(dia)
                                                                            ).toLocaleDateString("pt-BR", {
                                                                                day: "2-digit",
                                                                                month: "long",
                                                                                year: "numeric",
                                                                            }).replace(/^./, letra => letra.toUpperCase())
                                                                        })()}
                                                                    </p>
                                                                </div>
                                                                <div className="flex items-center gap-1">
                                                                    <MdOutlineDoorFront className="text-2xl" />
                                                                    <p>{agendamentoPrestador.salaNumero}</p>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center justify-center">
                                                                <div className="flex items-center gap-2 text-sm line-clamp-1">
                                                                    <FaUser />
                                                                    <p className="font-semibold">Criado/Alterado por: {usuarioQueCriou?.nome}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </li>
                                                )
                                            })
                                        }
                                    </ul>
                                </div>
                            )
                        }
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border w-full min-w-0 col-span-2 p-4 flex flex-col gap-4 h-[380px] min-h-0 overflow-y-auto overflow-x-hidden barra-de-rolagem-1">
                        <h4 className="font-bold text-2xl text-verde-escuro">Lista de Prestadores Agendados no Mês</h4>
                        <div className="relative">
                            <GiMagnifyingGlass className="absolute top-[50%] left-2 text-2xl text-black" style={{ transform: 'translate(0,-50%)' }} />
                            <input className="border border-verde bg-verde/20 text-black p-2 text-lg rounded-lg w-full pl-10" placeholder="Buscar por nome do prestador ou especialidade..." type="search" name="buscarPrestadorGeral" id="buscarPrestadorGeral" value={buscarPrestadorGeral} onChange={(e) => setBuscarPrestadorGeral(e.target.value)} />
                        </div>
                        <ul className="flex flex-col gap-2">
                            {
                                agendamentosFiltradosGeral.map((agendamentoPrestador, i) => {
                                    const usuarioQueCriou = usuarios.find(usuario => usuario.id === agendamentoPrestador.criadoPorId)
                                    return (
                                        <li key={i} className="shadow-sm rounded-lg p-2 px-4 overflow-hidden relative border text-black" style={{ borderColor: agendamentoPrestador.prestador.cor }}>
                                            <div className={`w-1 h-full absolute top-0 left-0`} style={{ backgroundColor: agendamentoPrestador.prestador.cor }} />
                                            <div className="flex items-center gap-2 border-b pb-2">
                                                <div className="rounded-lg p-2 text-2xl w-fit text-white" style={{ backgroundColor: `${agendamentoPrestador.prestador.cor}` }}>
                                                    <MdMedicalInformation />
                                                </div>
                                                <div className="flex flex-col">
                                                    <h3 className="font-bold text-xl">{agendamentoPrestador.prestador.nome}</h3>
                                                    <div className="flex items-center gap-2">
                                                        {
                                                            agendamentoPrestador.procedimentosSelecionados.length > 0 ? (
                                                                <p className="mt-1 line-clamp-1">{agendamentoPrestador.prestador.procedimentos.map(pro => `${pro.procedimento.nome}, `)}</p>
                                                            ) : (
                                                                <p className="">{agendamentoPrestador.prestador.especialidades.map(esp => esp.especialidade.nome)}</p>
                                                            )
                                                        }
                                                        <div className="flex items-center whitespace-nowrap mr-4">
                                                            <MdLocationOn className="text-2xl" />
                                                            <p className="font-semibold">Pacientes: {agendamentoPrestador.quantidadeDePacientes}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="ml-auto">
                                                    <button
                                                        type="button"
                                                        disabled={!agendamentoPrestador || usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO'}
                                                        className="rounded-lg border border-amber-600 text-amber-600 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
                                                        onClick={() => abrirEdicaoAgendamento(agendamentoPrestador!)}
                                                    >
                                                        <FiEdit />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-2 mt-2">
                                                <div className="flex items-center">
                                                    <MdLocationOn className="text-2xl" />
                                                    <p className="font-semibold">{agendamentoPrestador.unidadeDeAtendimento.nome}</p>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div>
                                                        <p>
                                                            {(() => {
                                                                const data = String(agendamentoPrestador.data).slice(0, 10)
                                                                const [ano, mes, dia] = data.split("-")

                                                                return new Date(
                                                                    Number(ano),
                                                                    Number(mes) - 1,
                                                                    Number(dia)
                                                                ).toLocaleDateString("pt-BR", {
                                                                    day: "2-digit",
                                                                    month: "long",
                                                                    year: "numeric",
                                                                }).replace(/^./, letra => letra.toUpperCase())
                                                            })()}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center justify-center gap-2 text-sm line-clamp-1 flex-1">
                                                        <FaUser />
                                                        <p className="font-semibold">Criado/Alterado por: {usuarioQueCriou?.nome}</p>
                                                    </div>
                                                    <div className="flex items-center gap-1 ml-auto">
                                                        <FaRegClock className="text-2xl" />
                                                        <p>{agendamentoPrestador.periodo}</p>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <MdOutlineDoorFront className="text-2xl" />
                                                        <p>{agendamentoPrestador.salaNumero}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    )
                                })
                            }
                        </ul>
                    </div>
                </div>
            </Dialog>

            {/* Adicionar */}
            <Dialog header={localSelecionado?.nome} visible={dialogAgenda} className="max-w-[1000px] w-full" onHide={() => { setDialogAgenda(false); setDataSelecionada(new Date()) }}>
                <div className="grid grid-cols-2 gap-4 mt-2">
                    <div className="flex h-fit">
                        <Calendario
                            eventos={eventosCalendario}
                            dataSelecionada={dataSelecionada}
                            onSelecionarData={setDataSelecionada}
                        />
                    </div>
                    <div className="p-4 border border-verde-escuro rounded-lg flex flex-col gap-4 text-verde-escuro">
                        <div>
                            <h2 className="capitalize font-bold text-xl text-center">{formatarDataPersonalizado(dataSelecionada!)}</h2>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <button type="button" className={`border border-verde-escuro rounded-lg py-1 shadow-[0px_0px_2px_1px_var(--verde-escuro)] ${periodoDeAtendimentoDoDiaSelecionado === PeriodoDeAtendimento.MANHA ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoDeAtendimentoDoDiaSelecionado(PeriodoDeAtendimento.MANHA)}>
                                <p>Manhã</p>
                            </button>
                            <button type="button" className={`border border-verde-escuro rounded-lg py-1 shadow-[0px_0px_2px_1px_var(--verde-escuro)] ${periodoDeAtendimentoDoDiaSelecionado === PeriodoDeAtendimento.TARDE ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoDeAtendimentoDoDiaSelecionado(PeriodoDeAtendimento.TARDE)}>
                                <p>Tarde</p>
                            </button>
                            <button type="button" className={`border border-verde-escuro rounded-lg py-1 shadow-[0px_0px_2px_1px_var(--verde-escuro)] ${periodoDeAtendimentoDoDiaSelecionado === PeriodoDeAtendimento.NOITE ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoDeAtendimentoDoDiaSelecionado(PeriodoDeAtendimento.NOITE)}>
                                <p>Noite</p>
                            </button>
                        </div>
                        <div>
                            <ul className="grid grid-cols-2 w-full gap-4">
                                {Array.from(
                                    { length: localSelecionado?.quantidadeDeSalas ?? 0 },
                                    (_, index) => {
                                        const numeroSala = index + 1

                                        const agendamento = agendamentosDoDiaPeriodo.find(
                                            (item) => item.salaNumero === numeroSala
                                        )

                                        const usuario = buscarUsuarioPorId(agendamento?.criadoPorId!)

                                        return (
                                            <li
                                                key={numeroSala}
                                                className={`rounded-lg border p-2 flex flex-col gap-2 min-h-[140px] ${agendamento
                                                    ? "border-verde-escuro"
                                                    : "border-zinc-300"
                                                    }`}
                                            >
                                                {/* Identificação da sala */}
                                                <div className="flex justify-between items-center">
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <button
                                                            type="button"
                                                            disabled={!agendamento || usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO'}
                                                            className="rounded-lg border border-amber-600 text-amber-600 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
                                                            onClick={() => abrirEdicaoAgendamento(agendamento!)}
                                                        >
                                                            <FiEdit />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            disabled={!agendamento || usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO'}
                                                            className="rounded-lg border border-red-600 text-red-600 p-2 disabled:opacity-30 disabled:cursor-not-allowed"
                                                            onClick={() => {
                                                                if (agendamento) {
                                                                    confirmarExclusaoAgendamento(agendamento.id)
                                                                }
                                                            }}
                                                        >
                                                            <FaRegTrashAlt />
                                                        </button>
                                                    </div>
                                                    <p className="text-sm">
                                                        Sala {numeroSala}
                                                    </p>
                                                </div>

                                                {agendamento ? (
                                                    <>
                                                        <h3 className="font-bold text-xl line-clamp-1">
                                                            {agendamento.prestador.nome}
                                                        </h3>

                                                        <span className="text-lg truncate leading-5">
                                                            {agendamento.prestador.tipo === TipoDoPrestador.MEDICO
                                                                ? "Médico"
                                                                : "Prestador de Serviços Médicos"}
                                                        </span>
                                                        <div>
                                                            <ul className="max-h-[40px] overflow-hidden overflow-y-scroll">
                                                                {
                                                                    agendamento.procedimentosSelecionados?.map((procedimento, i) => {
                                                                        return (
                                                                            <li key={i} className="line-clamp-2 leading-5">
                                                                                {acharProcedimento(procedimento.procedimentoId)}
                                                                            </li>
                                                                        )
                                                                    })
                                                                }
                                                            </ul>
                                                        </div>
                                                        <div className="-my-1 -mt-3 text-sm">
                                                            <p>Pacientes: {agendamento.quantidadeDePacientes}</p>
                                                        </div>
                                                        <div>
                                                            <p className="line-clamp-1 text-xs">Criado por {usuario?.nome}</p>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <h3 className="font-bold text-xl mx-auto my-auto">
                                                        VAZIO
                                                    </h3>
                                                )}
                                            </li>
                                        )
                                    }
                                )}
                            </ul>
                        </div>
                    </div>
                    <div className={`p-4 border border-verde-escuro rounded-lg flex-col gap-2 text-verde-escuro col-span-2 ${usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO' ? 'hidden': 'flex'}`}>
                        <h3 className="font-bold text-xl">Adicionar Atendimento</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                className={`border border-verde-escuro rounded-lg py-1 ${tipoDePrestador === TipoDoPrestador.MEDICO
                                    ? "bg-verde-escuro text-white"
                                    : ""
                                    }`}
                                onClick={() =>
                                    alterarTipoDePrestador(TipoDoPrestador.MEDICO)
                                }
                            >
                                Médico
                            </button>

                            <button
                                type="button"
                                className={`border border-verde-escuro rounded-lg py-1 ${tipoDePrestador ===
                                    TipoDoPrestador.PRESTADOR_DE_SERVICOS_MEDICOS
                                    ? "bg-verde-escuro text-white"
                                    : ""
                                    }`}
                                onClick={() =>
                                    alterarTipoDePrestador(
                                        TipoDoPrestador.PRESTADOR_DE_SERVICOS_MEDICOS
                                    )
                                }
                            >
                                Prestador de Serviços Médicos
                            </button>
                        </div>

                        {/* Seleção do prestador */}
                        <div className="flex flex-col gap-3">
                            <label
                                htmlFor="buscarPrestador"
                                className="flex items-center gap-2 text-lg font-bold"
                            >
                                <FaHandHoldingMedical className="text-xl" />

                                <h3>
                                    {tipoDePrestador === TipoDoPrestador.MEDICO
                                        ? "Médico:"
                                        : "Prestador de Serviços Médicos:"}
                                </h3>
                            </label>

                            <input
                                id="buscarPrestador"
                                type="text"
                                value={prestadorAtual?.nome ?? buscarPrestador}
                                onChange={(e) => {
                                    setBuscarPrestador(e.target.value)
                                    setPrestadorAtual(null)
                                }}
                                placeholder={
                                    tipoDePrestador === TipoDoPrestador.MEDICO
                                        ? "Digite o nome do médico..."
                                        : "Digite o nome do prestador..."
                                }
                                autoComplete="off"
                                className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                            />

                            {/* Resultados da pesquisa */}
                            {buscarPrestador.trim() !== "" && (
                                <div className="border border-zinc-300 rounded-lg overflow-hidden">
                                    {carregandoPrestadores ? (
                                        <p className="p-3 text-sm text-gray-500">
                                            Carregando prestadores...
                                        </p>
                                    ) : prestadoresFiltrados.length > 0 ? (
                                        prestadoresFiltrados.map((prestador) => (
                                            <button
                                                key={prestador.id}
                                                type="button"
                                                onClick={() =>
                                                    selecionarPrestador(prestador.id)
                                                }
                                                className="w-full text-left px-3 py-2 hover:bg-verde/10 transition-colors border-b last:border-b-0"
                                            >
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className="w-3 h-3 rounded-full"
                                                        style={{
                                                            backgroundColor: prestador.cor,
                                                        }}
                                                    />

                                                    <span className="font-medium">
                                                        {prestador.nome}
                                                    </span>
                                                </div>
                                            </button>
                                        ))
                                    ) : (
                                        <p className="p-3 text-sm text-gray-500">
                                            Nenhum prestador encontrado.
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Prestador selecionado */}
                            {prestadorAtual && (
                                <div className="flex items-center justify-between gap-3 bg-verde/10 border border-verde rounded-lg p-3">
                                    <div className="flex items-center gap-3">
                                        <span
                                            className="w-4 h-4 rounded-full"
                                            style={{
                                                backgroundColor: prestadorAtual.cor,
                                            }}
                                        />

                                        <div>
                                            <p className="font-semibold">
                                                {prestadorAtual.nome}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {prestadorAtual.tipo === TipoDoPrestador.MEDICO
                                                    ? "Médico"
                                                    : "Prestador de Serviços Médicos"}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={removerPrestador}
                                        className="text-red-600 font-bold text-xl"
                                        title="Remover prestador"
                                    >
                                        ×
                                    </button>
                                </div>
                            )}
                        </div>


                        {/* Especialidade ou exames do prestador selecionado */}
                        {prestadorAtual && (
                            <div className="flex flex-col gap-4">

                                {/* Médico: selecionar uma especialidade */}
                                {prestadorAtual.tipo === TipoDoPrestador.MEDICO && (
                                    <div className="flex flex-col gap-2">

                                        <label
                                            htmlFor="especialidadeSelecionada"
                                            className="font-bold text-lg"
                                        >
                                            Especialidade do atendimento:
                                        </label>

                                        <select
                                            id="especialidadeSelecionada"
                                            value={especialidadeSelecionadaId ?? ""}
                                            onChange={(e) =>
                                                setEspecialidadeSelecionadaId(
                                                    e.target.value
                                                        ? Number(e.target.value)
                                                        : null
                                                )
                                            }
                                            className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                                        >
                                            <option value="">
                                                Selecione uma especialidade
                                            </option>

                                            {prestadorAtual.especialidades.map((item) => (
                                                <option
                                                    key={item.especialidade.id}
                                                    value={item.especialidade.id}
                                                >
                                                    {item.especialidade.nome}
                                                </option>
                                            ))}
                                        </select>

                                        {prestadorAtual.especialidades.length === 0 && (
                                            <p className="text-sm text-red-600">
                                                Este médico não possui especialidades cadastradas.
                                            </p>
                                        )}
                                    </div>
                                )}

                                {/* Prestador de serviços médicos: selecionar exames */}
                                {prestadorAtual.tipo ===
                                    TipoDoPrestador.PRESTADOR_DE_SERVICOS_MEDICOS && (
                                        <div className="flex flex-col gap-2">

                                            <h3 className="font-bold text-lg">
                                                Exames realizados neste dia:
                                            </h3>

                                            <p className="text-sm text-zinc-500">
                                                Selecione os exames que serão realizados
                                                neste atendimento.
                                            </p>

                                            <div className="border border-zinc-300 rounded-lg divide-y grid grid-cols-2 gap-4">
                                                <label className="flex items-center gap-3 p-3 cursor-pointer hover:bg-verde/10">
                                                    <input
                                                        type="checkbox"
                                                        checked={todosProcedimentosSelecionados}
                                                        onChange={selecionarTodosProcedimentos}
                                                        className="w-4 h-4 accent-verde"
                                                    />
                                                    Todos
                                                </label>
                                                {prestadorAtual.procedimentos.length > 0 ? (
                                                    prestadorAtual.procedimentos.map((item) => (
                                                        <label
                                                            key={item.procedimento.id}
                                                            className="flex items-center gap-3 p-3 cursor-pointer hover:bg-verde/10"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                checked={procedimentosSelecionadosIds.includes(
                                                                    item.procedimento.id
                                                                )}
                                                                onChange={() =>
                                                                    selecionarProcedimento(
                                                                        item.procedimento.id
                                                                    )
                                                                }
                                                                className="w-4 h-4 accent-verde"
                                                            />

                                                            <span>
                                                                {item.procedimento.nome}
                                                            </span>
                                                        </label>
                                                    ))
                                                ) : (
                                                    <p className="p-3 text-sm text-red-600">
                                                        Este prestador não possui exames cadastrados.
                                                    </p>
                                                )}

                                            </div>

                                            <p className="text-sm text-zinc-500">
                                                {procedimentosSelecionadosIds.length} exame(s) selecionado(s)
                                            </p>
                                        </div>
                                    )}

                            </div>
                        )}

                        {/* quantidade de pacientes */}
                        <InputTexto
                            icone={<MdDriveFileRenameOutline />}
                            id="quantidadeDePacientes"
                            label="Quantidade de Pacientes"
                            nome="quantidadeDePacientes"
                            placeholder="Informe a quantidade de pacientes que o prestador vai atender"
                            setValor={setQuantidadeDePacientes}
                            valor={quantidadeDePacientes} />

                        <InputSelect icone={<MdOutlineLocationCity />} id="unidadeDeAtendimento" label="Selecione a unidade de atendimento" nome="unidadeDeAtendimento" setValor={setUnidadeDeAtendimento} valor={unidadeDeAtendimento} opcoes={[{ valor: localSelecionado ?? null, label: localSelecionado?.nome ?? "" }]} />

                        <div className="flex flex-col gap-2">
                            <p>Periodo de atendimento:</p>
                            <div className="grid grid-cols-3 gap-2">
                                <button type="button" className={`border border-verde-escuro rounded-lg py-1 shadow-[0px_0px_2px_1px_var(--verde-escuro)] ${periodoDeAtendimento === PeriodoDeAtendimento.MANHA ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoDeAtendimento(PeriodoDeAtendimento.MANHA)}>
                                    <p>Manhã</p>
                                </button>
                                <button type="button" className={`border border-verde-escuro rounded-lg py-1 shadow-[0px_0px_2px_1px_var(--verde-escuro)] ${periodoDeAtendimento === PeriodoDeAtendimento.TARDE ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoDeAtendimento(PeriodoDeAtendimento.TARDE)}>
                                    <p>Tarde</p>
                                </button>
                                <button type="button" className={`border border-verde-escuro rounded-lg py-1 shadow-[0px_0px_2px_1px_var(--verde-escuro)] ${periodoDeAtendimento === PeriodoDeAtendimento.NOITE ? 'bg-verde-escuro text-white' : ''}`} onClick={() => setPeriodoDeAtendimento(PeriodoDeAtendimento.NOITE)}>
                                    <p>Noite</p>
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <p>Selecione uma sala:</p>

                            <ul className="grid grid-cols-5 gap-4">
                                {Array.from(
                                    { length: localSelecionado?.quantidadeDeSalas ?? 0 },
                                    (_, index) => (
                                        <li key={index}>
                                            <button
                                                type="button"
                                                className={`border border-verde-escuro rounded-lg w-full h-[40px] shadow-[0px_0px_2px_1px_var(--verde-escuro)] ${salaDeAtendimento === index + 1
                                                    ? "bg-verde-escuro text-white"
                                                    : ""
                                                    }`}
                                                onClick={() => setSalaDeAtendimento(index + 1)}
                                            >
                                                Sala {index + 1}
                                            </button>
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>

                        <div className="flex items-center gap-3 ml-auto mt-4">
                            <button
                                type="button"
                                onClick={() => {
                                    limparAtendimento()
                                    setSalaDeAtendimento(null)
                                }}
                                className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600"
                            >
                                <AiOutlineClear className="text-2xl" />
                                <p>Limpar</p>
                            </button>

                            <button
                                type="button"
                                onClick={handleSubmitAgendamento}
                                disabled={carregandoCadastro}
                                className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde disabled:opacity-50"
                            >
                                <HiSaveAs className="text-2xl" />
                                <p>Salvar</p>
                            </button>
                        </div>
                    </div>
                    <div className="col-span-2 p-4 border border-verde-escuro rounded-lg flex flex-col gap-6 text-verde-escuro h-fit">
                        <div className="flex flex-col gap-4">
                            <h2 className="capitalize font-bold text-xl text-center">Lista de todos os agendamentos do {formatarDataPersonalizado(dataSelecionada!)}</h2>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left p-3">Cor</th>
                                        <th className="text-left p-3">Prestador</th>
                                        <th className="text-left p-3">Especialidade</th>
                                        <th className="text-center p-3">Pacientes</th>
                                        <th className="text-left p-3">Período</th>
                                        <th className="text-left p-3">Sala</th>
                                        <th className="text-left p-3">Criado Por</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {periodos.flatMap((periodo) =>
                                        Array.from(
                                            { length: localSelecionado?.quantidadeDeSalas ?? 0 },
                                            (_, index) => index + 1
                                        ).map((numeroSala) => {
                                            const agendamento = listaDeAgendamentosDoDia.find(
                                                (item) =>
                                                    item.salaNumero === numeroSala &&
                                                    item.periodo === periodo.valor
                                            )
                                            const usuario = buscarUsuarioPorId(agendamento?.criadoPorId!)
                                            return (
                                                <tr
                                                    key={`${periodo.valor}-${numeroSala}`}
                                                    className="border-b"
                                                >
                                                    <td className="p-3">
                                                        {
                                                            agendamento?.prestador ? (
                                                                <div className="rounded-full w-4 h-4" style={{ backgroundColor: `${agendamento?.prestador.cor}` }} />

                                                            ) : (
                                                                <div className="rounded-full w-4 h-4 bg-zinc-300 shadow-[0px_0px_2px_1px_#999]" />
                                                            )
                                                        }
                                                    </td>
                                                    <td className="p-3">
                                                        {agendamento?.prestador.nome ?? "Vazio"}
                                                    </td>

                                                    <td className="p-3">
                                                        {agendamento?.prestador.especialidades?.[0]?.especialidade?.nome ?? "Vazio"}
                                                    </td>
                                                    <td className="p-3 text-center">
                                                        {agendamento?.quantidadeDePacientes ?? '0'}
                                                    </td>

                                                    <td className="p-3">
                                                        {periodo.nome}
                                                    </td>

                                                    <td className="p-3">
                                                        Sala {numeroSala}
                                                    </td>
                                                    <td className="p-3 max-w-[100px] truncate">
                                                        {usuario?.nome}
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </Dialog>

            {/* Editar */}
            <Dialog
                header="Editar agendamento"
                visible={dialogAtualizarAgendamentoPrestador}
                className="max-w-[700px] w-full"
                onHide={() => {
                    setDialogAtualizarAgendamentoPrestador(false)
                    setAgendamentoAtual(null)
                }}
            >
                {agendamentoAtual && (
                    <div className="flex flex-col gap-5 mt-3">

                        {/* Prestador atual */}
                        <div className="flex flex-col gap-1 p-3 rounded-lg bg-gray-100">
                            <span className="text-sm text-gray-500">
                                Prestador
                            </span>

                            <h3 className="font-bold text-lg">
                                {agendamentoAtual.prestador.nome}
                            </h3>

                            <span className="text-sm text-gray-600">
                                {agendamentoAtual.prestador.tipo === TipoDoPrestador.MEDICO
                                    ? "Médico"
                                    : "Prestador de Serviços Médicos"}
                            </span>
                        </div>

                        {/* Médico: selecionar especialidade */}
                        {agendamentoAtual.prestador.tipo === TipoDoPrestador.MEDICO && (
                            <div className="flex flex-col gap-2">

                                <label className="font-bold text-lg">
                                    Especialidade do atendimento:
                                </label>

                                <select
                                    value={editarEspecialidadeSelecionadaId ?? ""}
                                    onChange={(e) =>
                                        setEditarEspecialidadeSelecionadaId(
                                            e.target.value
                                                ? Number(e.target.value)
                                                : null
                                        )
                                    }
                                    className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                                >
                                    <option value="">
                                        Selecione uma especialidade
                                    </option>

                                    {agendamentoAtual.prestador.especialidades.map((item) => (
                                        <option
                                            key={item.especialidade.id}
                                            value={item.especialidade.id}
                                        >
                                            {item.especialidade.nome}
                                        </option>
                                    ))}
                                </select>

                                {agendamentoAtual.prestador.especialidades.length === 0 && (
                                    <p className="text-sm text-red-600">
                                        Este médico não possui especialidades cadastradas.
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Prestador de serviços médicos: selecionar exames */}
                        {agendamentoAtual.prestador.tipo ===
                            TipoDoPrestador.PRESTADOR_DE_SERVICOS_MEDICOS && (
                                <div className="flex flex-col gap-2">
                                    <h3 className="font-bold text-lg">
                                        Exames realizados neste dia:
                                    </h3>

                                    <p className="text-sm text-zinc-500">
                                        Selecione os exames que serão realizados neste atendimento.
                                    </p>

                                    <div className="border border-zinc-300 rounded-lg grid grid-cols-2 gap-4">

                                        {/* Selecionar todos */}
                                        <label className="flex items-center gap-3 p-3 cursor-pointer hover:bg-verde/10">
                                            <input
                                                type="checkbox"
                                                checked={todosProcedimentosSelecionadosNaEdicao}
                                                onChange={selecionarTodosProcedimentosNaEdicao}
                                                className="w-4 h-4 accent-verde"
                                            />

                                            <span>Todos</span>
                                        </label>

                                        {/* Procedimentos disponíveis para este prestador */}
                                        {procedimentosDisponiveisNaEdicao.length > 0 ? (
                                            procedimentosDisponiveisNaEdicao.map((item) => (
                                                <label
                                                    key={item.procedimento.id}
                                                    className="flex items-center gap-3 p-3 cursor-pointer hover:bg-verde/10"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={editarProcedimentosSelecionadosIds.includes(
                                                            item.procedimento.id
                                                        )}
                                                        onChange={() =>
                                                            selecionarProcedimentoNaEdicao(
                                                                item.procedimento.id
                                                            )
                                                        }
                                                        className="w-4 h-4 accent-verde"
                                                    />

                                                    <span>
                                                        {item.procedimento.nome}
                                                    </span>
                                                </label>
                                            ))
                                        ) : (
                                            <p className="p-3 text-sm text-red-600 col-span-2">
                                                Este prestador não possui procedimentos cadastrados.
                                            </p>
                                        )}
                                    </div>

                                    <p className="text-sm text-zinc-500">
                                        {editarProcedimentosSelecionadosIds.length} procedimento(s) selecionado(s)
                                    </p>
                                </div>
                            )}

                        {/* Nova data */}
                        <div className="flex flex-col gap-2">
                            <label className="font-medium">
                                Nova data de atendimento
                            </label>

                            <input
                                type="date"
                                value={editarData}
                                onChange={(e) => setEditarData(e.target.value)}
                                className="border rounded-lg p-3 w-full"
                            />
                        </div>

                        {/* Nova quantidade de pacientes */}
                        {/* quantidade de pacientes */}
                        <InputTexto
                            icone={<MdDriveFileRenameOutline />}
                            id="novaQuantidadeDePacientes"
                            label="Nova Quantidade de Pacientes:"
                            nome="novaQuantidadeDePacientes"
                            placeholder="Informe a nova quantidade de pacientes que o prestador vai atender..."
                            setValor={setNovaQuantidadeDePacientes}
                            valor={novaQuantidadeDePacientes} />

                        {/* Novo período */}
                        <div className="flex flex-col gap-2">
                            <label className="font-medium">
                                Novo período de atendimento
                            </label>

                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { valor: PeriodoDeAtendimento.MANHA, nome: "Manhã" },
                                    { valor: PeriodoDeAtendimento.TARDE, nome: "Tarde" },
                                    { valor: PeriodoDeAtendimento.NOITE, nome: "Noite" },
                                ].map((periodo) => (
                                    <button
                                        key={periodo.valor}
                                        type="button"
                                        onClick={() => setEditarPeriodo(periodo.valor)}
                                        className={`border border-verde-escuro rounded-lg py-2 ${editarPeriodo === periodo.valor
                                            ? "bg-verde-escuro text-white"
                                            : ""
                                            }`}
                                    >
                                        {periodo.nome}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Nova sala */}
                        <div className="flex flex-col gap-2">
                            <label className="font-medium">
                                Nova sala de atendimento
                            </label>

                            <div className="grid grid-cols-5 gap-2">
                                {Array.from(
                                    {
                                        length: localSelecionado?.quantidadeDeSalas ?? 0,
                                    },
                                    (_, index) => {
                                        const numeroSala = index + 1

                                        return (
                                            <button
                                                key={numeroSala}
                                                type="button"
                                                onClick={() => setEditarSala(numeroSala)}
                                                className={`border border-verde-escuro rounded-lg py-2 ${editarSala === numeroSala
                                                    ? "bg-verde-escuro text-white"
                                                    : ""
                                                    }`}
                                            >
                                                Sala {numeroSala}
                                            </button>
                                        )
                                    }
                                )}
                            </div>
                        </div>

                        {/* Ações */}
                        <div className="flex justify-end gap-3 mt-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setDialogAtualizarAgendamentoPrestador(false)
                                    setAgendamentoAtual(null)
                                }}
                                className="border rounded-lg px-4 py-2"
                            >
                                Cancelar
                            </button>

                            <button
                                type="button"
                                onClick={atualizarAgendamento}
                                disabled={
                                    !editarData ||
                                    !editarSala ||
                                    carregandoEdicao
                                }
                                className="bg-verde-escuro text-white rounded-lg px-4 py-2 disabled:opacity-50"
                            >
                                {carregandoEdicao
                                    ? "Salvando..."
                                    : "Salvar alterações"}
                            </button>
                        </div>
                    </div>
                )}
            </Dialog>

            {/* Diálogo de confirmação */}
            <DialogPersonalizado
                visivel={dialogConfirmacao}
                titulo="Confirmar agendamento"
                mensagem={`Deseja cadastrar o atendimento de ${prestadorAtual?.nome} para o dia ${dataSelecionada?.toLocaleDateString("pt-BR")
                    }, na ${salaDeAtendimento ? `Sala ${salaDeAtendimento}` : ""}?`}
                textoConfirmar={carregandoCadastro ? "Cadastrando..." : "Confirmar"}
                textoCancelar="Cancelar"
                aoConfirmar={cadastrarAgendamento}
                aoCancelar={cancelarCadastro}
            />

            {/* Diálogo de resultado */}
            <DialogPersonalizado
                visivel={dialogResultado}
                titulo={tituloResultado}
                mensagem={mensagemResultado}
                textoConfirmar="Fechar"
                mostrarCancelar={false}
                aoConfirmar={() => setDialogResultado(false)}
                aoCancelar={() => setDialogResultado(false)}
            />

            {/* Dialog de excluir um prestador */}
            <Dialog
                header="Confirmar exclusão"
                visible={dialogConfirmarExclusao}
                onHide={() => {
                    setDialogConfirmarExclusao(false)
                    setAgendamentoParaExcluir(null)
                }}
                modal
                closable
                draggable={false}
                className="w-[90%] max-w-[420px]"
            >
                <div className="flex flex-col gap-5">

                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-600">
                            <FaRegTrashAlt size={22} />
                        </div>

                        <p className="text-gray-600 text-sm">
                            Tem certeza de que deseja excluir este agendamento?
                            <span className="block mt-1 font-semibold text-red-600">
                                Essa ação não poderá ser desfeita.
                            </span>
                        </p>
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                setDialogConfirmarExclusao(false)
                                setAgendamentoParaExcluir(null)
                            }}
                            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
                        >
                            Cancelar
                        </button>

                        <button
                            type="button"
                            disabled={agendamentoParaExcluir === null}
                            onClick={() => {
                                if (agendamentoParaExcluir !== null) {
                                    excluirAgendamentoDePrestador(agendamentoParaExcluir)
                                }
                            }}
                            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 transition"
                        >
                            Sim, excluir
                        </button>
                    </div>

                </div>
            </Dialog>

            <Dialog
                header={`Gerar PDF do Agendamento ${localSelecionado?.nome ? `do ${localSelecionado.nome}` : `de Todos os Locais`}`}
                // header={`Gerar PDF do Agendamento do ${localSelecionado?.nome ? localSelecionado.nome: 'gera'}`}
                visible={dialogGerarPdfAgendaDePrestadores}
                className="max-w-[700px] w-full"
                onHide={() => {
                    setDialogGerarPdfAgendaDePrestadores(false)
                    setDataDeInicio('')
                    setDataDeFim('')
                }}
            >
                <div className="flex flex-col gap-4">
                    <CalendarioPeriodo
                        dataDeInicio={dataDeInicio}
                        dataDeFim={dataDeFim}
                        setDataDeInicio={setDataDeInicio}
                        setDataDeFim={setDataDeFim}
                    />
                    <div className="p-4 border border-verde-escuro rounded-lg flex flex-col gap-2 text-verde-escuro">
                        <InputData icone={<BsCalendar2Date />} id="dataDeInicio" label="Data de Início" nome="dataDeInicio" placeholder="Informe a data de Inicio" setValor={setDataDeInicio} valor={dataDeInicio} />
                        <InputData icone={<BsCalendar2Date />} id="dataDeFim" label="Data de Fim" nome="dataDeFim" placeholder="Informe a data do fim" setValor={setDataDeFim} valor={dataDeFim} />
                        <button
                            onClick={gerarPdfAgendaDePrestadores}
                            className="flex items-center justify-center gap-2 bg-verde-escuro text-white mt-4 border border-verde-escuro cursor-pointer transition-all duration-300 font-bold text-lg py-2 rounded-lg"
                        >
                            <FaRegCalendarAlt />
                            <p>Gerar PDF</p>
                        </button>
                    </div>
                </div>
            </Dialog>

        </Template >
    )
}