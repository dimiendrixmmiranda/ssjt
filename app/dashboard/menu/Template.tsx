// agenda = agenda de prestadores locais
import BotaoDeAcao from "@/components/botaoDeAcao/BotaoDeAcao"
import { signOut } from "next-auth/react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { BiSolidLocationPlus } from "react-icons/bi"
import { BsMoon } from "react-icons/bs"
import { FaHome, FaProcedures, FaRegBell, FaRegUser, FaUser, FaUserPlus } from "react-icons/fa"
import { FaBuildingUn, FaUserDoctor, FaUserPen } from "react-icons/fa6"
import { GoGear } from "react-icons/go"
import { GrDocumentDownload } from "react-icons/gr"
import { IoCameraReverse, IoLogOutOutline } from "react-icons/io5"
import { LuUserCog } from "react-icons/lu"
import { RiServiceLine } from "react-icons/ri"
import { SiModelcontextprotocol } from "react-icons/si"
import { TbNotebook } from "react-icons/tb"
import { useEffect, useState } from "react";
import { UsuarioLogado } from "@/interface/UsuarioLogado"
import { Dialog } from 'primereact/dialog';
import InputTexto from "@/components/inputs/InputTexto"
import { MdDriveFileRenameOutline, MdOutlineSaveAs } from "react-icons/md"
import InputData from "@/components/inputs/InputData"
import { GiPadlock } from "react-icons/gi"
import InputSenha from "@/components/inputs/InputSenha"
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado"

interface TemplateProps {
    children: React.ReactNode
}

export default function Template({ children }: TemplateProps) {
    const router = useRouter()

    const [usuarioLogado, setUsuarioLogado] = useState<UsuarioLogado | null>(null)
    const [carregandoUsuario, setCarregandoUsuario] = useState(true)
    const [visibleDialogConfiguracoes, setVisibleDialogConfiguracoes] = useState(false);

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [dataDeNascimento, setDataDeNascimento] = useState('')
    const [telefone, setTelefone] = useState('')

    const [senhaAtual, setSenhaAtual] = useState("")
    const [novaSenha, setNovaSenha] = useState("")
    const [confirmacaoNovaSenha, setConfirmacaoNovaSenha] = useState("")

    const [menuConfiguracaoAtivo, setMenuConfiguracaoAtivo] = useState<'MEU_PERFIL' | 'PREFERENCIAS' | 'SEGURANCA' | 'SOBRE'>('MEU_PERFIL')
    const [dialogSairDoSistema, setDialogSairDoSistema] = useState(false)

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

    const pathname = usePathname()

    async function handleSair() {
        await signOut({
            redirectTo: "/",
        })
    }

    if (carregandoUsuario) {
        return (
            <div className="h-screen w-full flex items-center justify-center">
                <p className="text-4xl font-bold text-verde">
                    Carregando dashboard...
                </p>
            </div>
        )
    }

    if (!usuarioLogado) {
        return null
    }

    return (
        <section className="h-[100vh] lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:grid-rows-[1fr_30px]">
            <div className="w-full flex flex-col font-oswald font-bold bg-white border-r-2 border-verde-escuro overflow-hidden row-start-1 row-end-2 col-start-1 col-end-1">
                <div className="py-4">
                    <div className="relative w-full h-[180px]">
                        <Image alt="Logo do sistema SSJT" src={'/logo/logo-sistema-de-saude.png'} fill className="object-contain p-2" />
                    </div>
                </div>
                <div className="bg-verde flex-1 min-h-0 w-full p-4 flex flex-col gap-4 overflow-y-auto">
                    <ul className="flex flex-col gap-2">
                        <li>
                            <Link href={'/dashboard'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaHome />
                                <p>Início</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/atendimento-medico'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/atendimento-medico' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaHome />
                                <p>Atendimento Médico</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO' || usuarioLogado?.tipoDeConta === 'ENFERMEIRO' || usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-usuario'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-usuario' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserPlus />
                                <p>Criar Usuário</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO' || usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-local'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-local' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <BiSolidLocationPlus />
                                <p>Criar Local</p>
                            </Link>
                        </li>
                        <li>
                            <Link href={'/dashboard/menu/agenda'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/agenda' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <TbNotebook />
                                <p>Agenda de Prestadores Locais</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO' || usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/agenda-de-prestadores-gerais'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/agenda-de-prestadores-gerais' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <TbNotebook />
                                <p>Agenda de Prestadores Gerais</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO' || usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-especialidade'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-especialidade' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserDoctor />
                                <p>Criar Especialidade</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO' || usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-procedimento'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-procedimento' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaProcedures />
                                <p>Criar Procedimento</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta == 'AGENTE_COMUNITARIO' || usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-prestador'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-prestador' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <RiServiceLine />
                                <p>Criar Prestador</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-paciente'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-paciente' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserPen />
                                <p>Criar Paciente</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/consultas-e-exames'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/consultas-e-exames' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserPen />
                                <p>Consultas e Exames</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/documentos'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/documentos' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <GrDocumentDownload />
                                <p>Documentos</p>
                            </Link>
                        </li>
                        <li>
                            <Link href={'/dashboard/menu/protocolo-de-exames'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/protocolo-de-exames' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <SiModelcontextprotocol />
                                <p>Protocolo de Exames</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' || usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/agentes-comunitarios'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/agentes-comunitarios' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <SiModelcontextprotocol />
                                <p>Agentes Comunitários</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/liberacao-raiox'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/liberacao-raiox' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserDoctor />
                                <p>Liberação de Raio-X</p>
                            </Link>
                        </li>
                    </ul>
                    <div className="bg-verde-escuro p-4 rounded-lg flex flex-col gap-3 items-center mt-auto">
                        <div className="grid grid-cols-[64px_auto_auto]">
                            <div className="w-16 h-16 rounded-full bg-zinc-300 my-auto"></div>
                            <div className="h-full w-[2px] bg-white mx-3" />
                            <div className="flex flex-col text-white h-full">
                                <h4 className="font-bold text-xl line-clamp-1">{usuarioLogado.nome}</h4>
                                <span className="capitalize line-clamp-1 text-sm">{usuarioLogado.tipoDeConta.replaceAll('_', ' ').toLowerCase()}</span>
                                <p className="line-clamp-1 text-sm">{usuarioLogado.local?.nome}</p>
                            </div>
                        </div>
                        <div className="mt-auto grid grid-cols-5 gap-2 w-full">
                            {/* onClick={() => setVisible(true)} */}
                            <BotaoDeAcao classe="bg-amber-600 hover:text-amber-600 hover:bg-white" icone={<FaRegBell />} />
                            <BotaoDeAcao classe="bg-blue-600 hover:text-blue-600 hover:bg-white" icone={<GoGear />} onClick={() => setVisibleDialogConfiguracoes(true)} />
                            <BotaoDeAcao classe="bg-zinc-600 hover:text-zinc-600 hover:bg-white" icone={<BsMoon />} />
                            <BotaoDeAcao classe="bg-green-600 hover:text-green-600 hover:bg-white" icone={<LuUserCog />} />
                            <BotaoDeAcao classe="bg-red-600 hover:text-red-600 hover:bg-white" icone={<IoLogOutOutline />} onClick={() => setDialogSairDoSistema(true)} />
                        </div>
                    </div>

                </div>
            </div>
            <div className="min-w-0 min-h-0 w-full max-w-full overflow-y-auto col-start-2 col-end-3 row-start-1 row-end-2 h-full">
                {children}
            </div>
            <div className="bg-verde-escuro row-start-2 row-end-3 col-start-1 col-end-3 border-t-2 border-white p-1 px-4 flex items-center justify-between text-[.65em] xl:text-[.8em] 2xl:text-[.95em]">
                <div className="text-white">
                    <p>Usuário Logado: <b>{usuarioLogado?.nome}</b></p>
                </div>
                <div className="text-white">
                    <p>Unidade: <b>{usuarioLogado?.local?.nome || "Não Informado"}</b></p>
                </div>
                <div className="text-white">
                    <p>Tipo de conta: <b>{usuarioLogado?.tipoDeConta.replaceAll('_', ' ')}</b></p>
                </div>
                <div className="text-white">
                    <p>Produzido por <b>Dimi Endrix Martins Miranda</b> - Versão <b>1.5.4</b></p>
                </div>
            </div>

            <Dialog header={'Configurações da conta'} visible={visibleDialogConfiguracoes} className="w-[90%] max-w-[1000px]" onHide={() => { if (!visibleDialogConfiguracoes) return; setVisibleDialogConfiguracoes(false); }}>
                <div className="grid grid-cols-[220px_1fr] gap-6">
                    <div className="flex flex-col bg-verde/20 p-4">
                        <ul className="flex flex-col gap-2">
                            <li>
                                <button onClick={() => setMenuConfiguracaoAtivo('MEU_PERFIL')} className={`p-2 rounded-lg font-bold flex items-center gap-2 text-lg border border-verde-escuro w-full ${menuConfiguracaoAtivo == 'MEU_PERFIL' ? 'bg-verde-escuro text-white' : 'text-verde-escuro'}`}>
                                    <FaRegUser />
                                    <p>Meu Perfil</p>
                                </button>
                            </li>
                            <li>
                                <button onClick={() => setMenuConfiguracaoAtivo('PREFERENCIAS')} className={`p-2 rounded-lg text-verde-escuro font-bold flex items-center gap-2 text-lg border border-verde-escuro w-full ${menuConfiguracaoAtivo == 'PREFERENCIAS' ? 'bg-verde-escuro text-white' : 'text-verde-escuro'}`}>
                                    <FaRegUser />
                                    <p>Preferências</p>
                                </button>
                            </li>
                            <li>
                                <button onClick={() => setMenuConfiguracaoAtivo('SEGURANCA')} className={`p-2 rounded-lg text-verde-escuro font-bold flex items-center gap-2 text-lg border border-verde-escuro w-full ${menuConfiguracaoAtivo == 'SEGURANCA' ? 'bg-verde-escuro text-white' : 'text-verde-escuro'}`}>
                                    <FaRegUser />
                                    <p>Segurança</p>
                                </button>
                            </li>
                            <li>
                                <button onClick={() => setMenuConfiguracaoAtivo('SOBRE')} className={`p-2 rounded-lg text-verde-escuro font-bold flex items-center gap-2 text-lg border border-verde-escuro w-full ${menuConfiguracaoAtivo == 'SOBRE' ? 'bg-verde-escuro text-white' : 'text-verde-escuro'}`}>
                                    <FaRegUser />
                                    <p>Sobre o Sistema</p>
                                </button>
                            </li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="bg-verde/20 p-4 rounded-lg text-verde-escuro flex flex-col gap-3">
                            <h4 className="font-bold text-2xl">Informações do Usuário</h4>
                            <div className="items-center w-full h-full gap-3 grid grid-cols-[96px_auto_170px_auto_auto_auto]">
                                <div className="relative">
                                    <div className="rounded-full w-24 h-24 bg-zinc-300"></div>
                                    <button className="absolute bottom-0 right-0 p-2 bg-verde-escuro text-white rounded-full">
                                        <IoCameraReverse />
                                    </button>
                                </div>
                                <div className="w-[2px] h-24 bg-verde-escuro" />
                                <div className="flex flex-col">
                                    <h3 className="font-bold text-xl line-clamp-1">{usuarioLogado.nome}</h3>
                                    <span>
                                        {usuarioLogado.dataDeNascimento
                                            ? new Date(usuarioLogado.dataDeNascimento).toLocaleDateString('pt-BR', {
                                                timeZone: 'UTC'
                                            })
                                            : 'Não informado'}
                                    </span>
                                    <span className="capitalize">{usuarioLogado.tipoDeConta.replaceAll("_", ' ').toLowerCase()}</span>
                                </div>
                                <div className="w-[2px] h-24 bg-verde-escuro" />
                                <div className="flex items-center">
                                    <FaBuildingUn className="font-bold text-7xl" />
                                    <div>
                                        <span>Unidade de Atendimento:</span>
                                        <p className="text-2xl font-bold">{usuarioLogado.local?.nome}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <FaUser className="text-xl" />
                                <h4 className="font-bold text-2xl">Dados Pessoais</h4>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <InputTexto
                                    icone={<MdDriveFileRenameOutline />}
                                    id="nome"
                                    label="Nome"
                                    nome="nome"
                                    placeholder="Informe o nome completo..."
                                    setValor={setNome}
                                    valor={nome}
                                />
                                <InputTexto
                                    icone={<MdDriveFileRenameOutline />}
                                    id="email"
                                    label="Email"
                                    nome="email"
                                    placeholder="Informe o email..."
                                    setValor={setEmail}
                                    valor={email}
                                />
                                <InputData
                                    icone={<MdDriveFileRenameOutline />}
                                    id="dataDeNascimento"
                                    label="Data de Nascimento"
                                    nome="dataDeNascimento"
                                    placeholder="Informe a data de nascimento..."
                                    setValor={setDataDeNascimento}
                                    valor={dataDeNascimento}
                                />
                                <InputTexto
                                    icone={<MdDriveFileRenameOutline />}
                                    id="telefone"
                                    label="Telefone"
                                    nome="telefone"
                                    placeholder="Informe o telefone..."
                                    setValor={setTelefone}
                                    valor={telefone}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                                <GiPadlock className="text-xl" />
                                <h4 className="font-bold text-2xl">Alterar Senha</h4>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="grid grid-cols-3 gap-3 w-full">
                                    <InputSenha
                                        icone={<MdDriveFileRenameOutline />}
                                        id="senhaAtual"
                                        label="Informe a senha atual:"
                                        nome="senhaAtual"
                                        placeholder="Informe a senha atual..."
                                        setValor={setSenhaAtual}
                                        valor={senhaAtual}
                                    />
                                    <InputSenha
                                        icone={<MdDriveFileRenameOutline />}
                                        id="novaSenha"
                                        label="Informe a nova senha:"
                                        nome="novaSenha"
                                        placeholder="Informe a nova senha..."
                                        setValor={setNovaSenha}
                                        valor={novaSenha}
                                    />
                                    <InputSenha
                                        icone={<MdDriveFileRenameOutline />}
                                        id="confirmacaoNovaSenha"
                                        label="Confirme a nova senha:"
                                        nome="confirmacaoNovaSenha"
                                        placeholder="Confirme a nova senha..."
                                        setValor={setConfirmacaoNovaSenha}
                                        valor={confirmacaoNovaSenha}
                                    />
                                </div>
                                <button className="flex items-center gap-1 mt-auto bg-verde-escuro text-white p-2 px-4 rounded-lg">
                                    <MdOutlineSaveAs />
                                    <p>Salvar</p>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </Dialog>

            <DialogPersonalizado
                visivel={dialogSairDoSistema}
                titulo={"Sair do Sistema"}
                mensagem={"Deseja realmente sair do sistema?"}
                textoConfirmar="Entendi"
                aoConfirmar={() => handleSair()}
                aoCancelar={() => setDialogSairDoSistema(false)}
            />
        </section>
    )
}