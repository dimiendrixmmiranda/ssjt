
'use client'

import { FaEdit, FaList, FaRegBuilding } from "react-icons/fa"
import Template from "../Template"
import { FormEvent, useState } from "react"
import { HiOutlinePencilAlt, HiSaveAs } from "react-icons/hi"
import InputTexto from "@/components/inputs/InputTexto"
import { AiOutlineClear } from "react-icons/ai"
import { useAgentesComunitarios } from "@/hooks/useAgentesComunitarios"
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado"
import { Dialog } from "primereact/dialog"
import { AgenteComunitario } from "@/generated/prisma/client"
import { opcoesDeLocais } from "@/constants/dados"
import { useLocais } from "@/hooks/useListaDeLocais"
import { MdOutlineFilterList, MdOutlineFilterListOff, MdOutlineLocationCity, MdSearch } from "react-icons/md"
import InputSelect from "@/components/inputs/InputSelect"
import MapaAgentes from "@/components/mapa/MapaAgentes"
import { HiOutlineCalendarDateRange } from "react-icons/hi2"
import { usePacientes } from "@/hooks/usePacientes"

export default function Page() {
    const { locais } = useLocais()
    const { pacientes } = usePacientes()

    const [nome, setNome] = useState("")
    const [visibleDialogAlterarAgente, setVisibleDialogAlterarAgente] = useState(false)
    const [agenteAtual, setAgenteAtual] = useState<AgenteComunitario | null>(null)

    const {
        agentes,
        buscarAgentes,
        carregando: carregandoLista
    } = useAgentesComunitarios()

    const pacientesNoMapa = pacientes.flatMap((paciente) => {
        if (
            paciente.latitude == null ||
            paciente.longitude == null
        ) {
            return []
        }

        return [{
            id: paciente.id,
            nomeDoPaciente: paciente.nomeDoPaciente,
            latitude: paciente.latitude,
            longitude: paciente.longitude,
        }]
    })

    const [carregando, setCarregando] = useState(false)

    const [dialogConfirmacao, setDialogConfirmacao] = useState(false)
    const [dialogResultado, setDialogResultado] = useState(false)

    const [tituloResultado, setTituloResultado] = useState("")
    const [mensagemResultado, setMensagemResultado] = useState("")

    const [inputAlterarNome, setInputAlterarNome] = useState("")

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
                        unidadeDeOrigemId: unidadeDeOrigem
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

    const handleFiltrar = () => {
        if (!filtroNome.trim() && !filtroDataNascimento) {
            alert("Informe o nome do paciente ou a data de nascimento.")
            return
        }

        setNomeAplicado(filtroNome)
        setDataNascimentoAplicada(filtroDataNascimento)
        setPesquisaRealizada(true)
        // setFirst(0)
    }

    const handleLimparFiltros = () => {
        setFiltroNome("")
        setFiltroDataNascimento("")

        setNomeAplicado("")
        setDataNascimentoAplicada("")

        setPesquisaRealizada(false)
        // setFirst(0)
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
                                    <tr className="border-b-2 border-verde-escuro grid grid-cols-[1fr_1fr_50px]">
                                        <th className="p-2">
                                            Nome do Agente
                                        </th>
                                        <th className="p-2">
                                            Unidade de Origem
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
                                    ) : agentes.length === 0 ? (
                                        <tr>
                                            <td className="p-4 text-center">
                                                Nenhum agente comunitário cadastrado.
                                            </td>
                                        </tr>
                                    ) : (
                                        agentes.map((agente) => {
                                            const local = locais.find(local => local.id == agente.unidadeDeOrigemId)
                                            return (
                                                <tr
                                                    key={agente.id}
                                                    className="border-b border-gray-300 hover:bg-gray-100 transition-colors grid grid-cols-[1fr_1fr_50px]"
                                                >
                                                    <td className="p-2">
                                                        {agente.nome}
                                                    </td>
                                                    <td className="p-2">
                                                        {local?.nome || 'Não Informado'}
                                                    </td>
                                                    <td className="p-2">
                                                        <button onClick={() => {
                                                            setAgenteAtual(agente)
                                                            setInputAlterarNome(agente.nome)
                                                            setUnidadeDeOrigem(agente.unidadeDeOrigemId)
                                                            setVisibleDialogAlterarAgente(true)
                                                        }}>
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
                <MapaAgentes pacientes={pacientesNoMapa} />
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