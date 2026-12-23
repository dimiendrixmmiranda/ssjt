
'use client'

import { FaEdit, FaList, FaRegBuilding, FaTrash } from "react-icons/fa"
import Template from "../Template"
import { FormEvent, useState } from "react"
import { HiOutlinePencilAlt, HiSaveAs } from "react-icons/hi"
import InputTexto from "@/components/inputs/InputTexto"
import { AiOutlineClear } from "react-icons/ai"
import { useAgentesComunitarios } from "@/hooks/useAgentesComunitarios"
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado"
import { Dialog } from "primereact/dialog"
import { AgenteComunitario } from "@/generated/prisma/client"
import { CORES_PRESTADORES, opcoesDeLocais } from "@/constants/dados"
import { useLocais } from "@/hooks/useListaDeLocais"
import { MdOutlineFilterList, MdOutlineFilterListOff, MdOutlineLocationCity, MdSearch } from "react-icons/md"
import InputSelect from "@/components/inputs/InputSelect"
import MapaAgentes from "@/components/mapa/MapaAgentes"
import { HiOutlineCalendarDateRange } from "react-icons/hi2"
import { PacienteComRelacoes, usePacientes } from "@/hooks/usePacientes"
import { Paginator } from 'primereact/paginator';
import dynamic from "next/dynamic"
import type { AreaParaMapa } from "@/components/mapa/MapaAreasDeAtuacao"
import { AgenteComunitarioComAreas } from "@/hooks/useAgentesComunitarios"

const EditorMapaAreas = dynamic(
    () => import("@/components/mapa/EditorMapaAreas"),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-[450px] flex items-center justify-center bg-gray-100 rounded-xl">
                Carregando mapa...
            </div>
        )
    }
)

export default function Page() {
    const { locais } = useLocais()
    const { pacientes } = usePacientes()

    const [nome, setNome] = useState("")
    const [inputCor, setInputCor] = useState("")
    const [visibleDialogAlterarAgente, setVisibleDialogAlterarAgente] = useState(false)
    const [agenteAtual, setAgenteAtual] = useState<AgenteComunitario | null>(null)

    const [first, setFirst] = useState(0)
    const [rows, setRows] = useState(6)
    const onPageChange = (event: {
        first: number
        rows: number
    }) => {
        setFirst(event.first)
        setRows(event.rows)
    }

    const {
        agentes,
        buscarAgentes,
        carregando: carregandoLista
    } = useAgentesComunitarios()

    console.log(agentes)

    const pacientesNoMapa = pacientes.filter(
        (paciente) =>
            paciente.latitude != null &&
            paciente.longitude != null
    )

    const [carregando, setCarregando] = useState(false)

    const [dialogConfirmacao, setDialogConfirmacao] = useState(false)
    const [dialogResultado, setDialogResultado] = useState(false)

    const [tituloResultado, setTituloResultado] = useState("")
    const [mensagemResultado, setMensagemResultado] = useState("")

    const [inputAlterarNome, setInputAlterarNome] = useState("")
    const [inputAlterarCor, setInputAlterarCor] = useState("")

    const locaisMunicipais = locais.filter(local => local.atendimentoDentroOuForaDoMunicipio == 'DENTRO_DO_MUNICIPIO')
    const opcoesDeLocaisNoMunicipio = opcoesDeLocais(locaisMunicipais)
    const [unidadeDeOrigem, setUnidadeDeOrigem] = useState<number | null>(null)

    // Valores digitados
    const [filtroNome, setFiltroNome] = useState("")
    const [filtroDataNascimento, setFiltroDataNascimento] = useState("")

    // Valores aplicados
    const [nomeAplicado, setNomeAplicado] = useState("")
    const [dataNascimentoAplicada, setDataNascimentoAplicada] = useState("")
    const [pesquisaRealizada, setPesquisaRealizada] = useState(false)

    const [pacienteEncontrado, setPacienteEncontrado] = useState<PacienteComRelacoes | null>(null)

    const [areasSelecionadas, setAreasSelecionadas] = useState<AreaParaMapa[]>([])

    const handleFiltrar = () => {
        if (!filtroNome.trim() && !filtroDataNascimento) {
            alert("Informe o nome do paciente ou a data de nascimento.")
            return
        }

        const resultado = pacientesNoMapa.find((paciente) => {
            const nomeCorresponde = filtroNome.trim()
                ? paciente.nomeDoPaciente
                    .toLowerCase()
                    .includes(filtroNome.trim().toLowerCase())
                : true

            const dataCorresponde = filtroDataNascimento
                ? new Date(paciente.dataDeNascimento)
                    .toISOString()
                    .slice(0, 10) === filtroDataNascimento
                : true

            return nomeCorresponde && dataCorresponde
        })

        setNomeAplicado(filtroNome)
        setDataNascimentoAplicada(filtroDataNascimento)
        setPesquisaRealizada(true)

        setPacienteEncontrado(resultado ?? null)

        if (!resultado) {
            alert("Nenhum paciente com esses dados foi encontrado no mapa.")
        }
    }

    const handleLimparFiltros = () => {
        setFiltroNome("")
        setFiltroDataNascimento("")
        setNomeAplicado("")
        setDataNascimentoAplicada("")
        setPesquisaRealizada(false)
        setPacienteEncontrado(null)
    }

    // Limpar formulário
    function limparFormulario() {
        setNome("")
    }

    // Validar formulário e abrir confirmação
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!nome.trim()) {
            setTituloResultado("Campo obrigatório")
            setMensagemResultado("Informe o nome do agente comunitário.")
            setDialogResultado(true)
            return
        }

        setDialogConfirmacao(true)
    }

    // Cadastrar agente comunitário
    async function cadastrarAgente() {
        try {
            setCarregando(true)
            setDialogConfirmacao(false)

            const resposta = await fetch("/api/criar-agente-comunitario", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome: nome.trim()
                })
            })

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro || "Não foi possível cadastrar o agente."
                )
            }

            await buscarAgentes()

            limparFormulario()

            setTituloResultado("Cadastro realizado!")
            setMensagemResultado(
                resultado.mensagem || "Agente comunitário cadastrado com sucesso!"
            )

        } catch (erro) {
            console.error("Erro ao cadastrar agente:", erro)

            setTituloResultado("Erro ao cadastrar agente")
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


    async function alterarAgente() {
        if (!agenteAtual) return

        try {
            setCarregando(true)

            const resposta = await fetch(
                `/api/criar-agente-comunitario/${agenteAtual.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        nome: inputAlterarNome.trim(),
                        unidadeDeOrigemId: unidadeDeOrigem,
                        cor: inputAlterarCor,
                        areas: areasSelecionadas
                    })
                }
            )

            const resultado = await resposta.json()

            if (!resposta.ok) {
                throw new Error(resultado.erro)
            }

            await buscarAgentes()

            setVisibleDialogAlterarAgente(false)

            setTituloResultado("Alteração realizada!")
            setMensagemResultado(resultado.mensagem)

        } catch (erro) {
            console.error("Erro ao alterar agente:", erro)

            setTituloResultado("Erro ao alterar agente")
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

    const corEstaEmUso = (
        cor: string,
        agenteIdIgnorado?: number
    ) => {
        return agentes.some(
            (agente) =>
                agente.cor === cor &&
                agente.id !== agenteIdIgnorado
        )
    }

    const agentesPaginados = agentes.slice(
        first,
        first + rows
    )

    function excluirArea(id: number | string) {
        setAreasSelecionadas((areasAtuais) =>
            areasAtuais.filter((area) => area.id !== id)
        )
    }

    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4">

                {/* Cabeçalho */}
                <div className="flex items-center gap-2">
                    <div className="font-bold text-5xl">
                        <FaRegBuilding />
                    </div>

                    <div>
                        <h3 className="font-bold text-2xl">
                            Agentes Comunitários de Saúde
                        </h3>
                        <p>
                            Gerenciamento dos funcionários Agentes Comunitários de Saúde.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-6">

                    {/* Formulário de cadastro */}
                    <form
                        onSubmit={handleSubmit}
                        className="p-4 border-2 border-verde-escuro rounded-lg flex flex-col gap-4"
                    >
                        <div className="flex flex-col">
                            <InputTexto
                                icone={<HiOutlinePencilAlt />}
                                id="nome"
                                label="Nome do Agente"
                                nome="nome"
                                placeholder="Digite o nome do agente..."
                                setValor={setNome}
                                valor={nome}
                                estiloPersonalizado="col-span-2"
                            />
                        </div>

                        <div className="flex items-center gap-3 ml-auto">
                            <button
                                type="button"
                                onClick={limparFormulario}
                                disabled={carregando}
                                className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600 disabled:opacity-50"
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
                    </form>

                    {/* Lista de agentes cadastrados */}
                    <div className="p-4 border-2 border-verde-escuro rounded-lg flex flex-col gap-4 min-w-0">

                        <div className="flex items-center gap-2 font-bold text-xl">
                            <FaList />
                            <h2>Agentes Cadastrados</h2>
                        </div>

                        <div className="w-full min-w-0 max-w-full overflow-x-auto">
                            <table className="w-full table-fixed border-collapse text-left">
                                <thead>
                                    <tr className="border-b-2 border-verde-escuro grid grid-cols-[1fr_1fr_100px_50px]">
                                        <th className="p-2">
                                            Nome do Agente
                                        </th>
                                        <th className="p-2">
                                            Unidade de Origem
                                        </th>
                                        <th className="p-2">
                                            Cor
                                        </th>
                                        <th className="p-2">
                                            Ações
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {carregandoLista ? (
                                        <tr>
                                            <td className="p-4 text-center">
                                                Carregando agentes...
                                            </td>
                                        </tr>
                                    ) : agentesPaginados.length === 0 ? (
                                        <tr>
                                            <td className="p-4 text-center">
                                                Nenhum agente comunitário cadastrado.
                                            </td>
                                        </tr>
                                    ) : (
                                        agentesPaginados.map((agente) => {
                                            const local = locais.find(local => local.id == agente.unidadeDeOrigemId)
                                            return (
                                                <tr
                                                    key={agente.id}
                                                    className="border-b border-gray-300 hover:bg-gray-100 transition-colors grid grid-cols-[1fr_1fr_100px_50px]"
                                                >
                                                    <td className="p-2">
                                                        {agente.nome}
                                                    </td>
                                                    <td className="p-2">
                                                        {local?.nome || 'Não Informado'}
                                                    </td>
                                                    <td className="p-2">
                                                        <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: `${agente.cor}` }} />
                                                    </td>
                                                    <td className="p-2">
                                                        <button onClick={() => {
                                                            setAgenteAtual(agente)
                                                            setInputAlterarNome(agente.nome)
                                                            setInputAlterarCor(agente.cor ?? "")
                                                            setUnidadeDeOrigem(agente.unidadeDeOrigemId)

                                                            setAreasSelecionadas(
                                                                agente.areasDeAtuacao.map((area) => ({
                                                                    id: area.id,
                                                                    nome: area.nome,
                                                                    geometria: area.geometria as unknown as GeoJSON.Polygon
                                                                }))
                                                            )
                                                            setVisibleDialogAlterarAgente(true)
                                                        }}
                                                        >
                                                            <FaEdit />
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="card">
                            <Paginator first={first} rows={rows} totalRecords={120} onPageChange={onPageChange} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-4 flex flex-col gap-4">
                <div>
                    <h3 className="font-bold text-3xl text-verde-escuro">Buscar Paciente</h3>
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
                <MapaAgentes
                    pacientes={pacientesNoMapa}
                    pacienteEncontrado={pacienteEncontrado}
                    agentes={agentes}
                />
            </div>

            {/* Dialog de confirmação de cadastro */}
            <DialogPersonalizado
                visivel={dialogConfirmacao}
                titulo="Confirmar cadastro"
                mensagem={`Deseja realmente cadastrar o agente comunitário "${nome}"?`}
                textoConfirmar="Confirmar"
                textoCancelar="Cancelar"
                mostrarCancelar={true}
                aoConfirmar={cadastrarAgente}
                aoCancelar={() => setDialogConfirmacao(false)}
            />

            {/* Dialog de resultado */}
            <DialogPersonalizado
                visivel={dialogResultado}
                titulo={tituloResultado}
                mensagem={mensagemResultado}
                textoConfirmar="Entendi"
                mostrarCancelar={false}
                aoConfirmar={() => setDialogResultado(false)}
                aoCancelar={() => setDialogResultado(false)}
            />

            {/* Dialog de alterar agente */}
            <Dialog header={`Alterar infromações do agente ${agenteAtual?.nome.split(' ')[0]}`} visible={visibleDialogAlterarAgente} className="w-full max-w-[1000px]" onHide={() => { if (!visibleDialogAlterarAgente) return; setVisibleDialogAlterarAgente(false); }}>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-4">
                        <InputTexto
                            icone={<HiOutlinePencilAlt />}
                            id="alterarNome"
                            label="Alterar Nome do Agente"
                            nome="alterarNome"
                            placeholder="Alterar nome do agente..."
                            setValor={setInputAlterarNome}
                            valor={inputAlterarNome}
                        />

                        <InputSelect
                            icone={<MdOutlineLocationCity />}
                            id="unidadeDeOrigem"
                            label="Selecione a unidade de origem do agente"
                            nome="unidadeDeOrigem"
                            setValor={(valor) => {
                                setUnidadeDeOrigem(valor === "" ? null : Number(valor));
                            }}
                            valor={unidadeDeOrigem === null ? "" : String(unidadeDeOrigem)}
                            opcoes={opcoesDeLocaisNoMunicipio}
                        />

                        <div className="flex flex-col gap-3">
                            <div>
                                <p className="font-bold text-xl">Cor do prestador</p>
                                <p className="text-sm text-gray-500">
                                    Selecione uma cor para identificar este prestador no sistema.
                                </p>
                            </div>

                            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-3 2xl:grid-cols-16 3xl:grid-cols-20">
                                {CORES_PRESTADORES.map((cor) => {
                                    const indisponivel = corEstaEmUso(cor, agenteAtual?.id)
                                    return (
                                        <button
                                            key={cor}
                                            type="button"
                                            disabled={indisponivel}
                                            onClick={() => setInputAlterarCor(cor)}
                                            title={indisponivel ? `${cor} - Indisponível` : cor}
                                            aria-label={`Selecionar cor ${cor}`}
                                            className={`h-10 w-10 mx-auto rounded-full border-2 transition-all ${indisponivel
                                                ? "opacity-20 cursor-not-allowed"
                                                : inputAlterarCor === cor
                                                    ? "border-verde-escuro scale-110 ring-2 ring-verde-escuro ring-offset-2"
                                                    : "border-transparent hover:scale-110"
                                                }`}
                                            style={{ backgroundColor: cor }}
                                        />
                                    )
                                })}
                            </div>

                            {inputAlterarCor && (
                                <div className="flex items-center gap-2 mt-1">
                                    <div className="w-6 h-6 rounded-full" style={{ backgroundColor: inputAlterarCor }} />
                                    <p className="text-sm">Cor selecionada: <strong>{inputAlterarCor}</strong></p>
                                </div>
                            )}

                            <div className="flex flex-col gap-3">
                                <div>
                                    <p className="font-bold text-xl">
                                        Áreas de atuação
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        Delimite as regiões atendidas por este agente.
                                    </p>
                                </div>

                                <EditorMapaAreas
                                    cor={inputAlterarCor || "#3388ff"}
                                    areas={areasSelecionadas}
                                    onChange={setAreasSelecionadas}
                                />

                                <div className="flex flex-col gap-3">
                                    <div className="flex items-center justify-between">
                                        <p className="font-bold text-lg">
                                            Áreas cadastradas
                                        </p>

                                        <span className="text-sm text-gray-500">
                                            {areasSelecionadas.length} área(s)
                                        </span>
                                    </div>

                                    {areasSelecionadas.length === 0 ? (
                                        <div className="p-4 text-center text-gray-500 bg-gray-50 rounded-lg border">
                                            Nenhuma área cadastrada para este agente.
                                        </div>
                                    ) : (
                                        <div className="flex flex-col gap-2">
                                            {areasSelecionadas.map((area, index) => (
                                                <div
                                                    key={area.id}
                                                    className="flex items-center justify-between gap-3 p-3 border rounded-lg bg-white"
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div
                                                            className="w-4 h-4 rounded-sm shrink-0"
                                                            style={{
                                                                backgroundColor: inputAlterarCor || "#3388ff"
                                                            }}
                                                        />

                                                        <div className="flex flex-col min-w-0">
                                                            <span className="font-semibold truncate">
                                                                {area.nome}
                                                            </span>

                                                            <span className="text-xs text-gray-500">
                                                                Área {index + 1}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => excluirArea(area.id)}
                                                        disabled={carregando}
                                                        title={`Excluir área ${area.nome}`}
                                                        className="flex items-center gap-2 p-2 rounded-lg text-red-600 border border-red-600 hover:bg-red-600 hover:text-white transition-all disabled:opacity-50 shrink-0"
                                                    >
                                                        <FaTrash />
                                                        <span className="hidden sm:inline">
                                                            Excluir
                                                        </span>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 ml-auto">
                        <button
                            type="button"
                            onClick={limparFormulario}
                            disabled={carregando}
                            className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600 disabled:opacity-50"
                        >
                            <AiOutlineClear className="text-2xl" />
                            <p>Limpar</p>
                        </button>

                        <button
                            type="submit"
                            disabled={carregando}
                            onClick={alterarAgente}
                            className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde disabled:opacity-50"
                        >
                            <HiSaveAs className="text-2xl" />
                            <p>Salvar</p>
                        </button>
                    </div>
                </div>
            </Dialog>
        </Template>
    )
}