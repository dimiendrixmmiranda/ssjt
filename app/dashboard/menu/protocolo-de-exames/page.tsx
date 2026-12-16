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
import FormularioPaciente from "@/components/componentesProtocoloDeExames/FormularioPaciente";
import ListaPacientes from "@/components/componentesProtocoloDeExames/ListaDePacientes";
import ListaDeProtocolos from "@/components/componentesProtocoloDeExames/ListaDeProtocolos";
import GeracaoDePDF from "@/components/componentesProtocoloDeExames/GeracaoDePDF";
import { useUsuarioLogado } from "@/hooks/useUsuarioLogado";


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

export default function Page() {
    const { prestadores, carregandoPrestadores } = usePrestadores()
    const { procedimentos } = useProcedimentos()
    const { locais } = useLocais()
    const { buscarProtocolos, protocolos, atualizarProtocoloNaLista, removerProtocoloDaLista } = useProtocoloDeExame()
    const { agentes } = useAgentesComunitarios()
    const { usuarioLogado } = useUsuarioLogado()

    const localMunicipal = locais.filter(local => local.atendimentoDentroOuForaDoMunicipio == 'DENTRO_DO_MUNICIPIO')

    const [dialogCriarNovoProtocolo, setDialogCriarNovoProtocolo] = useState(false);
    const [prestadorSelecionado, setPrestadorSelecionado] = useState<any>(null)
    const [buscaPrestador, setBuscaPrestador] = useState('')
    const [dataDaRealizacaoDoExame, setDataDaRealizacaoDoExame] = useState("")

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

    const opcoesAgentesComunitarios = [
        { valor: "", label: "Selecione o agente comunitário" },
        { valor: "TODOS", label: "Todos" },
        ...agentes.map((agente) => ({
            valor: String(agente.id),
            label: agente.nome
        }))
    ]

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
            await buscarProtocolos()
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
                        <button
                            className={`flex items-center gap-2 rounded-lg px-4 h-[45px] bg-verde-escuro text-white font-bold ${usuarioLogado?.tipoDeConta === 'AGENTE_COMUNITARIO' ? 'opacity-50' : 'opacity-100'}`}
                            onClick={() => setDialogCriarNovoProtocolo(true)}
                            disabled={usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO'}
                        >
                            <FaPlus />
                            <p>Criar novo protocolo</p>
                        </button>
                    </div>
                </div>

                <ListaDeProtocolos
                    protocolos={protocolos}
                    onVisualizar={(protocolo) => {
                        setProtocoloAtual(protocolo)
                        setDialogProtocoloAtual(true)
                        setAgenteParaGerarProtocolo("")
                        handleLimparFiltrosPacientes()
                        const prestador = prestadores.find(
                            (prest) => prest.id === protocolo.prestadorId
                        )
                        setPrestadorSelecionado(prestador ?? null)
                    }}
                />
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
                <div className="flex flex-col gap-4">
                    {usuarioLogado?.tipoDeConta != "AGENTE_COMUNITARIO" && protocoloAtual && (
                        <FormularioPaciente
                            protocoloId={protocoloAtual.id}
                            procedimentos={procedimentos}
                            opcoesTipoDeExame={opcoesTipoDeExame}
                            opcoesAgentesComunitarios={opcoesAgentesComunitarios}
                            onPacienteAdicionado={(protocolo) => {
                                setProtocoloAtual(protocolo)
                                atualizarProtocoloNaLista(protocolo)
                            }}
                            onResultado={(titulo, mensagem) => {
                                setTituloResultado(titulo)
                                setMensagemResultado(mensagem)
                                setDialogResultado(true)
                            }}
                        />
                    )}

                    {
                        usuarioLogado?.tipoDeConta != "AGENTE_COMUNITARIO" && (
                            <div className="flex justify-start">
                                <button
                                    type="button"
                                    onClick={() => setDialogExcluir(true)}
                                    className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600"
                                >
                                    <HiMiniTrash className="text-2xl" />
                                    <p>Excluir protocolo</p>
                                </button>
                            </div>
                        )
                    }

                    {protocoloAtual && (
                        <ListaPacientes
                            pacientes={protocoloAtual.listaDePacientes}
                            nomePrestador={protocoloAtual.prestador.nome}
                            agentes={agentes}
                            onSolicitarExclusao={(paciente) => {
                                setPacienteParaExcluir(paciente)
                                setDialogExcluirPaciente(true)
                            }}
                        />
                    )}

                    {protocoloAtual && (
                        <GeracaoDePDF
                            protocolo={protocoloAtual}
                            agentes={agentes}
                        />
                    )}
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