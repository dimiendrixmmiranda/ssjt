'use client'
import { SiModelcontextprotocol } from "react-icons/si";
import Template from "../Template";
import { FaPlus } from "react-icons/fa";
import { Dialog } from 'primereact/dialog';
import { useState } from "react";
import { usePrestadores } from "@/hooks/usePrestadores";
import InputSelect from "@/components/inputs/InputSelect";
import { AiOutlineClear, AiOutlineSelect } from "react-icons/ai";
import InputData from "@/components/inputs/InputData";
import { HiOutlineCalendarDateRange } from "react-icons/hi2";
import InputTexto from "@/components/inputs/InputTexto";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { AtendimentoDentroOuForaDoMunicipio, Local, Procedimento, TipoDeAtendimentoDoPrestador } from "@/generated/prisma/client";
import { useProcedimentos } from "@/hooks/useProcedimentos";
import { HiSaveAs } from "react-icons/hi";
import { useLocais } from "@/hooks/useListaDeLocais";
import { opcoesDeLocais } from "@/constants/dados";
import { useProtocoloDeExame } from "@/hooks/useProtocoloDeExames";
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado";
import { BsBuilding } from "react-icons/bs";
import { TbEyeCog } from "react-icons/tb";
import { ProtocoloDeExame } from "@/generated/prisma/browser";

export default function Page() {
    const { prestadores } = usePrestadores()
    const { procedimentos } = useProcedimentos()
    const { locais } = useLocais()
    const { buscarProtocolos, protocolos } = useProtocoloDeExame()

    const localMunicipal = locais.filter(local => local.atendimentoDentroOuForaDoMunicipio == 'DENTRO_DO_MUNICIPIO')

    const [dialogCriarNovoProtocolo, setDialogCriarNovoProtocolo] = useState(false);
    const [prestadorSelecionado, setPrestadorSelecionado] = useState<any>(null)
    const [buscaPrestador, setBuscaPrestador] = useState('')
    const [dataDaRealizacaoDoExame, setDataDaRealizacaoDoExame] = useState("")
    const [inputNomeDoPaciente, setInputNomeDoPaciente] = useState("")
    const [dataDeNascimentoDoPaciente, setDataDeNascimentoDoPaciente] = useState("")
    const [tipoDoExameRealizado, setTipoDoExameRealizado] = useState("")
    const [listaDeTiposDoExameRealizado, setListaDeTiposDoExameRealizado] = useState<string[]>([])

    const [unidadeDeAtendimento, setUnidadeDeAtendimento] = useState<number | null>(null)
    const [tituloResultado, setTituloResultado] = useState("")
    const [mensagemResultado, setMensagemResultado] = useState("")

    const [dialogConfirmacao, setDialogConfirmacao] = useState(false)
    const [dialogResultado, setDialogResultado] = useState(false)
    const [dialogAtualizar, setDialogAtualizar] = useState(false)
    const [dialogStatus, setDialogStatus] = useState(false)
    const [dialogExcluir, setDialogExcluir] = useState(false)
    const [carregando, setCarregando] = useState(false)

    const [protocoloAtual, setProtocoloAtual] = useState<ProtocoloDeExame | null>(null)
    const [dialogProtocoloAtual, setDialogProtocoloAtual] = useState(false);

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
                ? [{
                    valor: prestadorSelecionado.local.id,
                    label: prestadorSelecionado.local.nome
                }]
                : []
            : [])
    ]

    console.log(opcoesLocalRealizacaoDoExame)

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
    console.log(protocolos)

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
                                                        <h4 className="font-bold text-5xl">44 Pacientes</h4>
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


            <Dialog header="Protocolo Ribeiro Serviços Médicos - 22/02/2026" visible={dialogProtocoloAtual} className="w-[90%] max-w-[1200px] h-[95%]" onHide={() => { if (!dialogProtocoloAtual) return; setDialogProtocoloAtual(false); }}>
                <div className="flex flex-col h-full gap-6">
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
                                                        className="text-red-500 hover:text-red-700 transition ml-auto"
                                                        title="Remover prestador"
                                                    >
                                                        <button>X</button>
                                                    </button>
                                                </div>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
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
                                type="submit"
                                disabled={carregando}
                                className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde disabled:opacity-50"
                            >
                                <HiSaveAs className="text-2xl" />
                                <p>Salvar</p>
                            </button>
                        </div>
                    </div>
                    <div className="rounded-lg border border-verde text-black p-4 h-full">
                        <h3 className="font-bold text-2xl">Lista de pacientes</h3>

                    </div>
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
        </Template>
    )
}