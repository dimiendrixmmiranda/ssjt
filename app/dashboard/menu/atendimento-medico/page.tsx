'use client'
import { FaCheck, FaClipboardList, FaEye, FaUserAlt, FaUserFriends } from "react-icons/fa";
import Template from "../Template";
import { FaUserDoctor } from "react-icons/fa6";
import { MdEditDocument, MdOutlineHealthAndSafety } from "react-icons/md";
import { RiChatHistoryLine, RiExpandHeightFill } from "react-icons/ri";
import { TiDocumentText } from "react-icons/ti";
import { IoDocumentTextOutline } from "react-icons/io5";
import { GiHealthCapsule } from "react-icons/gi";
import { useState } from "react";
import { Especialidade, Procedimento } from "@/generated/prisma/client";
import { useEspecialidades } from "@/hooks/useEspecialidades";
import { useProcedimentos } from "@/hooks/useProcedimentos";
import { VscSaveAs } from "react-icons/vsc";
import { usePacientes } from "@/hooks/usePacientes";

export default function Page() {
    const { especialidades } = useEspecialidades()
    const { procedimentos } = useProcedimentos()
    const { pacientes } = usePacientes()

    const [buscaEspecialidade, setBuscaEspecialidade] = useState("")
    const [especialidadesSelecionadas, setEspecialidadesSelecionadas] = useState<Especialidade[]>([])

    const [buscaProcedimento, setBuscaProcedimento] = useState("")
    const [procedimentosSelecionados, setProcedimentosSelecionados] = useState<Procedimento[]>([])

    const especialidadesFiltradas = especialidades.filter(especialidade =>
        especialidade.nome.toLowerCase().includes(buscaEspecialidade.toLowerCase()) &&
        !especialidadesSelecionadas.some(item => item.id === especialidade.id)
    )

    const procedimentosFiltrados = procedimentos.filter(procedimento =>
        procedimento.nome.toLowerCase().includes(buscaProcedimento.toLowerCase()) &&
        !procedimentosSelecionados.some(item => item.id === procedimento.id)
    )


    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4 h-full mb-10">
                <div className="p-4 flex flex-col gap-4 row-span-2">
                    <div className="flex items-center justify-between gap-6">
                        <div className="flex items-center my-auto gap-2 text-verde-escuro">
                            <FaUserDoctor className="text-5xl" />
                            <div className="flex flex-col">
                                <h3 className="text-3xl font-bold">Atendimento Médico</h3>
                                <p className="-mt-1">Realização de atendimentos, consulte e registre informações do paciente</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 border border-verde-escuro rounded-lg p-4">
                    <div className="flex justify-between">
                        <div className="flex items-center gap-2 font-bold">
                            <FaUserFriends className="text-3xl" />
                            <h4 className="text-2xl">Pacientes do Período de Atendimento</h4>
                        </div>
                        <div>
                            <p><b>Período:</b> Manhã</p>
                        </div>
                    </div>
                    <div className="overflow-x-scroll border border-verde-escuro rounded-xl">
                        <ul className="grid grid-cols-[40px_1fr_200px_200px_130px_140px_130px] bg-verde/20 p-2 rounded-t-xl">
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>#</p>
                            </li>
                            <li className="text-lg font-bold">
                                <p>Paciente</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Data de Nascimento</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Horário de Chegada</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Pré-Consulta</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Status</p>
                            </li>
                            <li className="text-lg font-bold flex justify-center items-center">
                                <p>Ações</p>
                            </li>
                        </ul>

                        <ul className="mt-2">
                            {
                                pacientes.map(((paciente, i) => {
                                    return (
                                        <li key={i} className="px-2 transition-all duration-300 py-2 hover:bg-verde/10">
                                            <ul className="grid grid-cols-[40px_1fr_200px_200px_130px_140px_130px]">
                                                <li className="flex items-center relative">
                                                    <p className="pl-2">{i + 1}</p>
                                                </li>
                                                <li className="flex items-center">
                                                    <p>{paciente.nomeDoPaciente}</p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p>
                                                        {paciente.dataDeNascimento
                                                            ? new Date(
                                                                paciente.dataDeNascimento.toString().split("T")[0] + "T00:00:00"
                                                            ).toLocaleDateString("pt-BR")
                                                            : ""}
                                                    </p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p>08:40h</p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p className="border border-verde rounded-xl p-2 bg-verde/20 text-center">Pré-Consulta</p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p>Status</p>
                                                </li>
                                                <li className="flex justify-center items-center">
                                                    <p>Ações</p>
                                                </li>
                                            </ul>
                                        </li>
                                    )
                                }))
                            }
                        </ul>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-5">
                    <div className="flex items-center border border-verde/40 p-4 rounded-xl gap-4">
                        <div className="font-bold text-6xl p-8 rounded-full bg-verde-escuro/10 text-verde-escuro">
                            <FaUserAlt />
                        </div>
                        <div className="flex flex-col justify-center">
                            <h4 className="text-2xl font-bold line-clamp-1">Dimi Endrix Martins Miranda</h4>
                            <span ><b className="font-semibold">Nascimento:</b> 08/03/2001 (25 anos e 9 meses)</span>
                            <span ><b className="font-semibold">Idade:</b> 25 anos 9 meses 14 dias</span>
                            <span ><b className="font-semibold">CPF:</b> 082.186.999-02</span>
                        </div>
                    </div>
                    <div>
                        <div className="rounded-lg overflow-hidden border border-verde-escuro h-full flex flex-col">
                            <div className="bg-verde/20 p-2 flex items-center justify-between font-bold">
                                <div className="flex items-center gap-2">
                                    <FaClipboardList />
                                    <h4>Pré-Consulta:</h4>
                                </div>
                                <div className="flex items-center gap-2 p-1 px-2 rounded-lg bg-verde/40">
                                    <FaCheck />
                                    <p>Realizado em 15/04/2026 ás 08:15</p>
                                </div>
                            </div>
                            <div className="p-2 flex-1">
                                <ul className="grid grid-cols-4 max-w-[500px] mx-auto">
                                    <li className="flex flex-col justify-center items-center relative">
                                        <RiExpandHeightFill className="text-xl" />
                                        <p>Altura</p>
                                        <h5 className="text-xl font-bold">1,80m</h5>
                                        <div className="w-[2px] h-full bg-verde absolute top-0 right-0" />
                                    </li>
                                    <li className="flex flex-col justify-center items-center relative">
                                        <RiExpandHeightFill className="text-xl" />
                                        <p>Altura</p>
                                        <h5 className="text-xl font-bold">1,80m</h5>
                                        <div className="w-[2px] h-full bg-verde absolute top-0 right-0" />
                                    </li>
                                    <li className="flex flex-col justify-center items-center relative">
                                        <RiExpandHeightFill className="text-xl" />
                                        <p>Altura</p>
                                        <h5 className="text-xl font-bold">1,80m</h5>
                                        <div className="w-[2px] h-full bg-verde absolute top-0 right-0" />
                                    </li>
                                    <li className="flex flex-col justify-center items-center">
                                        <RiExpandHeightFill className="text-xl" />
                                        <p>Altura</p>
                                        <h5 className="text-xl font-bold">1,80m</h5>
                                    </li>
                                </ul>
                            </div>
                            <div className="flex items-center p-1 justify-between border-t border-verde">
                                <div className="flex items-center gap-1">
                                    <MdEditDocument />
                                    <span>Observações sobre a Pré-Consulta</span>
                                </div>
                                <div>
                                    <button className="flex items-center gap-1 bg-verde p-1 px-2 text-white font-semibold rounded-lg">
                                        <FaEye />
                                        <p>Visualizar</p>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                    <div className="border border-verde rounded-xl p-2 flex flex-col gap-2">
                        <div className="grid grid-cols-4 gap-2">
                            <button className="flex items-center justify-center py-2 rounded-t-lg gap-1 bg-verde-escuro text-white">
                                <IoDocumentTextOutline />
                                <p>Queixas</p>
                            </button>
                            <button className="flex items-center justify-center py-2 rounded-t-lg gap-1 bg-verde-escuro text-white">
                                <GiHealthCapsule />
                                <p>Exame Físico</p>
                            </button>
                            <button className="flex items-center justify-center py-2 rounded-t-lg gap-1 bg-verde-escuro text-white">
                                <MdOutlineHealthAndSafety />
                                <p>Diagnóstico</p>
                            </button>
                            <button className="flex items-center justify-center py-2 rounded-t-lg gap-1 bg-verde-escuro text-white">
                                <RiChatHistoryLine />
                                <p>Histórico</p>
                            </button>
                        </div>
                        <div className="p-2 h-full">
                            <div className="flex flex-col justify-center w-full gap-1 h-full">
                                <label htmlFor="queixas" className="">Informe as queixas do paciente:</label>
                                <textarea name="queixas" id="queixas" className="border border-verde rounded-lg p-4 w-full h-full"></textarea>
                            </div>
                        </div>
                    </div>
                    <div className="border border-verde rounded-xl p-2 flex flex-col gap-4">
                        <div className="flex items-center gap-2 font-bold">
                            <FaUserFriends className="text-3xl" />
                            <h4 className="text-2xl">Consultas e Exames Encaminhados</h4>
                        </div>
                        {/* ESPECIALIDADES */}
                        <div>
                            <h5>Encaminho o paciente a passar pelos seguintes especialistas:</h5>

                            <div className="flex flex-col gap-1 relative">
                                <label className="font-semibold text-zinc-700">
                                    Consultas
                                </label>

                                <input
                                    type="text"
                                    value={buscaEspecialidade}
                                    onChange={e => setBuscaEspecialidade(e.target.value)}
                                    placeholder="Digite o nome da especialidade..."
                                    autoComplete="off"
                                    className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                                />

                                {buscaEspecialidade.trim() !== "" && (
                                    <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg overflow-hidden">

                                        {especialidadesFiltradas.length > 0 ? (
                                            especialidadesFiltradas.map(especialidade => (
                                                <button
                                                    type="button"
                                                    key={especialidade.id}
                                                    onClick={() => {
                                                        setEspecialidadesSelecionadas(prev => [
                                                            ...prev,
                                                            especialidade
                                                        ])
                                                        setBuscaEspecialidade("")
                                                    }}
                                                    className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-zinc-100"
                                                >
                                                    {especialidade.nome}
                                                </button>
                                            ))
                                        ) : (
                                            <div className="px-4 py-3 text-sm text-zinc-500">
                                                Nenhuma especialidade encontrada.
                                            </div>
                                        )}

                                    </div>
                                )}

                                <div className="flex flex-wrap gap-2 mt-2">
                                    {especialidadesSelecionadas.map(especialidade => (
                                        <span key={especialidade.id} className="bg-green-50 text-green-800 border border-green-200 rounded-lg px-3 py-1.5 text-sm flex items-center gap-2">
                                            {especialidade.nome}

                                            <button
                                                type="button"
                                                onClick={() => setEspecialidadesSelecionadas(prev =>
                                                    prev.filter(item => item.id !== especialidade.id)
                                                )}
                                                className="font-bold"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        {/* PROCEDIMENTOS */}
                        <div>
                            <h5>Encaminho o paciente a realizar os seguintes exames:</h5>

                            <div className="flex flex-col gap-1 relative">
                                <label className="font-semibold text-zinc-700">
                                    Procedimentos e exames
                                </label>

                                <input
                                    type="text"
                                    value={buscaProcedimento}
                                    onChange={e => setBuscaProcedimento(e.target.value)}
                                    placeholder="Digite o nome do procedimento..."
                                    autoComplete="off"
                                    className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                                />

                                {buscaProcedimento.trim() !== "" && (
                                    <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg overflow-hidden">

                                        {procedimentosFiltrados.length > 0 ? (
                                            procedimentosFiltrados.map(procedimento => (
                                                <button
                                                    type="button"
                                                    key={procedimento.id}
                                                    onClick={() => {
                                                        setProcedimentosSelecionados(prev => [
                                                            ...prev,
                                                            procedimento
                                                        ])
                                                        setBuscaProcedimento("")
                                                    }}
                                                    className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-zinc-100"
                                                >
                                                    {procedimento.nome}
                                                </button>
                                            ))
                                        ) : (
                                            <div className="px-4 py-3 text-sm text-zinc-500">
                                                Nenhum procedimento encontrado.
                                            </div>
                                        )}

                                    </div>
                                )}
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {procedimentosSelecionados.map(procedimento => (
                                        <span key={procedimento.id} className="bg-green-50 text-green-800 border border-green-200 rounded-lg px-3 py-1.5 text-sm flex items-center gap-2">
                                            {procedimento.nome}

                                            <button
                                                type="button"
                                                onClick={() => setProcedimentosSelecionados(prev =>
                                                    prev.filter(item => item.id !== procedimento.id)
                                                )}
                                                className="font-bold"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="ml-auto">
                    <button className="flex items-center gap-2 border border-verde px-4 py-2 rounded-lg text-xl font-bold duration-300 transition-all hover:bg-verde hover:text-white">
                        <VscSaveAs />
                        <p>Salvar Atendimento</p>
                    </button>
                </div>
            </div>
        </Template>
    )
}