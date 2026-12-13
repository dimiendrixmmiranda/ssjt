// agenda = agenda de prestadores locais
import BotaoDeAcao from "@/components/botaoDeAcao/BotaoDeAcao"
import { signOut } from "next-auth/react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { BiSolidLocationPlus } from "react-icons/bi"
import { BsMoon } from "react-icons/bs"
import { FaHome, FaProcedures, FaRegBell, FaUserPlus } from "react-icons/fa"
import { FaUserDoctor, FaUserPen } from "react-icons/fa6"
import { GoGear } from "react-icons/go"
import { GrDocumentDownload } from "react-icons/gr"
import { IoLogOutOutline } from "react-icons/io5"
import { LuUserCog } from "react-icons/lu"
import { RiServiceLine } from "react-icons/ri"
import { SiModelcontextprotocol } from "react-icons/si"
import { TbNotebook } from "react-icons/tb"
import { useEffect, useState } from "react";
import { UsuarioLogado } from "@/interface/UsuarioLogado"

interface TemplateProps {
    children: React.ReactNode
}


export default function Template({ children }: TemplateProps) {
    const router = useRouter()

    const [usuarioLogado, setUsuarioLogado] = useState<UsuarioLogado | null>(null)
    const [carregandoUsuario, setCarregandoUsuario] = useState(true)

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
                        <li>
                            <Link href={'/dashboard/menu/atendimento-medico'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/atendimento-medico' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaHome />
                                <p>Atendimento Médico</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' || usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-usuario'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-usuario' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserPlus />
                                <p>Criar Usuário</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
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
                        <li>
                            <Link href={'/dashboard/menu/agenda-de-prestadores-gerais'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/agenda-de-prestadores-gerais' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <TbNotebook />
                                <p>Agenda de Prestadores Gerais</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-especialidade'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-especialidade' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserDoctor />
                                <p>Criar Especialidade</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-procedimento'} className={`flex items-center gap-2 font-bold text-[1.1em] p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-procedimento' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaProcedures />
                                <p>Criar Procedimento</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ESTAGIARIO' ? 'hidden' : 'block'}`}>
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
                    <div className="mt-auto grid grid-cols-5 gap-2 w-auto">
                        <BotaoDeAcao classe="bg-amber-600 hover:text-amber-600 hover:bg-white" icone={<FaRegBell />} />
                        <BotaoDeAcao classe="bg-blue-600 hover:text-blue-600 hover:bg-white" icone={<GoGear />} />
                        <BotaoDeAcao classe="bg-zinc-600 hover:text-zinc-600 hover:bg-white" icone={<BsMoon />} />
                        <BotaoDeAcao classe="bg-green-600 hover:text-green-600 hover:bg-white" icone={<LuUserCog />} />
                        <BotaoDeAcao classe="bg-red-600 hover:text-red-600 hover:bg-white" icone={<IoLogOutOutline />} onClick={() => handleSair()} />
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
        </section>
    )
}