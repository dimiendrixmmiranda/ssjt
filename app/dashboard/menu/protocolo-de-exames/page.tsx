'use client'
import { SiModelcontextprotocol } from "react-icons/si";
import Template from "../Template";
import { FaFilePdf, FaPlus } from "react-icons/fa";
import { Dialog } from 'primereact/dialog';
import { useMemo, useState } from "react";
import { usePrestadores } from "@/hooks/usePrestadores";
import InputSelect from "@/components/inputs/InputSelect";
import { AiOutlineClear, AiOutlineSelect } from "react-icons/ai";
import InputData from "@/components/inputs/InputData";
import { HiMiniTrash, HiOutlineCalendarDateRange } from "react-icons/hi2";
import InputTexto from "@/components/inputs/InputTexto";
import { MdDriveFileRenameOutline, MdOutlineFilterList, MdOutlineFilterListOff } from "react-icons/md";
import { useProcedimentos } from "@/hooks/useProcedimentos";
import { HiSaveAs } from "react-icons/hi";
import { useLocais } from "@/hooks/useListaDeLocais";
import { opcoesDeLocais } from "@/constants/dados";
import { useProtocoloDeExame } from "@/hooks/useProtocoloDeExames";
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado";
import { BsBuilding } from "react-icons/bs";
import { TbEyeCog } from "react-icons/tb";
import { useAgentesComunitarios } from "@/hooks/useAgentesComunitarios";

import { Prisma } from "@/generated/prisma/client"
import { PiFilePdfBold } from "react-icons/pi";

import { PDFDownloadLink } from "@react-pdf/renderer"
import ProtocoloDeExamesPDF from "@/components/pdf/protocoloDeExames/ProtocoloDeExamesPDF"
import ProtocoloDeExamesPorAgentePDF from "@/components/pdf/protocoloDeExamesPorAgente/ProtocoloDeExamesPorAgentePDF";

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

export default function Page() {
    const { prestadores, carregandoPrestadores } = usePrestadores()
    const { procedimentos } = useProcedimentos()
    const { locais } = useLocais()
    const { buscarProtocolos, protocolos, atualizarProtocoloNaLista, removerProtocoloDaLista } = useProtocoloDeExame()
    const { agentes } = useAgentesComunitarios()

    console.log(protocolos)

    const localMunicipal = locais.filter(local => local.atendimentoDentroOuForaDoMunicipio == 'DENTRO_DO_MUNICIPIO')

    const [dialogCriarNovoProtocolo, setDialogCriarNovoProtocolo] = useState(false);
    const [prestadorSelecionado, setPrestadorSelecionado] = useState<any>(null)
    const [buscaPrestador, setBuscaPrestador] = useState('')
    const [dataDaRealizacaoDoExame, setDataDaRealizacaoDoExame] = useState("")
    const [inputNomeDoPaciente, setInputNomeDoPaciente] = useState("")
    const [dataDeNascimentoDoPaciente, setDataDeNascimentoDoPaciente] = useState("")
    const [tipoDoExameRealizado, setTipoDoExameRealizado] = useState("")
    const [listaDeTiposDoExameRealizado, setListaDeTiposDoExameRealizado] = useState<string[]>([])
    const [endereco, setEndereco] = useState("")
    const [agenteComunitarioSelecionado, setAgenteComunitarioSelecionado] = useState("")

    const [unidadeDeAtendimento, setUnidadeDeAtendimento] = useState<number | null>(null)
    const [tituloResultado, setTituloResultado] = useState("")
    const [mensagemResultado, setMensagemResultado] = useState("")

    const [dialogConfirmacao, setDialogConfirmacao] = useState(false)
    const [dialogResultado, setDialogResultado] = useState(false)
    const [dialogAtualizar, setDialogAtualizar] = useState(false)
    const [dialogStatus, setDialogStatus] = useState(false)
    const [dialogExcluir, setDialogExcluir] = useState(false)
    const [carregando, setCarregando] = useState(false)

    const [protocoloAtual, setProtocoloAtual] = useState<ProtocoloComRelacionamentos | null>(null)
    const [dialogProtocoloAtual, setDialogProtocoloAtual] = useState(false);

    const [agenteParaGerarProtocolo, setAgenteParaGerarProtocolo] = useState("")

    const [dialogExcluirPaciente, setDialogExcluirPaciente] = useState(false)
    const [pacienteParaExcluir, setPacienteParaExcluir] = useState<{ id: number; nome: string } | null>(null)

    const [carregandoExclusao, setCarregandoExclusao] = useState(false);

    const [filtroNomePaciente, setFiltroNomePaciente] = useState("")
    const [filtroDataNascimento, setFiltroDataNascimento] = useState("")

    const [nomePacienteAplicado, setNomePacienteAplicado] = useState("")
    const [dataNascimentoAplicada, setDataNascimentoAplicada] = useState("")

    const handleFiltrarPacientes = () => {
        setNomePacienteAplicado(filtroNomePaciente.trim())
        setDataNascimentoAplicada(filtroDataNascimento.trim())
    }

    const handleLimparFiltrosPacientes = () => {
        setFiltroNomePaciente("")
        setFiltroDataNascimento("")

        setNomePacienteAplicado("")
        setDataNascimentoAplicada("")
    }

    const pacientesFiltrados = useMemo(() => {
        const pacientes = protocoloAtual?.listaDePacientes ?? []

        const nomeBusca = nomePacienteAplicado
            .trim()
            .toLocaleLowerCase("pt-BR")

        const dataBusca = dataNascimentoAplicada
            .replace(/\D/g, "")

        return pacientes.filter((paciente) => {
            // Filtro pelo nome
            const correspondeNome =
                paciente.nomeDoPaciente
                    .toLocaleLowerCase("pt-BR")
                    .includes(nomeBusca)

            // Formata a data de nascimento para DD/MM/AAAA
            const dataNascimentoFormatada = new Date(
                paciente.dataDeNascimento
            ).toLocaleDateString("pt-BR", {
                timeZone: "UTC",
            })

            // Permite pesquisar a data com ou sem barras
            const dataNascimentoNumerica =
                dataNascimentoFormatada.replace(/\D/g, "")

            const correspondeData =
                dataBusca === "" ||
                dataNascimentoNumerica.includes(dataBusca)

            return correspondeNome && correspondeData
        })
    }, [
        protocoloAtual?.listaDePacientes,
        nomePacienteAplicado,
        dataNascimentoAplicada,
    ])

    const prestadoresFiltrados = prestadores.filter((prestador) =>
        prestador.nome
            .toLowerCase()
            .includes(buscaPrestador.toLowerCase())
    )

    const opcoesTipoDeExame = [
        {
            valor: '',
            label: "Selecione"
        },
        ...(prestadorSelecionado?.procedimentos ?? []).map((item: any) => ({
            valor: String(item.procedimento.id),
            label: item.procedimento.nome
        }))
    ]

    const opcoesLocaisMunicipais = opcoesDeLocais(localMunicipal)

    const opcoesLocalRealizacaoDoExame = [
        ...(prestadorSelecionado?.tipoDeAtendimento === "ITINERANTE" ||
            prestadorSelecionado?.tipoDeAtendimento === "AMBOS"
            ? opcoesLocaisMunicipais
            : []),

        ...(prestadorSelecionado?.tipoDeAtendimento === "EXTERNO" ||
            prestadorSelecionado?.tipoDeAtendimento === "AMBOS"
            ? prestadorSelecionado?.local
                ? [
                    {
                        valor: '',
                        label: "Selecione"
                    },
                    {
                        valor: prestadorSelecionado.local.id,
                        label: prestadorSelecionado.local.nome
                    }
                ]
                : []
            : [])
    ]

    const limparFormulario = () => {
        setPrestadorSelecionado(null)
        setBuscaPrestador("")
        setUnidadeDeAtendimento(null)
        setDataDaRealizacaoDoExame("")
        setAgenteComunitarioSelecionado("")
        setEndereco("")
    }


    async function cadastrarNovoProtocolo() {
        setDialogConfirmacao(false)

        try {
            setCarregando(true)

            const resposta = await fetch("/api/protocolo-de-exames", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    prestadorId: prestadorSelecionado.id,
                    unidadeDeAtendimentoId: unidadeDeAtendimento,
                    dataDaRealizacaoDoExame,
                }),
            })

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro || "Não foi possível cadastrar o protocolo."
                )
            }

            setTituloResultado("Cadastro realizado!")
            setMensagemResultado("Protocolo de exame cadastrado com sucesso!")

            limparFormulario()
            setDialogCriarNovoProtocolo(false)

            await buscarProtocolos()

        } catch (erro) {
            console.error("Erro ao cadastrar protocolo:", erro)

            setTituloResultado("Erro ao cadastrar")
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

    async function adicionarPacienteAoProtocolo() {
        if (!protocoloAtual) {
            setTituloResultado("Erro")
            setMensagemResultado("Nenhum protocolo foi selecionado.")
            setDialogResultado(true)
            return
        }

        if (
            !inputNomeDoPaciente.trim() ||
            !dataDeNascimentoDoPaciente ||
            listaDeTiposDoExameRealizado.length === 0
        ) {
            setTituloResultado("Campos obrigatórios")
            setMensagemResultado(
                "Informe o nome, a data de nascimento e pelo menos um tipo de exame."
            )
            setDialogResultado(true)
            return
        }

        // Converte os IDs dos procedimentos em seus respectivos nomes
        const tiposDeExames = listaDeTiposDoExameRealizado
            .map(id => procedimentos.find(
                procedimento => String(procedimento.id) === String(id)
            )?.nome)
            .filter((nome): nome is string => Boolean(nome))

        if (tiposDeExames.length !== listaDeTiposDoExameRealizado.length) {
            setTituloResultado("Erro")
            setMensagemResultado("Não foi possível identificar todos os exames selecionados.")
            setDialogResultado(true)
            return
        }

        try {
            setCarregando(true)

            const resposta = await fetch(
                `/api/protocolo-de-exames/${protocoloAtual.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        listaDePacientes: [
                            {
                                nomeDoPaciente: inputNomeDoPaciente.trim(),
                                dataDeNascimento: dataDeNascimentoDoPaciente,
                                tiposDeExames,
                                endereco,
                                agenteComunitarioId: agenteComunitarioSelecionado
                                    ? Number(agenteComunitarioSelecionado)
                                    : null,
                                recebido: false,
                            }
                        ]
                    })
                }
            )

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro || "Não foi possível adicionar o paciente."
                )
            }



            // Limpa os campos do paciente
            setInputNomeDoPaciente("")
            setDataDeNascimentoDoPaciente("")
            setTipoDoExameRealizado("")
            setListaDeTiposDoExameRealizado([])
            setAgenteComunitarioSelecionado('')
            setEndereco("")

            setProtocoloAtual(resultado.protocolo)
            atualizarProtocoloNaLista(resultado.protocolo)

            setTituloResultado("Cadastro realizado!")
            setMensagemResultado(
                "Paciente adicionado ao protocolo com sucesso."
            )

        } catch (erro) {
            console.error("Erro ao adicionar paciente:", erro)

            setTituloResultado("Erro ao adicionar paciente")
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


    const opcoesAgentesComunitarios = [
        { valor: "", label: "Selecione o agente comunitário" },
        { valor: "TODOS", label: "Todos" },
        ...agentes.map((agente) => ({
            valor: String(agente.id),
            label: agente.nome
        }))
    ]

    const pacientesParaGerarProtocolo =
        protocoloAtual?.listaDePacientes.filter((paciente) => {
            // Ignora pacientes sem exames vinculados
            if (
                !Array.isArray(paciente.tiposDeExames) ||
                paciente.tiposDeExames.length === 0
            ) {
                return false
            }

            // Se selecionou todos os agentes, inclui todos
            if (agenteParaGerarProtocolo === "TODOS") {
                return true
            }

            // Se selecionou um agente específico
            return (
                agenteParaGerarProtocolo !== "" &&
                paciente.agenteComunitarioId ===
                Number(agenteParaGerarProtocolo)
            )
        }) ?? []

    async function excluirProtocolo() {
        if (!protocoloAtual) return

        try {
            setCarregando(true)

            const resposta = await fetch(
                `/api/protocolo-de-exames/${protocoloAtual.id}`,
                {
                    method: "DELETE"
                }
            )

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(resultado.erro)
            }

            setDialogProtocoloAtual(false)
            setProtocoloAtual(null)

            if (protocoloAtual) {
                atualizarProtocoloNaLista({
                    ...protocoloAtual,
                    listaDePacientes:
                        protocoloAtual.listaDePacientes.filter(
                            (paciente) =>
                                paciente.id !== pacienteParaExcluir?.id
                        )
                })
            }

            setTituloResultado("Protocolo excluído!")
            setMensagemResultado("O protocolo e seus registros foram excluídos com sucesso.")

        } catch (erro) {
            setTituloResultado("Erro ao excluir protocolo")
            setMensagemResultado(
                erro instanceof Error ? erro.message : "Erro inesperado."
            )
        } finally {
            setCarregando(false)
            setDialogResultado(true)
        }
    }


    async function excluirPacienteDoProtocolo() {
        if (!protocoloAtual || !pacienteParaExcluir) return;

        try {
            setCarregandoExclusao(true);

            const resposta = await fetch(
                `/api/protocolo-de-exames/${protocoloAtual.id}/pacientes/${pacienteParaExcluir.id}`,
                {
                    method: "DELETE",
                }
            );

            const resultado = await resposta.json();

            if (!resposta.ok) {
                throw new Error(
                    resultado.mensagem || "Erro ao excluir paciente."
                );
            }

            // Atualiza a lista exibida no diálogo do protocolo
            setProtocoloAtual((protocoloAnterior) => {
                if (!protocoloAnterior) return null;

                return {
                    ...protocoloAnterior,
                    listaDePacientes: protocoloAnterior.listaDePacientes.filter(
                        (paciente) => paciente.id !== pacienteParaExcluir.id
                    ),
                };
            });

            await buscarProtocolos();

            setDialogExcluirPaciente(false);
            setPacienteParaExcluir(null);

            // Aqui você pode abrir seu DialogPersonalizado
            // informando que o paciente foi excluído.
        } catch (erro) {
            console.error(erro);

            // Aqui você pode abrir seu DialogPersonalizado
            // informando o erro.
        } finally {
            setCarregandoExclusao(false);
        }
    }

    const removerExameSelecionado = (id: string) => {
        setListaDeTiposDoExameRealizado((examesAtuais) =>
            examesAtuais.filter((exame) => exame !== id)
        )
    }

    if (carregandoPrestadores) {
        return (
            <Template>
                <div className="text-verde-escuro flex flex-col justify-center items-center gap-4 min-h-[100vh] max-h-[100vh] overflow-y-scroll p-4">
                    <h3 className="font-bold text-6xl">Carregando...</h3>
                </div>
            </Template>
        )
    }

    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4 h-full">

                {/* Cabeçalho */}
                <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center my-auto gap-2 text-verde-escuro">
                        <SiModelcontextprotocol className="text-5xl" />
                        <div className="flex flex-col">
                            <h3 className="text-3xl font-bold">
                                Protocolo de exames
                            </h3>

                            <p className="-mt-1">
                                Lista de protocolo de exames e detalhes gerais
                            </p>
                        </div>
                    </div>
                    <div>
                        <button className="flex items-center gap-2 rounded-lg px-4 h-[45px] bg-verde-escuro text-white font-bold" onClick={() => setDialogCriarNovoProtocolo(true)}>
                            <FaPlus />
                            <p>Criar novo protocolo</p>
                        </button>
                    </div>
                </div>

                <div>
                    {
                        protocolos.length >= 0 ? (
                            <ul className="grid grid-cols-2 gap-4 3xl:grid-cols-3">
                                {
                                    protocolos.map((protocolo, i) => {
                                        return (
                                            <li key={i} className="rounded-lg border border-verde-escuro p-4 flex flex-col gap-2 relative">
                                                <div className="flex items-center gap-6">
                                                    <div className="text-6xl">
                                                        <BsBuilding />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-4xl">{protocolo.listaDePacientes.length} Pacientes</h4>
                                                    </div>
                                                </div>
                                                <h2 className="font-bold text-xl">{protocolo.prestador.nome}</h2>
                                                <div>
                                                    <p>Local da Realização do Exame: <b>{protocolo.unidadeDeAtendimento.nome}</b></p>
                                                </div>
                                                <div>
                                                    <p>
                                                        Data da Realização do Exame:{" "}
                                                        <b>
                                                            {new Date(protocolo.dataDaRealizacaoDoExame).toLocaleDateString("pt-BR", {
                                                                timeZone: "UTC",
                                                            })}
                                                        </b>
                                                    </p>
                                                </div>
                                                <button
                                                    className="flex items-center justify-center gap-2 bg-white border border-verde-escuro cursor-pointer transition-all duration-300 font-bold text-lg py-2 rounded-lg hover:bg-verde-escuro hover:text-white"
                                                    onClick={() => {
                                                        setProtocoloAtual(protocolo)
                                                        setDialogProtocoloAtual(true)
                                                        setAgenteParaGerarProtocolo("")

                                                        handleLimparFiltrosPacientes()

                                                        const prestador = prestadores.find(
                                                            prest => prest.id === protocolo.prestadorId
                                                        )

                                                        setPrestadorSelecionado(prestador ?? null)
                                                    }}
                                                >
                                                    <TbEyeCog />
                                                    <p>Visualizar</p>
                                                </button>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        ) : (
                            <div>
                                <p>Sem Protocolo</p>
                            </div>
                        )
                    }
                </div>
            </div>

            <Dialog header="Criar Novo Protocolo" visible={dialogCriarNovoProtocolo} className="w-[90%] max-w-[600px]" onHide={() => { if (!dialogCriarNovoProtocolo) return; setDialogCriarNovoProtocolo(false); }}>
                <div className="flex flex-col gap-4">
                    <div className="mt-auto">
                        <div className="flex flex-col gap-1 relative">
                            <label
                                htmlFor="buscaPrestador"
                                className="font-semibold text-zinc-700"
                            >
                                Prestador
                            </label>

                            <input
                                id="buscaPrestador"
                                type="text"
                                value={
                                    prestadorSelecionado
                                        ? prestadorSelecionado.nome
                                        : buscaPrestador
                                }
                                onChange={(e) => {
                                    setBuscaPrestador(e.target.value)
                                    setPrestadorSelecionado(null)
                                }}
                                placeholder="Digite o nome do prestador..."
                                autoComplete="off"
                                className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                            />

                            {!prestadorSelecionado && buscaPrestador.trim() !== '' && (
                                <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg overflow-hidden">
                                    {prestadoresFiltrados.length > 0 ? (
                                        prestadoresFiltrados.map((prestador) => (
                                            <button
                                                type="button"
                                                key={prestador.id}
                                                onClick={() => {
                                                    setPrestadorSelecionado(prestador)
                                                    setBuscaPrestador('')
                                                }}
                                                className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-zinc-100 transition"
                                            >
                                                <p className="font-semibold text-zinc-800">
                                                    {prestador.nome}
                                                </p>
                                            </button>
                                        ))
                                    ) : (
                                        <div className="px-4 py-3 text-sm text-zinc-500">
                                            Nenhum prestador encontrado.
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        {prestadorSelecionado && (
                            <div className="flex flex-wrap gap-2 mt-2 w-full">
                                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2 w-full">
                                    <span className="text-sm font-semibold text-verde-escuro">
                                        {prestadorSelecionado.nome}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPrestadorSelecionado(null)
                                            setBuscaPrestador('')
                                        }}
                                        className="text-red-500 hover:text-red-700 transition ml-auto"
                                        title="Remover prestador"
                                    >
                                        <span className="text-lg font-bold">×</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                    <InputSelect
                        icone={<AiOutlineSelect />}
                        id="unidadeDeAtendimento"
                        label="Unidade de Atendimento"
                        nome="unidadeDeAtendimento"
                        setValor={setUnidadeDeAtendimento}
                        valor={unidadeDeAtendimento}
                        opcoes={opcoesLocalRealizacaoDoExame}
                    />
                    <div>
                        <InputData icone={<HiOutlineCalendarDateRange />} id="dataDaRealizacaoDoExame" label="Data da Realização do Exame" nome="dataDaRealizacaoDoExame" placeholder="Data da Realização do Exame" setValor={setDataDaRealizacaoDoExame} valor={dataDaRealizacaoDoExame}
                        />
                    </div>
                    <div className="flex items-center gap-3 ml-auto mt-4">
                        <button
                            type="button"
                            onClick={() => {
                                limparFormulario()
                            }}
                            className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600"

                        >
                            <AiOutlineClear className="text-2xl" />
                            <p>Limpar</p>
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                if (!prestadorSelecionado || !unidadeDeAtendimento || !dataDaRealizacaoDoExame) {
                                    setTituloResultado("Campos obrigatórios")
                                    setMensagemResultado("Preencha o prestador, a unidade de atendimento e a data do exame.")
                                    setDialogResultado(true)
                                    return
                                }

                                setDialogConfirmacao(true)
                            }}
                            disabled={carregando}
                            className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde disabled:opacity-50"
                        >
                            <HiSaveAs className="text-2xl" />
                            <p>Salvar</p>
                        </button>
                    </div>

                </div>
            </Dialog>


            <Dialog header={`${prestadorSelecionado?.nome} - ${protocoloAtual?.dataDaRealizacaoDoExame ? new Date(protocoloAtual.dataDaRealizacaoDoExame).toLocaleDateString("pt-BR") : ""}`} visible={dialogProtocoloAtual} className="w-[90%] max-w-[1200px] h-[95%]" onHide={() => { if (!dialogProtocoloAtual) return; setDialogProtocoloAtual(false); }}>
                <div className="flex flex-col h-full gap-6 p-4">
                    <div className="flex flex-col gap-4">
                        <div>
                            <InputTexto
                                icone={<MdDriveFileRenameOutline />}
                                id="nomeDoPaciente"
                                label="Nome do Paciente"
                                nome="nomeDoPaciente"
                                placeholder="Nome do Paciente"
                                setValor={setInputNomeDoPaciente}
                                valor={inputNomeDoPaciente} />
                        </div>
                        <div>
                            <InputData icone={<HiOutlineCalendarDateRange />} id="dataDeNascimento" label="Data de Nascimento do Paciente" nome="dataDeNascimento" placeholder="Data de nascimento do Paciente" setValor={setDataDeNascimentoDoPaciente} valor={dataDeNascimentoDoPaciente}
                            />
                        </div>
                        <div className="flex items-center gap-4">
                            <InputSelect
                                icone={<AiOutlineSelect />}
                                id="tipoDeExame"
                                label="Tipo do Exame Realizado"
                                nome="tipoDoExame"
                                setValor={setTipoDoExameRealizado}
                                valor={tipoDoExameRealizado}
                                opcoes={opcoesTipoDeExame}
                            />
                            <div className="mt-auto">
                                <button
                                    className="flex items-center gap-2 rounded-lg px-4 h-[45px] bg-verde-escuro text-white font-bold"
                                    onClick={() => {
                                        setListaDeTiposDoExameRealizado([...listaDeTiposDoExameRealizado, tipoDoExameRealizado])
                                        setTipoDoExameRealizado("")
                                    }}
                                >
                                    <FaPlus />
                                    <p>Adicionar</p>
                                </button>
                            </div>
                        </div>
                        <div>
                            <ul className="grid grid-cols-2 gap-2">
                                {
                                    listaDeTiposDoExameRealizado.map((exame, i) => {
                                        const procedimento = procedimentos.find(proc => String(proc.id) == String(exame))
                                        return (
                                            <li key={i}>
                                                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2 w-full">
                                                    <span className="text-sm font-semibold text-verde-escuro">
                                                        <p>{procedimento?.nome}</p>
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
                                    })
                                }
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
                                valor={endereco} />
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

                        <div className="flex justify-between items-center">
                            <div>
                                <button
                                    type="button"
                                    onClick={() => setDialogExcluir(true)}
                                    className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600"

                                >
                                    <HiMiniTrash className="text-2xl" />
                                    <p>Excluir protocolo</p>
                                </button>
                            </div>
                            <div className="flex items-center gap-3 ml-auto">
                                <button
                                    type="button"
                                    className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600"

                                >
                                    <AiOutlineClear className="text-2xl" />
                                    <p>Limpar</p>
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
                    </div>
                    <div className="rounded-lg border border-verde text-black p-4 h-full flex flex-col gap-4">
                        <h3 className="font-bold text-2xl">Lista de pacientes</h3>
                        {/* Filtro vai ser aqui */}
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

                                {/* Lista com scroll vertical */}
                                <div className="max-h-[400px] overflow-y-auto">
                                    {pacientesFiltrados.length > 0 ? (
                                        pacientesFiltrados.map((paciente, i) => {
                                            const agente = agentes.find(
                                                agente => agente.id === paciente.agenteComunitarioId
                                            )

                                            return (
                                                <div
                                                    key={paciente.id}
                                                    className="grid grid-cols-[300px_140px_200px_300px_300px_300px_80px] gap-4 w-full border-b p-2"
                                                >
                                                    <div className="capitalize">{paciente.nomeDoPaciente}</div>

                                                    <div>
                                                        {new Date(paciente.dataDeNascimento).toLocaleDateString("pt-BR", {
                                                            timeZone: "UTC",
                                                        })}
                                                    </div>

                                                    <div>{prestadorSelecionado?.nome}</div>

                                                    <div>
                                                        {paciente.tiposDeExames.map((tipo, i) => (
                                                            <div key={i}>{tipo}</div>
                                                        ))}
                                                    </div>
                                                    <div className="capitalize">
                                                        {
                                                            paciente.endereco ? paciente.endereco : 'Nao Informado'
                                                        }
                                                    </div>

                                                    <div>{agente?.nome}</div>

                                                    <div className="flex items-center justify-center">
                                                        <button className="p-2 rounded-lg text-lg font-bold border border-red-500 text-red-500" onClick={() => {
                                                            setPacienteParaExcluir({
                                                                id: paciente.id,
                                                                nome: paciente.nomeDoPaciente,
                                                            });

                                                            setDialogExcluirPaciente(true);
                                                        }}>
                                                            <HiMiniTrash />
                                                        </button>
                                                    </div>
                                                </div>
                                            )
                                        })
                                    ) : (
                                        <p className="p-4">
                                            {protocoloAtual?.listaDePacientes.length === 0
                                                ? "Nenhum paciente adicionado a este protocolo."
                                                : "Nenhum paciente encontrado com os filtros informados."}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {protocoloAtual && (
                        <PDFDownloadLink
                            document={
                                <ProtocoloDeExamesPDF
                                    protocolo={protocoloAtual}
                                    agentes={agentes}
                                />
                            }
                            fileName={`protocolo-de-exames-${protocoloAtual.id}.pdf`}
                            className="w-fit ml-auto"
                        >
                            {({ loading }) => (
                                <button
                                    type="button"
                                    disabled={loading}
                                    className="flex items-center gap-2 rounded-lg px-4 h-[45px] bg-verde-escuro text-white font-bold disabled:opacity-50 ml-auto w-fit"
                                >
                                    <FaFilePdf />
                                    <p>{loading ? "Gerando PDF..." : "Gerar Protocolo"}</p>
                                </button>
                            )}
                        </PDFDownloadLink>
                    )}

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
                                setValor={setAgenteParaGerarProtocolo}
                                valor={agenteParaGerarProtocolo}
                                opcoes={opcoesAgentesComunitarios}
                            />
                        </div>

                        <div className="mt-auto">
                            {protocoloAtual &&
                                agenteParaGerarProtocolo !== "" &&
                                pacientesParaGerarProtocolo.length > 0 ? (
                                <PDFDownloadLink
                                    document={
                                        <ProtocoloDeExamesPorAgentePDF
                                            protocolo={{
                                                ...protocoloAtual,
                                                listaDePacientes:
                                                    pacientesParaGerarProtocolo,
                                            }}
                                            agente={{
                                                id:
                                                    agenteParaGerarProtocolo === "TODOS"
                                                        ? 0
                                                        : Number(agenteParaGerarProtocolo),
                                                nome:
                                                    agenteParaGerarProtocolo === "TODOS"
                                                        ? "Todos os agentes"
                                                        : agentes.find(
                                                            (agente) =>
                                                                agente.id ===
                                                                Number(
                                                                    agenteParaGerarProtocolo
                                                                )
                                                        )?.nome ?? "Agente não identificado",
                                            }}
                                        />
                                    }
                                    fileName={
                                        agenteParaGerarProtocolo === "TODOS"
                                            ? `protocolo-todos-os-agentes-${protocoloAtual.id}.pdf`
                                            : `protocolo-agente-${agenteParaGerarProtocolo}.pdf`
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
                                    className="flex items-center gap-2 rounded-lg px-4 h-[43px] bg-gray-300 text-gray-500 font-bold cursor-not-allowed opacity-60 mt-auto"
                                >
                                    <FaFilePdf />
                                    <p>Gerar Protocolo</p>
                                </button>
                            )}
                        </div>
                    </div>
                    <div className="pb-6" />
                </div>
            </Dialog>

            <DialogPersonalizado
                visivel={dialogConfirmacao}
                titulo="Confirmar cadastro de protocolo"
                mensagem="Deseja realmente cadastrar este protocolo de exame?"
                textoConfirmar="Confirmar"
                textoCancelar="Cancelar"
                mostrarCancelar={true}
                aoConfirmar={cadastrarNovoProtocolo}
                aoCancelar={() => setDialogConfirmacao(false)}
            />

            <DialogPersonalizado
                visivel={dialogResultado}
                titulo={tituloResultado}
                mensagem={mensagemResultado}
                textoConfirmar="Fechar"
                mostrarCancelar={false}
                aoConfirmar={() => setDialogResultado(false)}
                aoCancelar={() => setDialogResultado(false)}
            />

            <DialogPersonalizado
                visivel={dialogExcluir}
                titulo="Excluir protocolo"
                mensagem="Tem certeza que deseja excluir este protocolo? Todos os pacientes vinculados a ele também serão excluídos. Esta ação não poderá ser desfeita."
                textoConfirmar="Excluir"
                textoCancelar="Cancelar"
                mostrarCancelar={true}
                aoConfirmar={() => {
                    setDialogExcluir(false)
                    excluirProtocolo()
                }}
                aoCancelar={() => setDialogExcluir(false)}
            />

            <Dialog
                header="Excluir paciente"
                visible={dialogExcluirPaciente}
                className="max-w-[450px] w-full"
                onHide={() => {
                    if (carregandoExclusao) return;

                    setDialogExcluirPaciente(false);
                    setPacienteParaExcluir(null);
                }}
            >
                <div className="flex flex-col gap-4">
                    <p>
                        Tem certeza que deseja excluir o paciente{" "}
                        <strong>{pacienteParaExcluir?.nome}</strong> deste protocolo?
                    </p>

                    <p className="text-sm text-gray-500">
                        Essa ação não poderá ser desfeita.
                    </p>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            disabled={carregandoExclusao}
                            onClick={() => {
                                setDialogExcluirPaciente(false);
                                setPacienteParaExcluir(null);
                            }}
                            className="px-4 py-2 rounded border"
                        >
                            Cancelar
                        </button>

                        <button
                            type="button"
                            disabled={carregandoExclusao}
                            onClick={excluirPacienteDoProtocolo}
                            className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                        >
                            {carregandoExclusao ? "Excluindo..." : "Excluir"}
                        </button>
                    </div>
                </div>
            </Dialog>
        </Template>
    )
}