import BotaoDeAcao from "@/components/botaoDeAcao/BotaoDeAcao"
import { useUsuarios } from "@/hooks/useListaDeUsuarios"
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

interface TemplateProps {
    children: React.ReactNode
}

interface UsuarioLogado {
    id: string;
    nome: string;
    email: string;
    imagem: string | null;
    ativo: boolean;
    tipoDeConta: string;
    dataDeNascimento: string;
    localId: number | null;
    createdAt: string;
    updatedAt: string;
    local: {
        id: number;
        nome: string;
    } | null;
}
export default function Template({ children }: TemplateProps) {
    const router = useRouter()

    const [usuarioLogado, setUsuarioLogado] = useState<UsuarioLogado | null>(null)
    const [carregandoUsuario, setCarregandoUsuario] = useState(true)
    console.log(usuarioLogado?.tipoDeConta)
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
        <section className="h-[100vh] lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:grid-rows-[1fr_30px]">
            <div className="w-full flex flex-col font-oswald font-bold bg-white border-r-2 border-verde-escuro overflow-hidden row-start-1 row-end-2 col-start-1 col-end-1">
                <div className="py-4">
                    <div className="relative w-full h-[180px]">
                        <Image alt="Logo do sistema SSJT" src={'/logo/logo-sistema-de-saude.png'} fill className="object-contain p-2" />
                    </div>
                </div>
                <div className="bg-verde flex-1 min-h-0 w-full p-4 flex flex-col gap-4 overflow-y-auto">
                    <ul className="flex flex-col gap-2">
                        <li>
                            <Link href={'/dashboard'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaHome />
                                <p>Início</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-usuario'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-usuario' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserPlus />
                                <p>Criar Usuário</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-local'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-local' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <BiSolidLocationPlus />
                                <p>Criar Local</p>
                            </Link>
                        </li>
                        <li>
                            <Link href={'/dashboard/menu/agenda'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/agenda' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <TbNotebook />
                                <p>Agenda</p>
                            </Link>
                        </li>
                        <li>
                            <Link href={'/dashboard/menu/criar-especialidade'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-especialidade' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserDoctor />
                                <p>Criar Especialidade</p>
                            </Link>
                        </li>
                        <li>
                            <Link href={'/dashboard/menu/criar-procedimento'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-procedimento' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaProcedures />
                                <p>Criar Procedimento</p>
                            </Link>
                        </li>
                        <li>
                            <Link href={'/dashboard/menu/criar-prestador'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-prestador' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <RiServiceLine />
                                <p>Criar Prestador</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/criar-paciente'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/criar-paciente' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserPen />
                                <p>Criar Paciente</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/consultas-e-exames'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/consultas-e-exames' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <FaUserPen />
                                <p>Consultas e Exames</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/documentos'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/documentos' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <GrDocumentDownload />
                                <p>Documentos</p>
                            </Link>
                        </li>
                        <li>
                            <Link href={'/dashboard/menu/protocolo-de-exames'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/protocolo-de-exames' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <SiModelcontextprotocol />
                                <p>Protocolo de Exames</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/agentes-comunitarios'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/agentes-comunitarios' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
                                <SiModelcontextprotocol />
                                <p>Agentes Comunitários</p>
                            </Link>
                        </li>
                        <li className={`${usuarioLogado?.tipoDeConta === 'ENFERMEIRO' ? 'hidden' : 'block'}`}>
                            <Link href={'/dashboard/menu/liberacao-raiox'} className={`flex items-center gap-2 font-bold text-xl p-2 px-4 rounded-lg border border-verde-escuro ${pathname === '/dashboard/menu/liberacao-raiox' ? "bg-white text-verde" : "bg-verde-escuro text-white"}`}>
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
                    {/* <div className="flex items-center gap-2 bg-verde rounded-lg p-2">
                            <div className="relative rounded-full w-10 h-10 bg-zinc-800">
                                <Image alt="Imagem do Usuário" src={usuario?.imagem ? usuario.imagem : '/assets/avatar-default.png'} fill className="object-cover" />
                            </div>
                            <div className="flex flex-col text-shadow-[1px_1px_2px_black]">
                                <h3 className="font-bold text-lg line-clamp-1">{usuario?.nome}</h3>
                                <span className="text-sm -mt-1">{usuario?.email}</span>
                            </div>
                        </div> */}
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
                    <p>Produzido por <b>Dimi Endrix Martins Miranda</b></p>
                </div>
                <div className="text-white">
                    <p>Versão <b>1.5.2</b></p>
                </div>
            </div>
        </section>
    )
}