'use client'
import { useEffect, useMemo, useState } from "react";
import Template from "../Template";
import { Local, TipoDeCadastroPaciente } from "@/generated/prisma/browser";
import { RiUserSearchFill } from "react-icons/ri";
import { FaCheck, FaPlus, FaRegEye, FaRegLightbulb, FaRegUser, FaUser, FaUserFriends } from "react-icons/fa";
import { Dialog } from "primereact/dialog";
import InputTexto from "@/components/inputs/InputTexto";
import InputSelect from "@/components/inputs/InputSelect";
import InputData from "@/components/inputs/InputData";
import { BsBook, BsBriefcase, BsBuilding, BsCalendarDate, BsCardChecklist, BsCardText, BsCreditCard, BsDroplet, BsEnvelope, BsFileText, BsGenderAmbiguous, BsGeo, BsGeoAlt, BsGlobe, BsHeart, BsHouse, BsHouseDoor, BsJournalBookmark, BsMap, BsMortarboard, BsPalette, BsPeople, BsPerson, BsPinMap, BsSignpost, BsTelephone, BsWhatsapp } from "react-icons/bs";
import { opcoesDeCorERaca, opcoesDeDeficiencia, opcoesDeEstadoCivil, opcoesDeGrauEscolaridade, opcoesDeLocais, opcoesDeSexo, opcoesDeTipoLogradouro, opcoesDeTipoSanguineo, opcoesDeUF, opcoesDeZona, opcoesFatorRH, opcoesSimNao } from "@/constants/dados";
import InputCheckbox from "@/components/inputs/InputCheckbox";
import { useLocais } from "@/hooks/useListaDeLocais";
import { AiOutlineClear, AiOutlineSelect } from "react-icons/ai";
import { HiSaveAs } from "react-icons/hi";
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado";
import { FaMagnifyingGlass } from "react-icons/fa6";
import Image from "next/image";
import { GiMagnifyingGlass } from "react-icons/gi";
import { usePacientes } from "@/hooks/usePacientes";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useAgentesComunitarios } from "@/hooks/useAgentesComunitarios";

import dynamic from "next/dynamic"

const MapaSelecionarLocal = dynamic(
    () => import("@/components/mapa/MapaSelecionarLocal"),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-[400px] flex items-center justify-center bg-gray-100 rounded-xl">
                Carregando mapa...
            </div>
        )
    }
)
export default function Page() {
    const { locais } = useLocais()
    const { pacientes, buscarPaciente } = usePacientes()
    const { agentes } = useAgentesComunitarios()
    const [dialogCriarPaciente, setDialogCriarPaciente] = useState(false);

    // Identificação pessoal
    const [nomeDoPaciente, setNomeDoPaciente] = useState("")
    const [nomeSocial, setNomeSocial] = useState("")
    const [inputNomeSocial, setInputNomeSocial] = useState(false)

    const [nomeDaMae, setNomeDaMae] = useState("")
    const [nomeDoPai, setNomeDoPai] = useState("")
    const [dataDeNascimento, setDataDeNascimento] = useState("")

    const [sexo, setSexo] = useState("")
    const [estadoCivil, setEstadoCivil] = useState("")
    const [corERaca, setCorERaca] = useState("")


    const [unidadeDeSaude, setUnidadeDeSaude] = useState<number | null>(null)
    const [codigoGSUS, setCodigoGSUS] = useState("")
    const [codigoIDS, setcodigoIDS] = useState("")
    const [tipoSanguineo, setTipoSanguineo] = useState("")
    const [fatorRH, setFatorRH] = useState("")

    const [nacionalidade, setNacionalidade] = useState("")
    const [municipioDeNascimento, setMunicipioDeNascimento] = useState("")
    const [ufDeNascimento, setUfDeNascimento] = useState("")

    const [pacienteMenorDeIdade, setPacienteMenorDeIdade] = useState(false)

    const [observacoes, setObservacoes] = useState("")

    // Dados do responsavel pelo paciente
    const [nomeDoResponsavel, setNomeDoResponsavel] = useState("")
    const [CPFDoResponsavel, setCPFDoResponsavel] = useState("")
    const [parentescoDoResponsavel, setParentescoDoResponsavel] = useState("")
    const [telefoneDoResponsavel, setTelefoneDoResponsavel] = useState("")

    // Contato
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState("")
    const [telefoneWhatsApp, setTelefoneWhatsApp] = useState("")
    const [nomeContatoEmergencia, setNomeContatoEmergencia] = useState("")
    const [parentescoContatoEmergencia, setParentescoContatoEmergencia] = useState("")
    const [telefoneDeEmergencia, setTelefoneDeEmergencia] = useState("")

    // DOCUMENTOS
    const [CPF, setCPF] = useState("")
    const [cartaoDoSus, setCartaoDoSus] = useState("")
    const [NIS, setNIS] = useState("")
    const [RG, setRG] = useState('')
    const [orgaoEmissorDoRG, setOrgaoEmissorDoRG] = useState('')
    const [ufDoRG, setUfDoRG] = useState('')
    const [dataDaEmissaoDoRG, setdataDaEmissaoDoRG] = useState('')
    const [cnsMae, setCnsMae] = useState('')
    const [tituloDeEleitor, setTituloDeEleitor] = useState('')
    const [zonaEleitoral, setZonaEleitoral] = useState('')
    const [secaoEleitoral, setSecaoEleitoral] = useState('')

    // TRABALHISTA
    const [CTPSNumero, setCTPSNumero] = useState('')
    const [CTPSSerie, setCTPSSerie] = useState('')
    const [cTPSUf, setCTPSUf] = useState('')
    const [CTPSDataEmissao, setCTPSDataEmissao] = useState('')
    const [PISPASEP, setPISPASEP] = useState('')

    // EDUCAÇÃO
    const [frequentaEscola, setFrequentaEscola] = useState('')
    const [escola, setEscola] = useState('')
    const [serieEscolar, setSerieEscolar] = useState('')
    const [grauEscolaridade, setGrauEscolaridade] = useState('')
    const [cursoProfissionalizante, setCursoProfissionalizante] = useState('')

    // NATURALIZAÇÃO
    const [paisDeOrigem, setpaisDeOrigem] = useState('')
    const [entradaNoBrasil, setEntradaNoBrasil] = useState('')

    // LOCALIDADE
    const [pais, setPais] = useState('')
    const [UF, setUF] = useState('')
    const [municipio, setMunicipio] = useState('')
    const [bairro, setBairro] = useState('')
    const [rua, setRua] = useState('')
    const [numero, setNumero] = useState('')
    const [complemento, setComplemento] = useState('')
    const [CEP, setCEP] = useState("")
    const [tipoLogradouro, setTipoLogradouro] = useState("")
    const [pontoDeReferencia, setPontoDeReferencia] = useState("")
    const [latitude, setLatitude] = useState('')
    const [longitude, setLongitude] = useState('')
    const [zona, setZona] = useState('')

    // Informações Adicionais
    const [possuiDeficiencia, setPossuiDeficiencia] = useState(false)
    const [tipoDeDeficiencia, setTipoDeDeficiencia] = useState<string[]>([])
    const [pacienteAtivo, setPacienteAtivo] = useState(true)
    const [agenteComunitarioSelecionado, setAgenteComunitarioSelecionado] = useState("")
    const [residenciaId, setResidenciaId] = useState<number | null>(null)

    const opcoesAgentesComunitarios = [
        { valor: "", label: "Selecione o agente comunitário" },
        { valor: "TODOS", label: "Todos" },
        ...agentes.map((agente) => ({
            valor: String(agente.id),
            label: agente.nome
        }))
    ]

    const [tipoDeCadastro, setTipoDeCadastro] = useState<TipoDeCadastroPaciente>(TipoDeCadastroPaciente.COMPLETO)

    const locaisMunicipais = locais.filter(local => local.atendimentoDentroOuForaDoMunicipio == 'DENTRO_DO_MUNICIPIO')
    const opcoesDeUnidadeDeSaude = opcoesDeLocais(locaisMunicipais)

    const [dialogConfirmacao, setDialogConfirmacao] = useState(false)

    const [dialogResultado, setDialogResultado] = useState(false)
    const [tituloResultado, setTituloResultado] = useState("")
    const [mensagemResultado, setMensagemResultado] = useState("")

    const [pesquisarPaciente, setPesquisarPaciente] = useState("")


    const [dialogAlterarPaciente, setDialogAlterarPaciente] = useState(false)

    const [pacienteSelecionado, setPacienteSelecionado] = useState<typeof pacientes[number] | null>(null)

    const [termoPesquisa, setTermoPesquisa] = useState("")



    function buscarPacientesFiltrados() {
        setTermoPesquisa(pesquisarPaciente.trim())
    }

    function abrirDialogAlterarPaciente(paciente: typeof pacientes[number]) {
        setPacienteSelecionado(paciente)

        setNomeDoPaciente(paciente.nomeDoPaciente)
        setNomeSocial(paciente.nomeSocial ?? "")
        setNomeDaMae(paciente.nomeDaMae ?? "")
        setNomeDoPai(paciente.nomeDoPai ?? "")
        setDataDeNascimento(
            new Date(paciente.dataDeNascimento).toISOString().split("T")[0]
        )

        setSexo(paciente.sexo)
        setEstadoCivil(paciente.estadoCivil ?? "")
        setCorERaca(paciente.corERaca ?? "")

        setUnidadeDeSaude(paciente.unidadeDeSaudeId)
        setCodigoGSUS(paciente.codigoGSUS ?? "")
        setcodigoIDS(paciente.codigoIDS ?? "")

        setTipoDeCadastro(paciente.tipoDeCadastro)
        setAgenteComunitarioSelecionado(
            paciente.agenteComunitarioId != null
                ? String(paciente.agenteComunitarioId)
                : ""
        )
        setLatitude(paciente.latitude != null ? String(paciente.latitude) : "")
        setLongitude(paciente.longitude != null ? String(paciente.longitude) : "")

        setDialogAlterarPaciente(true)
    }

    const pacientesFiltrados = useMemo(() => {
        const termos = termoPesquisa
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim()
            .split(/\s+/)
            .filter(Boolean)

        if (termos.length === 0) return []

        return pacientes.filter((paciente) => {
            const nome = paciente.nomeDoPaciente
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()

            return termos.every((termo) => nome.includes(termo))
        })
    }, [pacientes, termoPesquisa])

    useEffect(() => {
        if (!dataDeNascimento) {
            setPacienteMenorDeIdade(false)
            return
        }

        const nascimento = new Date(`${dataDeNascimento}T00:00:00`)
        const hoje = new Date()

        let idade = hoje.getFullYear() - nascimento.getFullYear()

        const aindaNaoFezAniversario =
            hoje.getMonth() < nascimento.getMonth() ||
            (
                hoje.getMonth() === nascimento.getMonth() &&
                hoje.getDate() < nascimento.getDate()
            )

        if (aindaNaoFezAniversario) idade--

        setPacienteMenorDeIdade(idade < 18)
    }, [dataDeNascimento])

    const limparTexto = (valor: string) =>
        valor.trim() || null

    async function criarPaciente() {
        // Validações básicas
        if (!nomeDoPaciente.trim()) {
            setTituloResultado("Nome obrigatório")
            setMensagemResultado("Informe o nome do paciente.")
            setDialogResultado(true)
            return
        }

        if (!dataDeNascimento || !sexo || !unidadeDeSaude) {
            setTituloResultado("Campos obrigatórios")
            setMensagemResultado("Preencha os campos obrigatórios.")
            setDialogResultado(true)
            return
        }

        if (tipoDeCadastro === "COMPLETO") {
            if (
                !nomeDaMae.trim() ||
                !nacionalidade.trim() ||
                !municipioDeNascimento.trim() ||
                !ufDeNascimento ||
                (!CPF.trim() && !cartaoDoSus.trim()) ||
                !pais.trim() ||
                !UF ||
                !municipio.trim() ||
                !bairro.trim() ||
                !tipoLogradouro ||
                !rua.trim() ||
                !CEP.trim()
            ) {
                setTituloResultado("Cadastro incompleto")
                setMensagemResultado("Preencha todos os campos obrigatórios do cadastro completo.")
                setDialogResultado(true)
                return
            }
        }



        const dadosPaciente = {
            tipoDeCadastro,

            // Identificação
            nomeDoPaciente: nomeDoPaciente.trim(),
            nomeSocial: limparTexto(nomeSocial),
            nomeDaMae: limparTexto(nomeDaMae),
            nomeDoPai: limparTexto(nomeDoPai),
            dataDeNascimento,
            sexo,
            estadoCivil: limparTexto(estadoCivil),
            corERaca: limparTexto(corERaca),

            // Unidade de saúde
            unidadeDeSaudeId: unidadeDeSaude,
            codigoGSUS: limparTexto(codigoGSUS),
            codigoIDS: limparTexto(codigoIDS),
            tipoSanguineo: limparTexto(tipoSanguineo),
            fatorRH: limparTexto(fatorRH),

            // Naturalidade
            nacionalidade: limparTexto(nacionalidade),
            municipioDeNascimento: limparTexto(municipioDeNascimento),
            ufDeNascimento: limparTexto(ufDeNascimento),

            // Documentos
            CPF: limparTexto(CPF),
            cartaoDoSus: limparTexto(cartaoDoSus),
            NIS: limparTexto(NIS),
            RG: limparTexto(RG),
            orgaoEmissorDoRG: limparTexto(orgaoEmissorDoRG),
            ufDoRG: limparTexto(ufDoRG),
            dataDaEmissaoDoRG: dataDaEmissaoDoRG || null,
            cnsMae: limparTexto(cnsMae),
            orientacaoRegCpf: limparTexto(""),
            tituloDeEleitor: limparTexto(tituloDeEleitor),
            zonaEleitoral: limparTexto(zonaEleitoral),
            secaoEleitoral: limparTexto(secaoEleitoral),

            // Trabalhista
            CTPSNumero: limparTexto(CTPSNumero),
            CTPSSerie: limparTexto(CTPSSerie),
            cTPSUf: limparTexto(cTPSUf),
            CTPSDataEmissao: CTPSDataEmissao || null,
            PISPASEP: limparTexto(PISPASEP),

            // Educação
            frequentaEscola: limparTexto(frequentaEscola),
            escola: limparTexto(escola),
            serieEscolar: limparTexto(serieEscolar),
            grauEscolaridade: limparTexto(grauEscolaridade),
            cursoProfissionalizante: limparTexto(cursoProfissionalizante),

            // Naturalização
            paisDeOrigem: limparTexto(paisDeOrigem),
            entradaNoBrasil: entradaNoBrasil || null,

            // Contato
            email: limparTexto(email),
            telefone: limparTexto(telefone),
            telefoneWhatsApp: limparTexto(telefoneWhatsApp),
            nomeContatoEmergencia: limparTexto(nomeContatoEmergencia),
            parentescoContatoEmergencia: limparTexto(parentescoContatoEmergencia),
            telefoneDeEmergencia: limparTexto(telefoneDeEmergencia),

            // Responsável
            nomeDoResponsavel: limparTexto(nomeDoResponsavel),
            CPFDoResponsavel: limparTexto(CPFDoResponsavel),
            parentescoDoResponsavel: limparTexto(parentescoDoResponsavel),
            telefoneDoResponsavel: limparTexto(telefoneDoResponsavel),

            // Endereço
            pais: limparTexto(pais),
            UF: limparTexto(UF),
            municipio: limparTexto(municipio),
            bairro: limparTexto(bairro),
            rua: limparTexto(rua),
            numero: limparTexto(numero),
            complemento: limparTexto(complemento),
            CEP: limparTexto(CEP),
            tipoLogradouro: limparTexto(tipoLogradouro),
            pontoDeReferencia: limparTexto(pontoDeReferencia),
            latitude: latitude === '' ? null : Number(latitude),
            longitude: longitude === '' ? null : Number(longitude),
            zona: limparTexto(zona),

            agenteComunitarioId: agenteComunitarioSelecionado
                ? Number(agenteComunitarioSelecionado)
                : null,

            residenciaId: residenciaId
                ? Number(residenciaId)
                : null,

            // Informações adicionais
            possuiDeficiencia,
            tipoDeDeficiencia: possuiDeficiencia ? tipoDeDeficiencia : [],
            observacoes: limparTexto(observacoes),
            ativo: pacienteAtivo,
        }

        try {
            const resposta = await fetch("/api/criar-paciente", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(dadosPaciente),
            })

            const resultado = await resposta.json()

            if (!resposta.ok) {
                setTituloResultado("Erro ao cadastrar")
                setMensagemResultado(resultado.erro || "Erro ao cadastrar paciente.")
                setDialogResultado(true)
                return
            }

            await buscarPaciente()

            setTituloResultado("Paciente cadastrado!")
            setMensagemResultado("O paciente foi cadastrado com sucesso no sistema.")
            setDialogResultado(true)

            return resultado

        } catch (erro) {
            console.error("Erro ao cadastrar paciente:", erro)

            setTituloResultado("Erro inesperado")
            setMensagemResultado(
                erro instanceof Error
                    ? erro.message
                    : "Não foi possível cadastrar o paciente."
            )
            setDialogResultado(true)
        }
    }

    async function alterarPaciente() {
        if (!pacienteSelecionado) return

        const dadosPaciente = {
            tipoDeCadastro,

            // Identificação
            nomeDoPaciente: nomeDoPaciente.trim(),
            nomeSocial: limparTexto(nomeSocial),
            nomeDaMae: limparTexto(nomeDaMae),
            nomeDoPai: limparTexto(nomeDoPai),
            dataDeNascimento,
            sexo,
            estadoCivil: limparTexto(estadoCivil),
            corERaca: limparTexto(corERaca),

            // Unidade de saúde
            unidadeDeSaudeId: unidadeDeSaude,
            codigoGSUS: limparTexto(codigoGSUS),
            codigoIDS: limparTexto(codigoIDS),
            tipoSanguineo: limparTexto(tipoSanguineo),
            fatorRH: limparTexto(fatorRH),

            // Naturalidade
            nacionalidade: limparTexto(nacionalidade),
            municipioDeNascimento: limparTexto(municipioDeNascimento),
            ufDeNascimento: limparTexto(ufDeNascimento),

            // Documentos
            CPF: limparTexto(CPF),
            cartaoDoSus: limparTexto(cartaoDoSus),
            NIS: limparTexto(NIS),
            RG: limparTexto(RG),
            orgaoEmissorDoRG: limparTexto(orgaoEmissorDoRG),
            ufDoRG: limparTexto(ufDoRG),
            dataDaEmissaoDoRG: dataDaEmissaoDoRG || null,
            cnsMae: limparTexto(cnsMae),
            orientacaoRegCpf: limparTexto(""),
            tituloDeEleitor: limparTexto(tituloDeEleitor),
            zonaEleitoral: limparTexto(zonaEleitoral),
            secaoEleitoral: limparTexto(secaoEleitoral),

            // Trabalhista
            CTPSNumero: limparTexto(CTPSNumero),
            CTPSSerie: limparTexto(CTPSSerie),
            cTPSUf: limparTexto(cTPSUf),
            CTPSDataEmissao: CTPSDataEmissao || null,
            PISPASEP: limparTexto(PISPASEP),

            // Educação
            frequentaEscola: limparTexto(frequentaEscola),
            escola: limparTexto(escola),
            serieEscolar: limparTexto(serieEscolar),
            grauEscolaridade: limparTexto(grauEscolaridade),
            cursoProfissionalizante: limparTexto(cursoProfissionalizante),

            // Naturalização
            paisDeOrigem: limparTexto(paisDeOrigem),
            entradaNoBrasil: entradaNoBrasil || null,

            // Contato
            email: limparTexto(email),
            telefone: limparTexto(telefone),
            telefoneWhatsApp: limparTexto(telefoneWhatsApp),
            nomeContatoEmergencia: limparTexto(nomeContatoEmergencia),
            parentescoContatoEmergencia: limparTexto(parentescoContatoEmergencia),
            telefoneDeEmergencia: limparTexto(telefoneDeEmergencia),

            // Responsável
            nomeDoResponsavel: limparTexto(nomeDoResponsavel),
            CPFDoResponsavel: limparTexto(CPFDoResponsavel),
            parentescoDoResponsavel: limparTexto(parentescoDoResponsavel),
            telefoneDoResponsavel: limparTexto(telefoneDoResponsavel),

            // Endereço
            pais: limparTexto(pais),
            UF: limparTexto(UF),
            municipio: limparTexto(municipio),
            bairro: limparTexto(bairro),
            rua: limparTexto(rua),
            numero: limparTexto(numero),
            complemento: limparTexto(complemento),
            CEP: limparTexto(CEP),
            tipoLogradouro: limparTexto(tipoLogradouro),
            pontoDeReferencia: limparTexto(pontoDeReferencia),
            latitude: latitude ? Number(latitude) : null,
            longitude: longitude ? Number(longitude) : null,
            zona: limparTexto(zona),

            // Agente comunitário e residência
            agenteComunitarioId: agenteComunitarioSelecionado
                ? Number(agenteComunitarioSelecionado)
                : null,

            residenciaId: residenciaId
                ? Number(residenciaId)
                : null,

            // Informações adicionais
            possuiDeficiencia,
            tipoDeDeficiencia: possuiDeficiencia ? tipoDeDeficiencia : [],
            observacoes: limparTexto(observacoes),
            ativo: pacienteAtivo,
        }

        try {
            const resposta = await fetch(
                `/api/criar-paciente/${pacienteSelecionado.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(dadosPaciente),
                }
            )

            const resultado = await resposta.json()

            if (!resposta.ok) {
                setTituloResultado("Erro ao alterar")
                setMensagemResultado(
                    resultado.erro || "Erro ao alterar paciente."
                )
                setDialogResultado(true)
                return
            }

            await buscarPaciente()

            setDialogAlterarPaciente(false)
            setPacienteSelecionado(null)

            setTituloResultado("Paciente atualizado!")
            setMensagemResultado(
                "Os dados do paciente foram atualizados com sucesso."
            )
            setDialogResultado(true)

        } catch (erro) {
            console.error("Erro ao alterar paciente:", erro)

            setTituloResultado("Erro inesperado")
            setMensagemResultado("Não foi possível atualizar o paciente.")
            setDialogResultado(true)
        }
    }

    console.log(pacienteSelecionado)

    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4 h-full">
                <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center my-auto gap-2 text-verde-escuro">
                        <RiUserSearchFill className="text-5xl" />
                        <div className="flex flex-col">
                            <h3 className="text-3xl font-bold">Pacientes</h3>
                            <p className="-mt-1">Busque informações de algum paciente</p>
                        </div>
                    </div>
                    <div>
                        <button className="flex items-center gap-2 rounded-lg px-4 h-[45px] bg-verde-escuro text-white font-bold" onClick={() => setDialogCriarPaciente(true)}>
                            <FaPlus />
                            <p>Adicionar Paciente</p>
                        </button>
                    </div>
                </div>
                <div className="flex flex-col rounded-lg overflow-hidden shadow-[0px_0px_2px_2px_#999] relative p-4 gap-3">
                    <div className="absolute top-0 left-0 w-2 h-full bg-verde" />
                    <div className="flex items-center gap-2">
                        <div className="rounded-full p-2 text-2xl bg-verde/20">
                            <FaMagnifyingGlass />
                        </div>
                        <h3 className="font-bold text-2xl">Pesquisar Paciente</h3>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-full relative">
                            <input type="search" name="pesquisarPaciente" id="pesquisarPaciente" className="shadow-[0px_0px_2px_1px_var(--verde-escuro)] p-1 rounded-lg pl-8 text-lg transition-all duration-200 focus:outline-verde h-[40px] w-full"
                                value={pesquisarPaciente} onChange={(e) => setPesquisarPaciente(e.target.value)} />
                            <GiMagnifyingGlass className="absolute top-2 left-1 text-2xl" />
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={buscarPacientesFiltrados}
                                className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 bg-verde-escuro text-white cursor-pointer hover:scale-105"
                            >
                                <FaMagnifyingGlass />
                                <p>Buscar</p>
                            </button>
                            <button className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde-escuro"
                            >
                                <FaMagnifyingGlass />
                                <p>Filtros</p>
                            </button>
                            <button className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde-escuro"
                            >
                                <FaMagnifyingGlass />
                                <p>Limpar</p>
                            </button>
                        </div>
                    </div>
                </div>
                {
                    pacientesFiltrados.length <= 0 ? (
                        <div className="rounded-lg overflow-hidden shadow-[0px_0px_2px_2px_#999] relative p-4 flex flex-col gap-3 flex-1">
                            <div className="relative w-[500px] h-[300px] mx-auto">
                                <Image alt="Imagem de buscar paciente" src={'/buscar-paciente.png'} fill className="object-contain" />
                            </div>
                            <h3 className="text-2xl font-bold text-center">Pesquise um paciente para começar</h3>
                            <span className="font-semibold text-center flex justify-center items-center">Informe o nome, data de nascimento, CPF ou cartão SUS para visualizar os resultados encontrados</span>
                            <div className="border border-verde-escuro p-4 bg-verde/20 flex items-center rounded-lg gap-2 w-fit mx-auto">
                                <FaRegLightbulb className="text-3xl" />
                                <div className="w-[2px] h-8 bg-verde" />
                                <span className="font-bold text-lg">Você vera somente os pacientes correspondentes à sua busca.</span>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-lg overflow-hidden shadow-[0px_0px_2px_2px_#999] relative p-4 flex flex-col gap-3 flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="bg-verde-escuro text-2xl p-2 rounded-full text-white">
                                        <FaUserFriends />
                                    </div>
                                    <h3 className="font-bold text-xl">Resultado da Pesquisa</h3>
                                </div>
                                <div className="flex items-center gap-2 rounded-lg bg-verde/20 p-2">
                                    <div className="rounded-full p-1 bg-verde text-white">
                                        <FaCheck />
                                    </div>
                                    <p>{pacientesFiltrados.length} pacientes encontrados</p>
                                </div>
                            </div>
                            <div className="w-full overflow-x-auto">
                                <table className="w-full min-w-[1100px] border-collapse">
                                    <thead>
                                        <tr className="bg-verde-escuro text-white">
                                            <th className="p-3 text-left whitespace-nowrap">Nome</th>
                                            <th className="p-3 text-left whitespace-nowrap">Data de Nascimento</th>
                                            <th className="p-3 text-left whitespace-nowrap">Nome da Mãe</th>
                                            <th className="p-3 text-left whitespace-nowrap">CPF</th>
                                            <th className="p-3 text-left whitespace-nowrap">Cartão SUS</th>
                                            <th className="p-3 text-left whitespace-nowrap flex justify-center items-center">Unidade de Saúde</th>
                                            <th className="p-3 text-center whitespace-nowrap">Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pacientesFiltrados.map((paciente) => {
                                            console.log(paciente)
                                            const nomeLocalDeAtendimento = locais.find(local => local.id === paciente.unidadeDeSaudeId)?.nome
                                            return (
                                                <tr
                                                    key={paciente.id}
                                                    className="border-b border-gray-200 hover:bg-verde/10 transition-colors"
                                                >
                                                    <td className="p-3 whitespace-nowrap">
                                                        <div className="flex items-center gap-2">
                                                            <div className="rounded-full p-2 bg-verde/20 text-verde">
                                                                <FaUser />
                                                            </div>
                                                            <h4>{paciente.nomeDoPaciente}</h4>
                                                        </div>
                                                    </td>

                                                    <td className="p-3 whitespace-nowrap">
                                                        {new Date(paciente.dataDeNascimento).toLocaleDateString("pt-BR", {
                                                            timeZone: "UTC"
                                                        })}
                                                    </td>

                                                    <td className="p-3 whitespace-nowrap">
                                                        {paciente.nomeDaMae || "Não informado"}
                                                    </td>

                                                    <td className="p-3 whitespace-nowrap">
                                                        {paciente.CPF || "Não informado"}
                                                    </td>

                                                    <td className="p-3 whitespace-nowrap">
                                                        {paciente.cartaoDoSus || "Não informado"}
                                                    </td>

                                                    <td className="p-3 whitespace-nowrap">
                                                        {nomeLocalDeAtendimento}
                                                    </td>

                                                    <td className="p-3 flex justify-center items-center">
                                                        <button onClick={() => abrirDialogAlterarPaciente(paciente)} className="flex items-center justify-center gap-2 rounded-lg bg-verde-escuro text-white px-3 py-2 whitespace-nowrap">
                                                            <FaRegEye />
                                                            <p>Ver Detalhes</p>
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-auto flex items-center justify-between">
                                <span className="font-semibold text-lg">Mostrando 1 a 3 de 3 resultados</span>
                                <div className="flex items-center gap-4">
                                    <button className="flex items-center gap-2 rounded-lg shadow-[0px_0px_2px_2px_var(--verde-escuro)] p-2">
                                        <IoIosArrowBack />
                                        <p>Anterior</p>
                                    </button>
                                    <div>
                                        <button className="bg-verde-escuro text-white p-2.5 px-4 rounded-lg font-bold">1</button>
                                    </div>
                                    <button className="flex items-center gap-2 rounded-lg shadow-[0px_0px_2px_2px_var(--verde-escuro)] p-2">
                                        <IoIosArrowForward />
                                        <p>Próximo</p>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>

            <div className="card flex justify-content-center">
                <Dialog header="Criar Paciente" visible={dialogCriarPaciente} className="max-w-[90%] w-full" onHide={() => { if (!dialogCriarPaciente) return; setDialogCriarPaciente(false); }}>
                    <div className="flex flex-col gap-8">
                        {/* Tipo de cadastro */}
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                {
                                    valor: "PROVISORIO",
                                    label: "Cadastro provisório",
                                    descricao: "Cadastro com informações essenciais."
                                },
                                {
                                    valor: "COMPLETO",
                                    label: "Cadastro completo",
                                    descricao: "Cadastro com todas as informações do paciente."
                                }
                            ].map((opcao) => (
                                <label
                                    key={opcao.valor}
                                    htmlFor={opcao.valor}
                                    className="group flex items-start gap-3 w-full cursor-pointer select-none rounded-lg border border-gray-200 bg-white px-4 py-2.5 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/40 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500/30"
                                >
                                    <div className="relative mt-0.5 shrink-0">
                                        <input
                                            type="radio"
                                            name="tipoDeCadastro"
                                            id={opcao.valor}
                                            value={opcao.valor}
                                            checked={tipoDeCadastro === opcao.valor}
                                            onChange={() => setTipoDeCadastro(opcao.valor as "PROVISORIO" | "COMPLETO")}
                                            className="peer sr-only"
                                        />
                                        <div
                                            className="flex h-8 w-10 items-center justify-center rounded-md border-2 border-gray-300 bg-white transition-all duration-200 peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500/30 group-hover:border-blue-400"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                                className="h-3.5 w-3.5 text-white opacity-0 scale-75 transition-all duration-150 peer-checked:opacity-100 peer-checked:scale-100"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M5 12.5l4.5 4.5L19 7.5"
                                                />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="flex min-w-0 flex-col gap-0.5">
                                        <span className="font-bold leading-4.5 text-gray-700 transition-colors group-hover:text-gray-900">
                                            {opcao.label}
                                        </span>

                                        <span className="text-xs leading-4 text-gray-500">
                                            {opcao.descricao}
                                        </span>
                                    </div>
                                </label>
                            ))}

                        </div>

                        {/* IDENTIFICAÇÃO */}
                        <section className="flex flex-col gap-3">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Dados pessoais
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                                <InputTexto
                                    label="Nome completo"
                                    id="nomeDoPaciente"
                                    nome="nomeDoPaciente"
                                    valor={nomeDoPaciente}
                                    setValor={setNomeDoPaciente}
                                    icone={<BsPerson />}
                                    placeholder="Digite o nome completo"
                                    estiloPersonalizado={`col-span-2 ${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-100' : 'opacity-40'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO || TipoDeCadastroPaciente.COMPLETO ? true : false}
                                />
                                <div className="grid grid-cols-3 gap-4 col-span-2">
                                    <InputCheckbox
                                        label="Possui nome social?"
                                        id="inputNomeSocial"
                                        nome="inputNomeSocial"
                                        valor={inputNomeSocial}
                                        setValor={setInputNomeSocial}
                                    />
                                    <InputTexto
                                        label="Nome social"
                                        id="nomeSocial"
                                        nome="nomeSocial"
                                        valor={nomeSocial}
                                        setValor={setNomeSocial}
                                        icone={<BsPerson />}
                                        disabled={!inputNomeSocial}
                                        placeholder="Digite o nome social"
                                        estiloPersonalizado={`${inputNomeSocial ? "opacity-100" : "opacity-40"} col-span-2`}
                                    />
                                </div>
                                <InputData
                                    label="Data de nascimento"
                                    id="dataDeNascimento"
                                    nome="dataDeNascimento"
                                    valor={dataDeNascimento}
                                    setValor={setDataDeNascimento}
                                    icone={<BsCalendarDate />}
                                    placeholder="Selecione a data"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO || TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-100' : 'opacity-40'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Sexo"
                                    id="sexo"
                                    nome="sexo"
                                    valor={sexo}
                                    setValor={setSexo}
                                    icone={<BsGenderAmbiguous />}
                                    opcoes={opcoesDeSexo}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO || TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-100' : 'opacity-40'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Estado civil"
                                    id="estadoCivil"
                                    nome="estadoCivil"
                                    valor={estadoCivil}
                                    setValor={setEstadoCivil}
                                    icone={<BsHeart />}
                                    opcoes={opcoesDeEstadoCivil}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Cor/raça"
                                    id="corERaca"
                                    nome="corERaca"
                                    valor={corERaca}
                                    setValor={setCorERaca}
                                    icone={<BsPalette />}
                                    opcoes={opcoesDeCorERaca}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        {/* FILIAÇÃO */}
                        <section className="flex flex-col gap-3">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Filiação
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputTexto
                                    label="Nome da mãe"
                                    id="nomeDaMae"
                                    nome="nomeDaMae"
                                    valor={nomeDaMae}
                                    setValor={setNomeDaMae}
                                    icone={<FaUserFriends />}
                                    placeholder="Digite o nome da mãe"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO || TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-100' : 'opacity-40'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Nome do pai"
                                    id="nomeDoPai"
                                    nome="nomeDoPai"
                                    valor={nomeDoPai}
                                    setValor={setNomeDoPai}
                                    icone={<FaUserFriends />}
                                    placeholder="Digite o nome do pai"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        {/* Unidade de Saúde */}
                        <section className="flex flex-col gap-5">
                            {/* VÍNCULO COM A UNIDADE DE SAÚDE */}
                            <section className="flex flex-col gap-3">
                                <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                    Vínculo com a unidade de saúde
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <InputSelect
                                        label="Unidade de saúde"
                                        id="unidadeDeSaude"
                                        nome="unidadeDeSaude"
                                        valor={unidadeDeSaude === null ? "" : String(unidadeDeSaude)}
                                        setValor={(valor) => {
                                            setUnidadeDeSaude(valor === "" ? null : Number(valor));
                                        }}
                                        icone={<BsBuilding />}
                                        opcoes={opcoesDeUnidadeDeSaude}
                                        campoObrigatorio
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <InputTexto
                                            label="Código GSUS"
                                            id="codigoGSUS"
                                            nome="codigoGSUS"
                                            valor={codigoGSUS}
                                            setValor={setCodigoGSUS}
                                            icone={<BsCardText />}
                                            placeholder="Digite o código GSUS"
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                        <InputTexto
                                            label="Código IDS"
                                            id="codigoIDS"
                                            nome="codigoIDS"
                                            valor={codigoIDS}
                                            setValor={setcodigoIDS}
                                            icone={<BsCardText />}
                                            placeholder="Digite o código IDS"
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* INFORMAÇÕES COMPLEMENTARES */}
                            <section className="flex flex-col gap-3">
                                <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                    Informações complementares
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <InputTexto
                                        label="Nacionalidade"
                                        id="nacionalidade"
                                        nome="nacionalidade"
                                        valor={nacionalidade}
                                        setValor={setNacionalidade}
                                        icone={<BsGlobe />}
                                        placeholder="Ex.: Brasileira"
                                        campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                        disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                        estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                    />
                                    <InputTexto
                                        label="Município de nascimento"
                                        id="municipioDeNascimento"
                                        nome="municipioDeNascimento"
                                        valor={municipioDeNascimento}
                                        setValor={setMunicipioDeNascimento}
                                        icone={<BsGeoAlt />}
                                        placeholder="Digite o município"
                                        campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                        disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                        estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                    />
                                    <InputTexto
                                        label="UF de nascimento"
                                        id="ufDeNascimento"
                                        nome="ufDeNascimento"
                                        valor={ufDeNascimento}
                                        setValor={setUfDeNascimento}
                                        icone={<BsBuilding />}
                                        placeholder="Ex.: PR"
                                        campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                        disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                        estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                    />
                                    <div className="col-span-3 grid grid-cols-2 gap-4">
                                        <InputSelect
                                            label="Tipo sanguíneo"
                                            id="tipoSanguineo"
                                            nome="tipoSanguineo"
                                            valor={tipoSanguineo}
                                            setValor={setTipoSanguineo}
                                            icone={<BsDroplet />}
                                            opcoes={opcoesDeTipoSanguineo}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                        <InputSelect
                                            label="Fator RH"
                                            id="fatorRH"
                                            nome="fatorRH"
                                            valor={fatorRH}
                                            setValor={setFatorRH}
                                            icone={<BsDroplet />}
                                            opcoes={opcoesFatorRH}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* OBSERVAÇÕES */}
                            <section className="flex flex-col">
                                <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                    Observações
                                </h3>
                                <div className="flex flex-col gap-1">
                                    <textarea
                                        id="observacoes"
                                        name="observacoes"
                                        value={observacoes}
                                        onChange={(e) => setObservacoes(e.target.value)}
                                        placeholder="Digite informações complementares sobre o paciente..."
                                        rows={4}
                                        className="w-full rounded-lg border border-gray-300 p-3 text-sm shadow-sm focus:outline-verde disabled:opacity-50 resize-y"
                                    />
                                </div>
                            </section>

                        </section>

                        {/* Responsavel pelo paciente */}
                        {
                            pacienteMenorDeIdade && (
                                <section className="flex flex-col">
                                    <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                        Dados do Responsavel pelo Paciente
                                    </h3>
                                    <div className="grid grid-cols-4 gap-4">
                                        <InputTexto
                                            label="Nome do responsável"
                                            id="nomeDoResponsavel"
                                            nome="nomeDoResponsavel"
                                            valor={nomeDoResponsavel}
                                            setValor={setNomeDoResponsavel}
                                            icone={<BsPerson />}
                                            placeholder="Nome completo do responsável"
                                            campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                        <InputTexto
                                            label="CPF do responsável"
                                            id="CPFDoResponsavel"
                                            nome="CPFDoResponsavel"
                                            valor={CPFDoResponsavel}
                                            setValor={setCPFDoResponsavel}
                                            icone={<BsPerson />}
                                            placeholder="000.000.000-00"
                                            campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}

                                        />
                                        <InputTexto
                                            label="Parentesco"
                                            id="parentescoDoResponsavel"
                                            nome="parentescoDoResponsavel"
                                            valor={parentescoDoResponsavel}
                                            setValor={setParentescoDoResponsavel}
                                            icone={<BsPeople />}
                                            placeholder="Ex.: Mãe, pai, avó..."
                                            campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                        <InputTexto
                                            label="Telefone do responsável"
                                            id="telefoneDoResponsavel"
                                            nome="telefoneDoResponsavel"
                                            valor={telefoneDoResponsavel}
                                            setValor={setTelefoneDoResponsavel}
                                            icone={<BsTelephone />}
                                            placeholder="(00) 00000-0000"
                                            campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />

                                    </div>
                                </section>
                            )
                        }

                        {/* Contato */}
                        <section className="flex flex-col">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Contato
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <InputTexto
                                    label="E-mail"
                                    id="email"
                                    nome="email"
                                    valor={email}
                                    setValor={setEmail}
                                    icone={<BsEnvelope />}
                                    placeholder="email@exemplo.com"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Telefone"
                                    id="telefone"
                                    nome="telefone"
                                    valor={telefone}
                                    setValor={setTelefone}
                                    icone={<BsTelephone />}
                                    placeholder="(00) 00000-0000"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Telefone WhatsApp"
                                    id="telefoneWhatsApp"
                                    nome="telefoneWhatsApp"
                                    valor={telefoneWhatsApp}
                                    setValor={setTelefoneWhatsApp}
                                    icone={<BsWhatsapp />}
                                    placeholder="(00) 00000-0000"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Nome do contato de emergência"
                                    id="nomeContatoEmergencia"
                                    nome="nomeContatoEmergencia"
                                    valor={nomeContatoEmergencia}
                                    setValor={setNomeContatoEmergencia}
                                    icone={<BsPerson />}
                                    placeholder="Nome completo"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Parentesco do contato de emergência"
                                    id="parentescoContatoEmergencia"
                                    nome="parentescoContatoEmergencia"
                                    valor={parentescoContatoEmergencia}
                                    setValor={setParentescoContatoEmergencia}
                                    icone={<BsPeople />}
                                    placeholder="Ex.: Irmão, cônjuge..."
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''} text-[.9em]`}
                                />

                                <InputTexto
                                    label="Telefone de emergência"
                                    id="telefoneDeEmergencia"
                                    nome="telefoneDeEmergencia"
                                    valor={telefoneDeEmergencia}
                                    setValor={setTelefoneDeEmergencia}
                                    icone={<BsTelephone />}
                                    placeholder="(00) 00000-0000"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        {/* Documentos */}
                        <section className="flex flex-col">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Documentos
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <InputTexto
                                    label="CPF"
                                    id="CPF"
                                    nome="CPF"
                                    valor={CPF}
                                    setValor={setCPF}
                                    icone={<BsPerson />}
                                    placeholder="000.000.000-00"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Cartão Nacional de Saúde (CNS)"
                                    id="cartaoDoSus"
                                    nome="cartaoDoSus"
                                    valor={cartaoDoSus}
                                    setValor={setCartaoDoSus}
                                    icone={<BsCreditCard />}
                                    placeholder="Número do cartão SUS"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="NIS"
                                    id="NIS"
                                    nome="NIS"
                                    valor={NIS}
                                    setValor={setNIS}
                                    icone={<BsCreditCard />}
                                    placeholder="Número do NIS"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="RG"
                                    id="RG"
                                    nome="RG"
                                    valor={RG}
                                    setValor={setRG}
                                    icone={<BsPerson />}
                                    placeholder="Número do RG"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Órgão emissor do RG"
                                    id="orgaoEmissorDoRG"
                                    nome="orgaoEmissorDoRG"
                                    valor={orgaoEmissorDoRG}
                                    setValor={setOrgaoEmissorDoRG}
                                    icone={<BsBuilding />}
                                    placeholder="Ex.: SSP"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputSelect
                                    label="UF do RG"
                                    id="ufDoRG"
                                    nome="ufDoRG"
                                    valor={ufDoRG}
                                    setValor={setUfDoRG}
                                    icone={<BsGeoAlt />}
                                    opcoes={opcoesDeUF}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputData
                                    label="Data de emissão do RG"
                                    id="dataDaEmissaoDoRG"
                                    nome="dataDaEmissaoDoRG"
                                    valor={dataDaEmissaoDoRG}
                                    setValor={setdataDaEmissaoDoRG}
                                    icone={<BsCalendarDate />}
                                    placeholder="Data de emissão"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="CNS da mãe"
                                    id="cnsMae"
                                    nome="cnsMae"
                                    valor={cnsMae}
                                    setValor={setCnsMae}
                                    icone={<BsPerson />}
                                    placeholder="Cartão SUS da mãe"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Título de eleitor"
                                    id="tituloDeEleitor"
                                    nome="tituloDeEleitor"
                                    valor={tituloDeEleitor}
                                    setValor={setTituloDeEleitor}
                                    icone={<BsCardChecklist />}
                                    placeholder="Número do título"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Zona eleitoral"
                                    id="zonaEleitoral"
                                    nome="zonaEleitoral"
                                    valor={zonaEleitoral}
                                    setValor={setZonaEleitoral}
                                    icone={<BsCardChecklist />}
                                    placeholder="Número da zona"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Seção eleitoral"
                                    id="secaoEleitoral"
                                    nome="secaoEleitoral"
                                    valor={secaoEleitoral}
                                    setValor={setSecaoEleitoral}
                                    icone={<BsCardChecklist />}
                                    placeholder="Número da seção"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        {/* Dados Trabalhistas */}
                        <section className="flex flex-col">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Dados Trabalhistas
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <InputTexto
                                    label="Número da CTPS"
                                    id="CTPSNumero"
                                    nome="CTPSNumero"
                                    valor={CTPSNumero}
                                    setValor={setCTPSNumero}
                                    icone={<BsBriefcase />}
                                    placeholder="Número da carteira de trabalho"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Série da CTPS"
                                    id="CTPSSerie"
                                    nome="CTPSSerie"
                                    valor={CTPSSerie}
                                    setValor={setCTPSSerie}
                                    icone={<BsBriefcase />}
                                    placeholder="Série"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputSelect
                                    label="UF da CTPS"
                                    id="cTPSUf"
                                    nome="cTPSUf"
                                    valor={cTPSUf}
                                    setValor={setCTPSUf}
                                    icone={<BsGeoAlt />}
                                    opcoes={opcoesDeUF}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputData
                                    label="Data de emissão da CTPS"
                                    id="CTPSDataEmissao"
                                    nome="CTPSDataEmissao"
                                    valor={CTPSDataEmissao}
                                    setValor={setCTPSDataEmissao}
                                    icone={<BsCalendarDate />}
                                    placeholder="Data de emissão"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="PIS/PASEP"
                                    id="PISPASEP"
                                    nome="PISPASEP"
                                    valor={PISPASEP}
                                    setValor={setPISPASEP}
                                    icone={<BsCreditCard />}
                                    placeholder="Número do PIS/PASEP"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        <section className="flex flex-col">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Dados Educacionais
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <InputSelect
                                    label="Frequenta escola?"
                                    id="frequentaEscola"
                                    nome="frequentaEscola"
                                    valor={frequentaEscola}
                                    setValor={setFrequentaEscola}
                                    icone={<BsMortarboard />}
                                    opcoes={opcoesSimNao}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Escola"
                                    id="escola"
                                    nome="escola"
                                    valor={escola}
                                    setValor={setEscola}
                                    icone={<BsBuilding />}
                                    placeholder="Nome da instituição de ensino"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Série escolar"
                                    id="serieEscolar"
                                    nome="serieEscolar"
                                    valor={serieEscolar}
                                    setValor={setSerieEscolar}
                                    icone={<BsBook />}
                                    placeholder="Ex.: 5º ano"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputSelect
                                    label="Grau de escolaridade"
                                    id="grauEscolaridade"
                                    nome="grauEscolaridade"
                                    valor={grauEscolaridade}
                                    setValor={setGrauEscolaridade}
                                    icone={<BsMortarboard />}
                                    opcoes={opcoesDeGrauEscolaridade}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Curso profissionalizante"
                                    id="cursoProfissionalizante"
                                    nome="cursoProfissionalizante"
                                    valor={cursoProfissionalizante}
                                    setValor={setCursoProfissionalizante}
                                    icone={<BsJournalBookmark />}
                                    placeholder="Nome do curso"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        <section>
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Naturalização
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <InputTexto
                                    label="País de origem"
                                    id="paisDeOrigem"
                                    nome="paisDeOrigem"
                                    valor={paisDeOrigem}
                                    setValor={setpaisDeOrigem}
                                    icone={<BsGlobe />}
                                    placeholder="País de origem"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputData
                                    label="Data de entrada no Brasil"
                                    id="entradaNoBrasil"
                                    nome="entradaNoBrasil"
                                    valor={entradaNoBrasil}
                                    setValor={setEntradaNoBrasil}
                                    icone={<BsCalendarDate />}
                                    placeholder="Data de entrada"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        <section>
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Endereço e Localidade
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <InputTexto
                                    label="País"
                                    id="pais"
                                    nome="pais"
                                    valor={pais}
                                    setValor={setPais}
                                    icone={<BsGlobe />}
                                    placeholder="País"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="UF"
                                    id="UF"
                                    nome="UF"
                                    valor={UF}
                                    setValor={setUF}
                                    icone={<BsGeoAlt />}
                                    opcoes={opcoesDeUF}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Município"
                                    id="municipio"
                                    nome="municipio"
                                    valor={municipio}
                                    setValor={setMunicipio}
                                    icone={<BsBuilding />}
                                    placeholder="Nome do município"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Bairro"
                                    id="bairro"
                                    nome="bairro"
                                    valor={bairro}
                                    setValor={setBairro}
                                    icone={<BsGeoAlt />}
                                    placeholder="Nome do bairro"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Rua"
                                    id="rua"
                                    nome="rua"
                                    valor={rua}
                                    setValor={setRua}
                                    icone={<BsSignpost />}
                                    placeholder="Nome da rua"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Número"
                                    id="numero"
                                    nome="numero"
                                    valor={numero}
                                    setValor={setNumero}
                                    icone={<BsHouse />}
                                    placeholder="Número do imóvel"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Complemento"
                                    id="complemento"
                                    nome="complemento"
                                    valor={complemento}
                                    setValor={setComplemento}
                                    icone={<BsHouseDoor />}
                                    placeholder="Apartamento, casa, bloco..."
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="CEP"
                                    id="CEP"
                                    nome="CEP"
                                    valor={CEP}
                                    setValor={setCEP}
                                    icone={<BsGeoAlt />}
                                    placeholder="00000-000"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Tipo de logradouro"
                                    id="tipoLogradouro"
                                    nome="tipoLogradouro"
                                    valor={tipoLogradouro}
                                    setValor={setTipoLogradouro}
                                    icone={<BsSignpost />}
                                    opcoes={opcoesDeTipoLogradouro}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Ponto de referência"
                                    id="pontoDeReferencia"
                                    nome="pontoDeReferencia"
                                    valor={pontoDeReferencia}
                                    setValor={setPontoDeReferencia}
                                    icone={<BsPinMap />}
                                    placeholder="Próximo a..."
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Latitude"
                                    id="latitude"
                                    nome="latitude"
                                    valor={latitude}
                                    setValor={setLatitude}
                                    icone={<BsGeo />}
                                    placeholder="Latitude"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Longitude"
                                    id="longitude"
                                    nome="longitude"
                                    valor={longitude}
                                    setValor={setLongitude}
                                    icone={<BsGeo />}
                                    placeholder="Longitude"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Zona"
                                    id="zona"
                                    nome="zona"
                                    valor={zona}
                                    setValor={setZona}
                                    icone={<BsMap />}
                                    opcoes={opcoesDeZona}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    icone={<AiOutlineSelect />}
                                    id="agenteComunitario"
                                    label="Agente Comunitário de Saúde"
                                    nome="agenteComunitario"
                                    setValor={setAgenteComunitarioSelecionado}
                                    valor={agenteComunitarioSelecionado}
                                    opcoes={opcoesAgentesComunitarios}
                                />

                                <div className="col-span-3">
                                    <MapaSelecionarLocal
                                        latitude={latitude === '' ? null : Number(latitude)}
                                        longitude={longitude === '' ? null : Number(longitude)}
                                        onChange={(lat, lng) => {
                                            setLatitude(String(lat))
                                            setLongitude(String(lng))
                                        }}
                                    />
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Informações adicionais
                            </h3>
                            <div className="flex flex-col gap-4">
                                <div>
                                    <InputCheckbox
                                        label="Possui deficiência?"
                                        id="possuiDeficiencia"
                                        nome="possuiDeficiencia"
                                        valor={possuiDeficiencia}
                                        setValor={setPossuiDeficiencia}
                                    />
                                    {possuiDeficiencia && (
                                        <div className="grid grid-cols-2 gap-3 rounded-lg border border-gray-200 p-4">
                                            <p className="col-span-2 font-medium">
                                                Tipo de deficiência
                                            </p>

                                            {opcoesDeDeficiencia.map((opcao) => (
                                                <InputCheckbox
                                                    key={opcao.valor}
                                                    label={opcao.label}
                                                    id={`deficiencia-${opcao.valor}`}
                                                    nome="tipoDeDeficiencia"
                                                    valor={tipoDeDeficiencia.includes(opcao.valor)}
                                                    setValor={(marcado) => {
                                                        setTipoDeDeficiencia((anterior) =>
                                                            marcado
                                                                ? [...anterior, opcao.valor]
                                                                : anterior.filter((item) => item !== opcao.valor)
                                                        )
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <InputCheckbox
                                    label="Paciente ativo"
                                    id="pacienteAtivo"
                                    nome="pacienteAtivo"
                                    valor={pacienteAtivo}
                                    setValor={setPacienteAtivo}
                                />
                            </div>
                        </section>

                        <div className="flex items-center gap-3 ml-auto text-verde-escuro">
                            <button
                                type="button"
                                className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600"

                            >
                                <AiOutlineClear className="text-2xl" />
                                <p>Limpar</p>
                            </button>
                            <button
                                type="submit"
                                onClick={() => setDialogConfirmacao(true)}
                                className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde"
                            >
                                <HiSaveAs className="text-2xl" />
                                <p>Salvar</p>
                            </button>
                        </div>
                    </div>
                </Dialog>

                <DialogPersonalizado
                    visivel={dialogConfirmacao}
                    titulo="Confirmar cadastro"
                    mensagem={`Deseja realmente cadastrar ${nomeDoPaciente}?`}
                    textoConfirmar="Confirmar"
                    textoCancelar="Cancelar"
                    aoConfirmar={async () => {
                        setDialogConfirmacao(false)
                        await criarPaciente()
                    }}
                    aoCancelar={() => setDialogConfirmacao(false)}
                />
                <DialogPersonalizado
                    visivel={dialogResultado}
                    titulo={tituloResultado}
                    mensagem={mensagemResultado}
                    textoConfirmar="Entendi"
                    aoConfirmar={() => setDialogResultado(false)}
                    aoCancelar={() => setDialogResultado(false)}
                />

                {/* Dialog de alterar dados do paciente */}
                <Dialog
                    header={`Alterar Paciente${pacienteSelecionado ? ` - ${pacienteSelecionado.nomeDoPaciente}` : ""}`}
                    visible={dialogAlterarPaciente}
                    className="max-w-[90%] w-full"
                    onHide={() => {
                        setDialogAlterarPaciente(false)
                        setPacienteSelecionado(null)
                    }}
                >
                    <div className="flex flex-col gap-8">
                        {/* Tipo de cadastro */}
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                {
                                    valor: "PROVISORIO",
                                    label: "Cadastro provisório",
                                    descricao: "Cadastro com informações essenciais."
                                },
                                {
                                    valor: "COMPLETO",
                                    label: "Cadastro completo",
                                    descricao: "Cadastro com todas as informações do paciente."
                                }
                            ].map((opcao) => (
                                <label
                                    key={opcao.valor}
                                    htmlFor={opcao.valor}
                                    className="group flex items-start gap-3 w-full cursor-pointer select-none rounded-lg border border-gray-200 bg-white px-4 py-2.5 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/40 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500/30"
                                >
                                    <div className="relative mt-0.5 shrink-0">
                                        <input
                                            type="radio"
                                            name="tipoDeCadastro"
                                            id={opcao.valor}
                                            value={opcao.valor}
                                            checked={tipoDeCadastro === opcao.valor}
                                            onChange={() => setTipoDeCadastro(opcao.valor as "PROVISORIO" | "COMPLETO")}
                                            className="peer sr-only"
                                        />
                                        <div
                                            className="flex h-8 w-10 items-center justify-center rounded-md border-2 border-gray-300 bg-white transition-all duration-200 peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500/30 group-hover:border-blue-400"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                                className="h-3.5 w-3.5 text-white opacity-0 scale-75 transition-all duration-150 peer-checked:opacity-100 peer-checked:scale-100"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M5 12.5l4.5 4.5L19 7.5"
                                                />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="flex min-w-0 flex-col gap-0.5">
                                        <span className="font-bold leading-4.5 text-gray-700 transition-colors group-hover:text-gray-900">
                                            {opcao.label}
                                        </span>

                                        <span className="text-xs leading-4 text-gray-500">
                                            {opcao.descricao}
                                        </span>
                                    </div>
                                </label>
                            ))}

                        </div>

                        {/* IDENTIFICAÇÃO */}
                        <section className="flex flex-col gap-3">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Dados pessoais
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                                <InputTexto
                                    label="Nome completo"
                                    id="nomeDoPaciente"
                                    nome="nomeDoPaciente"
                                    valor={nomeDoPaciente}
                                    setValor={setNomeDoPaciente}
                                    icone={<BsPerson />}
                                    placeholder="Digite o nome completo"
                                    estiloPersonalizado={`col-span-2 ${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-100' : 'opacity-40'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO || TipoDeCadastroPaciente.COMPLETO ? true : false}
                                />
                                <div className="grid grid-cols-3 gap-4 col-span-2">
                                    <InputCheckbox
                                        label="Possui nome social?"
                                        id="inputNomeSocial"
                                        nome="inputNomeSocial"
                                        valor={inputNomeSocial}
                                        setValor={setInputNomeSocial}
                                    />
                                    <InputTexto
                                        label="Nome social"
                                        id="nomeSocial"
                                        nome="nomeSocial"
                                        valor={nomeSocial}
                                        setValor={setNomeSocial}
                                        icone={<BsPerson />}
                                        disabled={!inputNomeSocial}
                                        placeholder="Digite o nome social"
                                        estiloPersonalizado={`${inputNomeSocial ? "opacity-100" : "opacity-40"} col-span-2`}
                                    />
                                </div>
                                <InputData
                                    label="Data de nascimento"
                                    id="dataDeNascimento"
                                    nome="dataDeNascimento"
                                    valor={dataDeNascimento}
                                    setValor={setDataDeNascimento}
                                    icone={<BsCalendarDate />}
                                    placeholder="Selecione a data"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO || TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-100' : 'opacity-40'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Sexo"
                                    id="sexo"
                                    nome="sexo"
                                    valor={sexo}
                                    setValor={setSexo}
                                    icone={<BsGenderAmbiguous />}
                                    opcoes={opcoesDeSexo}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO || TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-100' : 'opacity-40'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Estado civil"
                                    id="estadoCivil"
                                    nome="estadoCivil"
                                    valor={estadoCivil}
                                    setValor={setEstadoCivil}
                                    icone={<BsHeart />}
                                    opcoes={opcoesDeEstadoCivil}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Cor/raça"
                                    id="corERaca"
                                    nome="corERaca"
                                    valor={corERaca}
                                    setValor={setCorERaca}
                                    icone={<BsPalette />}
                                    opcoes={opcoesDeCorERaca}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        {/* FILIAÇÃO */}
                        <section className="flex flex-col gap-3">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Filiação
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputTexto
                                    label="Nome da mãe"
                                    id="nomeDaMae"
                                    nome="nomeDaMae"
                                    valor={nomeDaMae}
                                    setValor={setNomeDaMae}
                                    icone={<FaUserFriends />}
                                    placeholder="Digite o nome da mãe"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO || TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-100' : 'opacity-40'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Nome do pai"
                                    id="nomeDoPai"
                                    nome="nomeDoPai"
                                    valor={nomeDoPai}
                                    setValor={setNomeDoPai}
                                    icone={<FaUserFriends />}
                                    placeholder="Digite o nome do pai"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        {/* Unidade de Saúde */}
                        <section className="flex flex-col gap-5">
                            {/* VÍNCULO COM A UNIDADE DE SAÚDE */}
                            <section className="flex flex-col gap-3">
                                <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                    Vínculo com a unidade de saúde
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <InputSelect
                                        label="Unidade de saúde"
                                        id="unidadeDeSaude"
                                        nome="unidadeDeSaude"
                                        valor={unidadeDeSaude === null ? "" : String(unidadeDeSaude)}
                                        setValor={(valor) => {
                                            setUnidadeDeSaude(valor === "" ? null : Number(valor));
                                        }}
                                        icone={<BsBuilding />}
                                        opcoes={opcoesDeUnidadeDeSaude}
                                        campoObrigatorio
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputTexto
                                            label="Código GSUS"
                                            id="codigoGSUS"
                                            nome="codigoGSUS"
                                            valor={codigoGSUS}
                                            setValor={setCodigoGSUS}
                                            icone={<BsCardText />}
                                            placeholder="Digite o código GSUS"
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                        <InputTexto
                                            label="Código IDS"
                                            id="codigoIDS"
                                            nome="codigoIDS"
                                            valor={codigoIDS}
                                            setValor={setcodigoIDS}
                                            icone={<BsCardText />}
                                            placeholder="Digite o código IDS"
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* INFORMAÇÕES COMPLEMENTARES */}
                            <section className="flex flex-col gap-3">
                                <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                    Informações complementares
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <InputTexto
                                        label="Nacionalidade"
                                        id="nacionalidade"
                                        nome="nacionalidade"
                                        valor={nacionalidade}
                                        setValor={setNacionalidade}
                                        icone={<BsGlobe />}
                                        placeholder="Ex.: Brasileira"
                                        campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                        disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                        estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                    />
                                    <InputTexto
                                        label="Município de nascimento"
                                        id="municipioDeNascimento"
                                        nome="municipioDeNascimento"
                                        valor={municipioDeNascimento}
                                        setValor={setMunicipioDeNascimento}
                                        icone={<BsGeoAlt />}
                                        placeholder="Digite o município"
                                        campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                        disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                        estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                    />
                                    <InputTexto
                                        label="UF de nascimento"
                                        id="ufDeNascimento"
                                        nome="ufDeNascimento"
                                        valor={ufDeNascimento}
                                        setValor={setUfDeNascimento}
                                        icone={<BsBuilding />}
                                        placeholder="Ex.: PR"
                                        campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                        disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                        estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                    />
                                    <div className="col-span-3 grid grid-cols-2 gap-4">
                                        <InputSelect
                                            label="Tipo sanguíneo"
                                            id="tipoSanguineo"
                                            nome="tipoSanguineo"
                                            valor={tipoSanguineo}
                                            setValor={setTipoSanguineo}
                                            icone={<BsDroplet />}
                                            opcoes={opcoesDeTipoSanguineo}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                        <InputSelect
                                            label="Fator RH"
                                            id="fatorRH"
                                            nome="fatorRH"
                                            valor={fatorRH}
                                            setValor={setFatorRH}
                                            icone={<BsDroplet />}
                                            opcoes={opcoesFatorRH}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* OBSERVAÇÕES */}
                            <section className="flex flex-col">
                                <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                    Observações
                                </h3>
                                <div className="flex flex-col gap-1">
                                    <textarea
                                        id="observacoes"
                                        name="observacoes"
                                        value={observacoes}
                                        onChange={(e) => setObservacoes(e.target.value)}
                                        placeholder="Digite informações complementares sobre o paciente..."
                                        rows={4}
                                        className="w-full rounded-lg border border-gray-300 p-3 text-sm shadow-sm focus:outline-verde disabled:opacity-50 resize-y"
                                    />
                                </div>
                            </section>

                        </section>

                        {/* Responsavel pelo paciente */}
                        {
                            pacienteMenorDeIdade && (
                                <section className="flex flex-col">
                                    <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                        Dados do Responsavel pelo Paciente
                                    </h3>
                                    <div className="grid grid-cols-4 gap-4">
                                        <InputTexto
                                            label="Nome do responsável"
                                            id="nomeDoResponsavel"
                                            nome="nomeDoResponsavel"
                                            valor={nomeDoResponsavel}
                                            setValor={setNomeDoResponsavel}
                                            icone={<BsPerson />}
                                            placeholder="Nome completo do responsável"
                                            campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                        <InputTexto
                                            label="CPF do responsável"
                                            id="CPFDoResponsavel"
                                            nome="CPFDoResponsavel"
                                            valor={CPFDoResponsavel}
                                            setValor={setCPFDoResponsavel}
                                            icone={<BsPerson />}
                                            placeholder="000.000.000-00"
                                            campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}

                                        />
                                        <InputTexto
                                            label="Parentesco"
                                            id="parentescoDoResponsavel"
                                            nome="parentescoDoResponsavel"
                                            valor={parentescoDoResponsavel}
                                            setValor={setParentescoDoResponsavel}
                                            icone={<BsPeople />}
                                            placeholder="Ex.: Mãe, pai, avó..."
                                            campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />
                                        <InputTexto
                                            label="Telefone do responsável"
                                            id="telefoneDoResponsavel"
                                            nome="telefoneDoResponsavel"
                                            valor={telefoneDoResponsavel}
                                            setValor={setTelefoneDoResponsavel}
                                            icone={<BsTelephone />}
                                            placeholder="(00) 00000-0000"
                                            campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                            disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                            estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                        />

                                    </div>
                                </section>
                            )
                        }

                        {/* Contato */}
                        <section className="flex flex-col">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Contato
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <InputTexto
                                    label="E-mail"
                                    id="email"
                                    nome="email"
                                    valor={email}
                                    setValor={setEmail}
                                    icone={<BsEnvelope />}
                                    placeholder="email@exemplo.com"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Telefone"
                                    id="telefone"
                                    nome="telefone"
                                    valor={telefone}
                                    setValor={setTelefone}
                                    icone={<BsTelephone />}
                                    placeholder="(00) 00000-0000"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Telefone WhatsApp"
                                    id="telefoneWhatsApp"
                                    nome="telefoneWhatsApp"
                                    valor={telefoneWhatsApp}
                                    setValor={setTelefoneWhatsApp}
                                    icone={<BsWhatsapp />}
                                    placeholder="(00) 00000-0000"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Nome do contato de emergência"
                                    id="nomeContatoEmergencia"
                                    nome="nomeContatoEmergencia"
                                    valor={nomeContatoEmergencia}
                                    setValor={setNomeContatoEmergencia}
                                    icone={<BsPerson />}
                                    placeholder="Nome completo"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Parentesco do contato de emergência"
                                    id="parentescoContatoEmergencia"
                                    nome="parentescoContatoEmergencia"
                                    valor={parentescoContatoEmergencia}
                                    setValor={setParentescoContatoEmergencia}
                                    icone={<BsPeople />}
                                    placeholder="Ex.: Irmão, cônjuge..."
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''} text-[.9em]`}
                                />

                                <InputTexto
                                    label="Telefone de emergência"
                                    id="telefoneDeEmergencia"
                                    nome="telefoneDeEmergencia"
                                    valor={telefoneDeEmergencia}
                                    setValor={setTelefoneDeEmergencia}
                                    icone={<BsTelephone />}
                                    placeholder="(00) 00000-0000"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        {/* Documentos */}
                        <section className="flex flex-col">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Documentos
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <InputTexto
                                    label="CPF"
                                    id="CPF"
                                    nome="CPF"
                                    valor={CPF}
                                    setValor={setCPF}
                                    icone={<BsPerson />}
                                    placeholder="000.000.000-00"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Cartão Nacional de Saúde (CNS)"
                                    id="cartaoDoSus"
                                    nome="cartaoDoSus"
                                    valor={cartaoDoSus}
                                    setValor={setCartaoDoSus}
                                    icone={<BsCreditCard />}
                                    placeholder="Número do cartão SUS"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="NIS"
                                    id="NIS"
                                    nome="NIS"
                                    valor={NIS}
                                    setValor={setNIS}
                                    icone={<BsCreditCard />}
                                    placeholder="Número do NIS"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="RG"
                                    id="RG"
                                    nome="RG"
                                    valor={RG}
                                    setValor={setRG}
                                    icone={<BsPerson />}
                                    placeholder="Número do RG"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Órgão emissor do RG"
                                    id="orgaoEmissorDoRG"
                                    nome="orgaoEmissorDoRG"
                                    valor={orgaoEmissorDoRG}
                                    setValor={setOrgaoEmissorDoRG}
                                    icone={<BsBuilding />}
                                    placeholder="Ex.: SSP"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputSelect
                                    label="UF do RG"
                                    id="ufDoRG"
                                    nome="ufDoRG"
                                    valor={ufDoRG}
                                    setValor={setUfDoRG}
                                    icone={<BsGeoAlt />}
                                    opcoes={opcoesDeUF}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputData
                                    label="Data de emissão do RG"
                                    id="dataDaEmissaoDoRG"
                                    nome="dataDaEmissaoDoRG"
                                    valor={dataDaEmissaoDoRG}
                                    setValor={setdataDaEmissaoDoRG}
                                    icone={<BsCalendarDate />}
                                    placeholder="Data de emissão"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="CNS da mãe"
                                    id="cnsMae"
                                    nome="cnsMae"
                                    valor={cnsMae}
                                    setValor={setCnsMae}
                                    icone={<BsPerson />}
                                    placeholder="Cartão SUS da mãe"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Título de eleitor"
                                    id="tituloDeEleitor"
                                    nome="tituloDeEleitor"
                                    valor={tituloDeEleitor}
                                    setValor={setTituloDeEleitor}
                                    icone={<BsCardChecklist />}
                                    placeholder="Número do título"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Zona eleitoral"
                                    id="zonaEleitoral"
                                    nome="zonaEleitoral"
                                    valor={zonaEleitoral}
                                    setValor={setZonaEleitoral}
                                    icone={<BsCardChecklist />}
                                    placeholder="Número da zona"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Seção eleitoral"
                                    id="secaoEleitoral"
                                    nome="secaoEleitoral"
                                    valor={secaoEleitoral}
                                    setValor={setSecaoEleitoral}
                                    icone={<BsCardChecklist />}
                                    placeholder="Número da seção"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        {/* Dados Trabalhistas */}
                        <section className="flex flex-col">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Dados Trabalhistas
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <InputTexto
                                    label="Número da CTPS"
                                    id="CTPSNumero"
                                    nome="CTPSNumero"
                                    valor={CTPSNumero}
                                    setValor={setCTPSNumero}
                                    icone={<BsBriefcase />}
                                    placeholder="Número da carteira de trabalho"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Série da CTPS"
                                    id="CTPSSerie"
                                    nome="CTPSSerie"
                                    valor={CTPSSerie}
                                    setValor={setCTPSSerie}
                                    icone={<BsBriefcase />}
                                    placeholder="Série"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputSelect
                                    label="UF da CTPS"
                                    id="cTPSUf"
                                    nome="cTPSUf"
                                    valor={cTPSUf}
                                    setValor={setCTPSUf}
                                    icone={<BsGeoAlt />}
                                    opcoes={opcoesDeUF}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputData
                                    label="Data de emissão da CTPS"
                                    id="CTPSDataEmissao"
                                    nome="CTPSDataEmissao"
                                    valor={CTPSDataEmissao}
                                    setValor={setCTPSDataEmissao}
                                    icone={<BsCalendarDate />}
                                    placeholder="Data de emissão"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="PIS/PASEP"
                                    id="PISPASEP"
                                    nome="PISPASEP"
                                    valor={PISPASEP}
                                    setValor={setPISPASEP}
                                    icone={<BsCreditCard />}
                                    placeholder="Número do PIS/PASEP"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        <section className="flex flex-col">
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Dados Educacionais
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <InputSelect
                                    label="Frequenta escola?"
                                    id="frequentaEscola"
                                    nome="frequentaEscola"
                                    valor={frequentaEscola}
                                    setValor={setFrequentaEscola}
                                    icone={<BsMortarboard />}
                                    opcoes={opcoesSimNao}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Escola"
                                    id="escola"
                                    nome="escola"
                                    valor={escola}
                                    setValor={setEscola}
                                    icone={<BsBuilding />}
                                    placeholder="Nome da instituição de ensino"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Série escolar"
                                    id="serieEscolar"
                                    nome="serieEscolar"
                                    valor={serieEscolar}
                                    setValor={setSerieEscolar}
                                    icone={<BsBook />}
                                    placeholder="Ex.: 5º ano"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputSelect
                                    label="Grau de escolaridade"
                                    id="grauEscolaridade"
                                    nome="grauEscolaridade"
                                    valor={grauEscolaridade}
                                    setValor={setGrauEscolaridade}
                                    icone={<BsMortarboard />}
                                    opcoes={opcoesDeGrauEscolaridade}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />

                                <InputTexto
                                    label="Curso profissionalizante"
                                    id="cursoProfissionalizante"
                                    nome="cursoProfissionalizante"
                                    valor={cursoProfissionalizante}
                                    setValor={setCursoProfissionalizante}
                                    icone={<BsJournalBookmark />}
                                    placeholder="Nome do curso"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        <section>
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Naturalização
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <InputTexto
                                    label="País de origem"
                                    id="paisDeOrigem"
                                    nome="paisDeOrigem"
                                    valor={paisDeOrigem}
                                    setValor={setpaisDeOrigem}
                                    icone={<BsGlobe />}
                                    placeholder="País de origem"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputData
                                    label="Data de entrada no Brasil"
                                    id="entradaNoBrasil"
                                    nome="entradaNoBrasil"
                                    valor={entradaNoBrasil}
                                    setValor={setEntradaNoBrasil}
                                    icone={<BsCalendarDate />}
                                    placeholder="Data de entrada"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                            </div>
                        </section>

                        <section>
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Endereço e Localidade
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <InputTexto
                                    label="País"
                                    id="pais"
                                    nome="pais"
                                    valor={pais}
                                    setValor={setPais}
                                    icone={<BsGlobe />}
                                    placeholder="País"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="UF"
                                    id="UF"
                                    nome="UF"
                                    valor={UF}
                                    setValor={setUF}
                                    icone={<BsGeoAlt />}
                                    opcoes={opcoesDeUF}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Município"
                                    id="municipio"
                                    nome="municipio"
                                    valor={municipio}
                                    setValor={setMunicipio}
                                    icone={<BsBuilding />}
                                    placeholder="Nome do município"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Bairro"
                                    id="bairro"
                                    nome="bairro"
                                    valor={bairro}
                                    setValor={setBairro}
                                    icone={<BsGeoAlt />}
                                    placeholder="Nome do bairro"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Rua"
                                    id="rua"
                                    nome="rua"
                                    valor={rua}
                                    setValor={setRua}
                                    icone={<BsSignpost />}
                                    placeholder="Nome da rua"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Número"
                                    id="numero"
                                    nome="numero"
                                    valor={numero}
                                    setValor={setNumero}
                                    icone={<BsHouse />}
                                    placeholder="Número do imóvel"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Complemento"
                                    id="complemento"
                                    nome="complemento"
                                    valor={complemento}
                                    setValor={setComplemento}
                                    icone={<BsHouseDoor />}
                                    placeholder="Apartamento, casa, bloco..."
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="CEP"
                                    id="CEP"
                                    nome="CEP"
                                    valor={CEP}
                                    setValor={setCEP}
                                    icone={<BsGeoAlt />}
                                    placeholder="00000-000"
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Tipo de logradouro"
                                    id="tipoLogradouro"
                                    nome="tipoLogradouro"
                                    valor={tipoLogradouro}
                                    setValor={setTipoLogradouro}
                                    icone={<BsSignpost />}
                                    opcoes={opcoesDeTipoLogradouro}
                                    campoObrigatorio={tipoDeCadastro === TipoDeCadastroPaciente.COMPLETO ? true : false}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Ponto de referência"
                                    id="pontoDeReferencia"
                                    nome="pontoDeReferencia"
                                    valor={pontoDeReferencia}
                                    setValor={setPontoDeReferencia}
                                    icone={<BsPinMap />}
                                    placeholder="Próximo a..."
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Latitude"
                                    id="latitude"
                                    nome="latitude"
                                    valor={latitude}
                                    setValor={setLatitude}
                                    icone={<BsGeo />}
                                    placeholder="Latitude"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputTexto
                                    label="Longitude"
                                    id="longitude"
                                    nome="longitude"
                                    valor={longitude}
                                    setValor={setLongitude}
                                    icone={<BsGeo />}
                                    placeholder="Longitude"
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    label="Zona"
                                    id="zona"
                                    nome="zona"
                                    valor={zona}
                                    setValor={setZona}
                                    icone={<BsMap />}
                                    opcoes={opcoesDeZona}
                                    disabled={tipoDeCadastro === TipoDeCadastroPaciente.PROVISORIO ? true : false}
                                    estiloPersonalizado={`${tipoDeCadastro == TipoDeCadastroPaciente.PROVISORIO ? 'opacity-40' : 'opacity-100'} ${tipoDeCadastro == TipoDeCadastroPaciente.COMPLETO ? 'opacity-100' : ''}`}
                                />
                                <InputSelect
                                    icone={<AiOutlineSelect />}
                                    id="agenteComunitario"
                                    label="Agente Comunitário de Saúde"
                                    nome="agenteComunitario"
                                    setValor={setAgenteComunitarioSelecionado}
                                    valor={agenteComunitarioSelecionado}
                                    opcoes={opcoesAgentesComunitarios}
                                />
                                <div className="col-span-3">
                                    <MapaSelecionarLocal
                                        latitude={latitude === '' ? null : Number(latitude)}
                                        longitude={longitude === '' ? null : Number(longitude)}
                                        onChange={(lat, lng) => {
                                            setLatitude(String(lat))
                                            setLongitude(String(lng))
                                        }}
                                    />
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3 className="font-semibold text-lg text-[var(--verde-escuro)]">
                                Informações adicionais
                            </h3>
                            <div className="flex flex-col gap-4">
                                <div>
                                    <InputCheckbox
                                        label="Possui deficiência?"
                                        id="possuiDeficiencia"
                                        nome="possuiDeficiencia"
                                        valor={possuiDeficiencia}
                                        setValor={setPossuiDeficiencia}
                                    />
                                    {possuiDeficiencia && (
                                        <div className="grid grid-cols-2 gap-3 rounded-lg border border-gray-200 p-4">
                                            <p className="col-span-2 font-medium">
                                                Tipo de deficiência
                                            </p>

                                            {opcoesDeDeficiencia.map((opcao) => (
                                                <InputCheckbox
                                                    key={opcao.valor}
                                                    label={opcao.label}
                                                    id={`deficiencia-${opcao.valor}`}
                                                    nome="tipoDeDeficiencia"
                                                    valor={tipoDeDeficiencia.includes(opcao.valor)}
                                                    setValor={(marcado) => {
                                                        setTipoDeDeficiencia((anterior) =>
                                                            marcado
                                                                ? [...anterior, opcao.valor]
                                                                : anterior.filter((item) => item !== opcao.valor)
                                                        )
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <InputCheckbox
                                    label="Paciente ativo"
                                    id="pacienteAtivo"
                                    nome="pacienteAtivo"
                                    valor={pacienteAtivo}
                                    setValor={setPacienteAtivo}
                                />
                            </div>
                        </section>

                        <div className="flex items-center gap-3 ml-auto text-verde-escuro">
                            <button
                                type="button"
                                onClick={() => setDialogConfirmacao(false)}
                                className="flex items-center gap-2 font-bold rounded-lg border border-red-600 text-red-600 p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-red-600"
                            >
                                <AiOutlineClear className="text-2xl" />
                                <p>Limpar</p>
                            </button>

                            <button
                                type="button"
                                onClick={() => setDialogConfirmacao(true)}
                                className="flex items-center gap-2 font-bold rounded-lg border border-verde p-2 px-4 transition-all duration-300 cursor-pointer hover:text-white hover:bg-verde"
                            >
                                <HiSaveAs className="text-2xl" />
                                <p>Salvar</p>
                            </button>
                        </div>
                    </div>
                </Dialog>

                {/* confirmação alterar paciente */}
                <DialogPersonalizado
                    visivel={dialogConfirmacao}
                    titulo={pacienteSelecionado ? "Confirmar alteração" : "Confirmar cadastro"}
                    mensagem={
                        pacienteSelecionado
                            ? `Deseja realmente alterar os dados de ${nomeDoPaciente}?`
                            : `Deseja realmente cadastrar ${nomeDoPaciente}?`
                    }
                    textoConfirmar="Confirmar"
                    textoCancelar="Cancelar"
                    aoConfirmar={async () => {
                        setDialogConfirmacao(false)

                        if (pacienteSelecionado) {
                            await alterarPaciente()
                        } else {
                            await criarPaciente()
                        }
                    }}
                    aoCancelar={() => setDialogConfirmacao(false)}
                />
            </div>
        </Template>
    )
}