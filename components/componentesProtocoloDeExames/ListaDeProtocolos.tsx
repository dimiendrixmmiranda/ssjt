'use client'
import { BsBuilding } from "react-icons/bs"
import { TbEyeCog } from "react-icons/tb"

import { Prisma } from "@/generated/prisma/client"
import { useEffect, useMemo, useState } from "react"
import { Paginator, PaginatorPageChangeEvent } from "primereact/paginator"
import { MdOutlineFilterList, MdOutlineFilterListOff, MdSearch } from "react-icons/md"
import { HiOutlineCalendarDateRange } from "react-icons/hi2"
import { SiModelcontextprotocol } from "react-icons/si"
import ListaGeralDePacientes from "./ListaGeralDePacientes"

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

interface ListaProtocolosProps {
    protocolos: ProtocoloComRelacionamentos[]
    onVisualizar: (protocolo: ProtocoloComRelacionamentos) => void
}

export default function ListaDeProtocolos({
    protocolos,
    onVisualizar,
}: ListaProtocolosProps) {
    const [filtroNome, setFiltroNome] = useState("");
    const [filtroData, setFiltroData] = useState("");
    // Valores efetivamente aplicados
    const [nomeAplicado, setNomeAplicado] = useState("");
    const [dataAplicada, setDataAplicada] = useState("");

    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(6);

    useEffect(() => {
        setFirst(0)
    }, [protocolos])


    const protocolosFiltrados = useMemo(() => {
        return protocolos.filter((protocolo) => {
            const nomePrestador = protocolo.prestador.nome
                .toLowerCase()
                .includes(nomeAplicado.toLowerCase().trim());

            const dataProtocolo = new Date(
                protocolo.dataDaRealizacaoDoExame
            ).toLocaleDateString("en-CA", {
                timeZone: "UTC",
            });

            const correspondeData =
                !dataAplicada || dataProtocolo === dataAplicada;

            return nomePrestador && correspondeData;
        });
    }, [protocolos, nomeAplicado, dataAplicada]);


    const protocolosPaginados = useMemo(() => {
        return protocolosFiltrados.slice(first, first + rows);
    }, [protocolosFiltrados, first, rows]);

    const handleFiltrar = () => {
        setNomeAplicado(filtroNome);
        setDataAplicada(filtroData);
        setFirst(0);
    };

    const handleLimparFiltros = () => {
        setFiltroNome("");
        setFiltroData("");
        setNomeAplicado("");
        setDataAplicada("");
        setFirst(0);
    };

    const onPageChange = (event: PaginatorPageChangeEvent) => {
        setFirst(event.first);
        setRows(event.rows);
    }

    const alterarFiltroNome = (valor: string) => {
        setFiltroNome(valor);
        setFirst(0);
    };

    const alterarFiltroData = (valor: string) => {
        setFiltroData(valor);
        setFirst(0);
    };

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 items-end">

                {/* Filtro por nome */}
                <div className="flex flex-col gap-1">
                    <label htmlFor="filtroNome" className="font-semibold">
                        Buscar por nome do prestador:
                    </label>

                    <div className="flex items-center gap-2 border rounded-lg px-3 h-11">
                        <MdSearch className="text-xl text-gray-500" />

                        <input
                            id="filtroNome"
                            type="text"
                            value={filtroNome}
                            onChange={(e) => setFiltroNome(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleFiltrar();
                                }
                            }}
                            placeholder="Digite o nome do prestador..."
                            className="w-full outline-none bg-transparent"
                        />
                    </div>
                </div>

                {/* Filtro por data */}
                <div className="flex flex-col gap-1">
                    <label htmlFor="filtroData" className="font-semibold">
                        Data de realização do exame:
                    </label>

                    <div className="flex items-center gap-2 border rounded-lg px-3 h-11">
                        <HiOutlineCalendarDateRange className="text-xl text-gray-500" />

                        <input
                            id="filtroData"
                            type="date"
                            value={filtroData}
                            onChange={(e) => setFiltroData(e.target.value)}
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
                        <span>Limpar</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleFiltrar}
                        className="flex items-center gap-2 border border-verde p-2 rounded-lg hover:bg-verde hover:text-white transition-all"
                    >
                        <MdOutlineFilterList />
                        <span>Filtrar</span>
                    </button>
                </div>
            </div>

            <div>
                {protocolosPaginados.length > 0 ? (
                    <ul className="grid grid-cols-2 gap-4 3xl:grid-cols-3">
                        {protocolosPaginados.map((protocolo) => (

                            <li
                                key={protocolo.id}
                                className="rounded-lg border border-verde-escuro p-4 flex flex-col gap-2 relative"
                            >

                                {/* Quantidade de pacientes */}
                                <div className="flex items-center gap-6">

                                    <div className="text-6xl">
                                        <BsBuilding />
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-4xl">
                                            {protocolo.listaDePacientes.length} Pacientes
                                        </h4>
                                    </div>

                                </div>

                                {/* Prestador */}
                                <h2 className="font-bold text-xl">
                                    {protocolo.prestador.nome}
                                </h2>

                                {/* Local de realização */}
                                <div>
                                    <p>
                                        Local da Realização do Exame:{" "}
                                        <b>
                                            {protocolo.unidadeDeAtendimento.nome}
                                        </b>
                                    </p>
                                </div>

                                {/* Data de realização */}
                                <div>
                                    <p>
                                        Data da Realização do Exame:{" "}
                                        <b>
                                            {new Date(
                                                protocolo.dataDaRealizacaoDoExame
                                            ).toLocaleDateString("pt-BR", {
                                                timeZone: "UTC",
                                            })}
                                        </b>
                                    </p>
                                </div>

                                {/* Visualizar protocolo */}
                                <button
                                    type="button"
                                    className="flex items-center justify-center gap-2 bg-white border border-verde-escuro cursor-pointer transition-all duration-300 font-bold text-lg py-2 rounded-lg hover:bg-verde-escuro hover:text-white mt-auto"
                                    onClick={() => onVisualizar(protocolo)}
                                >
                                    <TbEyeCog />
                                    <p>Visualizar</p>
                                </button>

                            </li>

                        ))}

                    </ul>

                ) : (
                    <div>
                        <p>Sem Protocolo</p>
                    </div>
                )}
            </div>

            {protocolosPaginados.length > 0 && (
                <Paginator
                    first={first}
                    rows={rows}
                    totalRecords={protocolosFiltrados.length}
                    onPageChange={onPageChange}
                    template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                    className="mt-4"
                />
            )}

            {/* Busca global de pacientes */}
            <ListaGeralDePacientes
                protocolos={protocolos}
                onAbrirProtocolo={(protocoloId) => {
                    const protocolo = protocolos.find(
                        (item) => item.id === protocoloId
                    )

                    if (protocolo) {
                        onVisualizar(protocolo)
                    }
                }}
            />
        </>
    )
}
