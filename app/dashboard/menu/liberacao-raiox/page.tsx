'use client'
import { FaUserDoctor } from "react-icons/fa6";
import Template from "../Template";
import { useState } from "react";
import InputTexto from "@/components/inputs/InputTexto";
import { TbAmbulance, TbBoxModel2Off, TbListDetailsFilled } from "react-icons/tb";
import InputSelect from "@/components/inputs/InputSelect";
import { AiOutlineClear, AiOutlineSelect } from "react-icons/ai";
import { normalizarTexto, opcoesDeRaioX, tiposDeRaioX } from "@/constants/dados";
import InputCheckbox from "@/components/inputs/InputCheckbox";
import { HiSaveAs } from "react-icons/hi";
import InputData from "@/components/inputs/InputData";
import { BsCalendarDate } from "react-icons/bs";
import DialogPersonalizado from "@/components/dialog/DialogPersonalizado";
import { useLiberacaoRaioX } from "@/hooks/useLiberacaoRaioX";
import { FaFilePdf, FaList } from "react-icons/fa";
import { RiDeleteBinFill } from "react-icons/ri";
import { useUsuarios } from "@/hooks/useListaDeUsuarios";
import { Dialog } from "primereact/dialog";
import { LiberacaoDeRaioX } from "@/generated/prisma/client";

import { pdf, PDFDownloadLink } from "@react-pdf/renderer";
import { Document, type DocumentProps } from "@react-pdf/renderer";
import dynamic from "next/dynamic";
import DocumentoLiberacaoRaioX from "@/components/pdf/DocumentoLiberacaoRaioX";
import { Paginator, PaginatorPageChangeEvent } from "primereact/paginator";
import { IoFilterSharp } from "react-icons/io5";
import { MdOutlineFilterList, MdOutlineFilterListOff } from "react-icons/md";
import { PrestadorComRelacoes, usePrestadores } from "@/hooks/usePrestadores";

const PDFViewer = dynamic(
    () => import("@react-pdf/renderer").then(mod => mod.PDFViewer),
    { ssr: false }
);

export default function Page() {
    const { liberacaoRaioX, buscarliberacaoRaioX } = useLiberacaoRaioX()
    const { usuarios } = useUsuarios()
    const { prestadores } = usePrestadores()
    const medicos = prestadores.filter(prestador => prestador.tipo === 'MEDICO')

    const [nome, setNome] = useState("")
    const [tipoDeRaioX, setTipoDeRaioX] = useState("")
    const [dataDeNascimento, setDataDeNascimento] = useState("")
    const [outro, setOutro] = useState(false)

    const [dialogConfirmacao, setDialogConfirmacao] = useState(false)
    const [dialogResultado, setDialogResultado] = useState(false)

    const [tituloResultado, setTituloResultado] = useState("")
    const [mensagemResultado, setMensagemResultado] = useState("")

    const [carregando, setCarregando] = useState(false)

    const [raioxAtual, setRaioxAtual] = useState<LiberacaoDeRaioX | null>(null)
    const [documentoPDF, setDocumentoPDF] = useState<
        React.ReactElement<DocumentProps> | null
    >(null)
    const [dialogInativacao, setDialogInativacao] = useState(false)

    const [dialogRaiox, setDialogRaiox] = useState(false);

    const [first, setFirst] = useState(0)
    const [rows, setRows] = useState(5)

    const [filtroPorNomeDoPaciente, setFiltroPorNomeDoPaciente] = useState("");
    const [nomeAplicado, setNomeAplicado] = useState("");

    const [medicoSolicitante, setMedicoSolicitante] = useState<PrestadorComRelacoes | null>(null)
    const [buscaMedicoSolicitante, setBuscarMedicoSolicitante] = useState('')

    const medicosSolicitadosFiltrados = medicos.filter((medico) =>
        normalizarTexto(medico.nome).includes(
            normalizarTexto(buscaMedicoSolicitante)
        )
    )

    const [raioxPDF, setRaioxPDF] = useState<{
        nomePaciente: string;
        dataNascimento: string;
        tipoRaioX: string;
        medicoSolicitante: string;
        nomeUsuario: string;
        dataHora: Date;
    } | null>(null);

    function limparFormulario() {
        setNome("")
        setDataDeNascimento("")
        setTipoDeRaioX("")
        setOutro(false)
        setMedicoSolicitante(null)
    }

    function onPageChange(event: PaginatorPageChangeEvent) {
        setFirst(event.first);
        setRows(event.rows);
    }

    const liberacoesFiltradas = liberacaoRaioX.filter((liberacao) => {
        const nomePaciente = liberacao.nomePaciente
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();

        const nomeFiltro = nomeAplicado
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();

        return nomePaciente.includes(nomeFiltro);
    });

    const liberacoesPaginadas = liberacoesFiltradas.slice(
        first,
        first + rows
    );

    function handleConfirmarLiberacao(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault()

        if (!nome.trim()) {
            setTituloResultado("Campo obrigatório")
            setMensagemResultado("Informe o nome do paciente.")
            setDialogResultado(true)
            return
        }

        if (!dataDeNascimento) {
            setTituloResultado("Campo obrigatório")
            setMensagemResultado("Informe a data de nascimento do paciente.")
            setDialogResultado(true)
            return
        }

        if (!tipoDeRaioX.trim()) {
            setTituloResultado("Campo obrigatório")
            setMensagemResultado("Selecione ou informe o tipo de raio-X.")
            setDialogResultado(true)
            return
        }

        setDialogConfirmacao(true)
    }

    async function liberarRaioX() {
        setDialogConfirmacao(false);
        setCarregando(true);

        try {
            const resposta = await fetch("/api/liberacao-raio-x", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    nomePaciente: nome.trim(),
                    dataNascimento: dataDeNascimento,
                    tipoRaioX: tipoDeRaioX.trim(),
                    medicoSolicitanteId: medicoSolicitante?.id ?? null,
                }),
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                throw new Error(
                    dados.mensagem || "Não foi possível liberar o raio-X."
                );
            }

            await buscarliberacaoRaioX();

            // Primeiro define os dados do PDF.
            setRaioxPDF({
                nomePaciente: nome.trim(),
                dataNascimento: dataDeNascimento,
                tipoRaioX: buscarRaioX(tipoDeRaioX),
                medicoSolicitante: String(medicoSolicitante?.nome),
                nomeUsuario: dados.usuario?.nome ?? "Não informado",
                dataHora: new Date(),
            });

            // Depois abre a pré-visualização.
            setDialogRaiox(true);

            limparFormulario();

        } catch (erro) {
            console.error("Erro ao liberar raio-X:", erro);

            setTituloResultado("Erro ao liberar raio-X");
            setMensagemResultado(
                erro instanceof Error
                    ? erro.message
                    : "Ocorreu um erro ao registrar a liberação."
            );

            setDialogResultado(true);

        } finally {
            setCarregando(false);
        }
    }

    async function inativarRaioX() {
        if (!raioxAtual) return

        setDialogInativacao(false)
        setCarregando(true)

        try {
            const resposta = await fetch(
                `/api/liberacao-raio-x/${raioxAtual.id}`,
                {
                    method: "PATCH",
                }
            )

            const dados = await resposta.json()

            if (!resposta.ok) {
                throw new Error(
                    dados.mensagem || "Não foi possível inativar a liberação."
                )
            }

            setTituloResultado("Liberação inativada")
            setMensagemResultado(
                "A liberação de raio-X foi inativada com sucesso."
            )

            await buscarliberacaoRaioX()

            setRaioxAtual(null)
        } catch (erro) {
            console.error("Erro ao inativar raio-X:", erro)

            setTituloResultado("Erro ao inativar")
            setMensagemResultado(
                erro instanceof Error
                    ? erro.message
                    : "Ocorreu um erro ao inativar a liberação."
            )
        } finally {
            setCarregando(false)
            setDialogResultado(true)
        }
    }

    function abrirPDFRaioX(raiox: LiberacaoDeRaioX) {
        const nomeDoUsuario =
            usuarios.find(usuario => usuario.id === raiox.usuarioId)?.nome
            ?? "Sistema de Saúde";

        const nomeDoMedico =
            medicos.find(
                medico => medico.id === raiox.medicoSolicitanteId
            )?.nome ?? "Não informado";

        setRaioxPDF({
            nomePaciente: raiox.nomePaciente,
            dataNascimento: new Date(raiox.dataNascimento)
                .toISOString()
                .split("T")[0],
            tipoRaioX: buscarRaioX(raiox.tipoRaioX),
            medicoSolicitante: nomeDoMedico,
            nomeUsuario: nomeDoUsuario,
            dataHora: new Date(raiox.dataHora),
        });

        setDialogRaiox(true);
    }

    const buscarRaioX = (id: string) => {
        return tiposDeRaioX.find(tipo => String(tipo.id) === id)?.nome
            ?? id
    }

    function handleFiltrar() {
        setNomeAplicado(filtroPorNomeDoPaciente.trim());
        setFirst(0);
    }

    function handleLimparFiltros() {
        setFiltroPorNomeDoPaciente("");
        setNomeAplicado("");
        setFirst(0);
    }

    return (
        <Template>
            <div className="p-4 text-verde-escuro flex flex-col gap-4 h-full">
                {/* Cabeçalho */}
                <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center my-auto gap-2 text-verde-escuro">
                        <FaUserDoctor className="text-5xl" />

                        <div className="flex flex-col">
                            <h3 className="text-3xl font-bold">
                                Liberação de Raio - X
                            </h3>

                            <p className="-mt-1">
                                Área específica para a liberação de Raio - X para atendimento no Hospital
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-6 flex-1">
                    <form
                        onSubmit={handleConfirmarLiberacao}
                        className="p-4 border-2 border-verde-escuro rounded-lg flex flex-col gap-4"
                    >
                        <div className="grid grid-cols-3 gap-4">
                            <div className="col-span-3 flex flex-col gap-2 xl:grid xl:grid-cols-[1fr_300px] xl:gap-4">
                                <InputTexto icone={<TbAmbulance />} id="nome" label="Nome do Paciente" nome="nome" placeholder="Digite o nome do paciente..." setValor={setNome} valor={nome} />
                                <InputData icone={<BsCalendarDate />} id="dataDeNascimento" label="Data de Nascimento" nome="dataDeNascimento" placeholder="Data de Nascimento" setValor={setDataDeNascimento} valor={dataDeNascimento} />
                                {/* Medico */}
                                <div className="flex flex-col gap-1 relative col-span-2">
                                    <label
                                        htmlFor="buscaMedicoSolicitante"
                                        className="font-semibold text-zinc-700"
                                    >
                                        Médico Solicitante
                                    </label>
                                    <input
                                        id="buscaMedicoSolicitante"
                                        type="text"
                                        value={
                                            medicoSolicitante
                                                ? medicoSolicitante.nome
                                                : buscaMedicoSolicitante
                                        }
                                        onChange={(e) => {
                                            setBuscarMedicoSolicitante(e.target.value)
                                            setMedicoSolicitante(null)
                                        }}
                                        placeholder="Digite o nome do prestador..."
                                        autoComplete="off"
                                        className="w-full border border-zinc-300 rounded-lg px-3 py-2 outline-none focus:border-verde focus:ring-1 focus:ring-verde"
                                    />
                                    {!medicoSolicitante &&
                                        buscaMedicoSolicitante.trim() !== '' && (
                                            <div
                                                className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg overflow-hidden"
                                            >
                                                {medicosSolicitadosFiltrados.length > 0 ? (
                                                    medicosSolicitadosFiltrados.map((medico) => (
                                                        <button
                                                            type="button"
                                                            key={medico.id}
                                                            onClick={() => {
                                                                setMedicoSolicitante(medico)
                                                                setBuscarMedicoSolicitante('')
                                                            }}
                                                            className="
                                                                    w-full
                                                                    text-left
                                                                    px-4 py-3
                                                                    hover:bg-green-50
                                                                    border-b
                                                                    border-zinc-100
                                                                    transition
                                                                "
                                                        >
                                                            <p className="font-semibold text-zinc-800">
                                                                {medico.nome}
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
                                <div>
                                    <InputSelect
                                        icone={<AiOutlineSelect />}
                                        id="tipoDeRaiox"
                                        label="Tipo de Raio X"
                                        nome="tipoDeRaiox"
                                        setValor={setTipoDeRaioX}
                                        valor={tipoDeRaioX}
                                        opcoes={opcoesDeRaioX}
                                    />
                                </div>
                                <div className="mt-2">
                                    <InputCheckbox
                                        id="outroRaioX"
                                        label="Informa outro tipo de Raio X"
                                        nome="outroRaioX"
                                        setValor={setOutro}
                                        valor={outro}
                                    />
                                </div>
                                {
                                    outro && (
                                        <div className="xl:col-span-2">
                                            <InputTexto icone={<TbAmbulance />} id="outroRaioX" label="Informe o nome do Raio X" nome="outroRaioX" placeholder="Digite o nome do Raio X" setValor={setTipoDeRaioX} valor={tipoDeRaioX} />
                                        </div>
                                    )
                                }

                            </div>
                        </div>
                        <div className="flex items-center gap-3 ml-auto">
                            <button
                                type="button"
                                onClick={limparFormulario}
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
                                <p>{carregando ? "Liberando..." : "Liberar"}</p>
                            </button>
                        </div>
                    </form>
                    <div className="h-full">
                        {liberacaoRaioX.length > 0 ? (
                            <div className="p-4 border-2 border-verde-escuro rounded-lg flex flex-col gap-4">
                                <div className="flex items-center gap-2 font-bold text-xl">
                                    <FaList />
                                    <h2>Lista de pacientes com raio X já liberado:</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-end">
                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="filtroPorNome">
                                            Buscar por nome do paciente:
                                        </label>

                                        <input
                                            type="search"
                                            name="filtroPorNome"
                                            id="filtroPorNome"
                                            value={filtroPorNomeDoPaciente}
                                            onChange={(e) =>
                                                setFiltroPorNomeDoPaciente(e.target.value)
                                            }
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    e.preventDefault();
                                                    handleFiltrar();
                                                }
                                            }}
                                            className="shadow-[0px_0px_2px_1px_var(--verde-escuro)] p-2 rounded-lg text-lg transition-all duration-200 focus:outline-verde h-[35px]"
                                        />
                                    </div>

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
                                
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[1300px] text-left">
                                        <thead>
                                            <tr className="border-b-2 border-verde-escuro">
                                                <th className="p-2">Nome do Paciente</th>
                                                <th className="p-2">Data de Nascimento</th>
                                                <th className="p-2">Tipo de Raio X</th>
                                                <th className="p-2">Médico Solicitante</th>
                                                <th className="p-2">Liberado Por</th>
                                                <th className="p-2">Data</th>
                                                <th className="p-2 flex justify-center items-center">Ações</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {liberacoesPaginadas.length > 0 ? (
                                                liberacoesPaginadas.map((liberacaoRaioX) => {
                                                    const nomeDoUsuario = usuarios.find(usuario => usuario.id === liberacaoRaioX.usuarioId)?.nome
                                                    console.log(liberacaoRaioX)
                                                    return (
                                                        (
                                                            <tr key={liberacaoRaioX.id} className={`border-b border-gray-300 ${liberacaoRaioX.ativo ? 'bg-green-600 text-white' : 'bg-red-500 text-white'}`}>
                                                                <td className="p-2 capitalize">{liberacaoRaioX.nomePaciente.toLowerCase()}</td>
                                                                <td className="p-2">{
                                                                    new Date(liberacaoRaioX.dataHora).toLocaleString("pt-BR", {
                                                                        timeZone: "America/Sao_Paulo",
                                                                    })}
                                                                </td>
                                                                <td className="p-2">
                                                                    {
                                                                        tiposDeRaioX.find(tipo => String(tipo.id) == liberacaoRaioX.tipoRaioX)?.nome
                                                                    }
                                                                </td>
                                                                <td className="p-2">
                                                                    {
                                                                        medicos.find(medico => medico.id === liberacaoRaioX.medicoSolicitanteId)?.nome
                                                                    }
                                                                </td>
                                                                <td className="p-2">
                                                                    {nomeDoUsuario}
                                                                </td>
                                                                <td className="p-2">
                                                                    {new Date(liberacaoRaioX.dataHora).toLocaleString("pt-BR", {
                                                                        timeZone: "America/Sao_Paulo",
                                                                        day: "2-digit",
                                                                        month: "2-digit",
                                                                        year: "numeric",
                                                                        hour: "2-digit",
                                                                        minute: "2-digit",
                                                                    }).replace(",", " às")}
                                                                </td>
                                                                <td className="p-2 flex justify-center items-center gap-2 mt-1">
                                                                    <button
                                                                        type="button"
                                                                        className="flex items-center gap-2 bg-white p-1 rounded-md text-red-500 hover:bg-red-500 hover:text-white duration-300 transition-all"
                                                                        onClick={() => {
                                                                            setRaioxAtual(liberacaoRaioX)
                                                                            setDialogInativacao(true)
                                                                        }}
                                                                    >
                                                                        <TbBoxModel2Off />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        className="flex items-center gap-2 bg-white p-1 rounded-md text-amber-500 hover:bg-amber-500 hover:text-white duration-300 transition-all"
                                                                        onClick={() => abrirPDFRaioX(liberacaoRaioX)}
                                                                    >
                                                                        <TbListDetailsFilled />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        )
                                                    )
                                                })
                                            ) : (
                                                <tr>
                                                    <td colSpan={5} className="p-4 text-center">
                                                        Nenhum procedimento cadastrado.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ) : (
                            <div className="p-4 border-2 border-verde-escuro rounded-lg flex flex-col justify-center items-center gap-4 h-full">
                                <h2 className="font-bold text-4xl text-center">Nenhuma Solicitação de Raio-X</h2>
                            </div>
                        )}
                    </div>
                    <Paginator
                        first={first}
                        rows={rows}
                        totalRecords={liberacoesFiltradas.length}
                        onPageChange={onPageChange}
                    />
                </div>
            </div>

            <DialogPersonalizado
                visivel={dialogConfirmacao}
                titulo="Confirmar liberação de raio-X"
                mensagem={`Deseja liberar o exame "${tipoDeRaioX}" para o paciente ${nome}?`}
                textoConfirmar="Confirmar"
                textoCancelar="Cancelar"
                mostrarCancelar={true}
                aoConfirmar={liberarRaioX}
                aoCancelar={() => setDialogConfirmacao(false)}
            />

            <DialogPersonalizado
                visivel={dialogResultado}
                titulo={tituloResultado}
                mensagem={mensagemResultado}
                textoConfirmar="Entendi"
                mostrarCancelar={false}
                aoConfirmar={() => setDialogResultado(false)}
                aoCancelar={() => setDialogResultado(false)}
            />


            <DialogPersonalizado
                visivel={dialogInativacao}
                titulo="Inativar liberação de raio-X"
                mensagem={`Deseja realmente inativar a liberação de raio-X de "${raioxAtual?.nomePaciente}" para o exame "${raioxAtual?.tipoRaioX ? buscarRaioX(raioxAtual.tipoRaioX) : ""}"?`}
                textoConfirmar="Inativar"
                textoCancelar="Cancelar"
                mostrarCancelar={true}
                aoConfirmar={inativarRaioX}
                aoCancelar={() => {
                    setDialogInativacao(false)
                    setRaioxAtual(null)
                }}
            />

            <Dialog
                header="Pré-visualização da liberação de raio-X"
                visible={dialogRaiox}
                onHide={() => setDialogRaiox(false)}
                style={{ width: "65vw", height: '90vh' }}
                maximizable
                modal
            >
                {raioxPDF && (
                    <PDFViewer
                        key={`${raioxPDF.nomePaciente}-${raioxPDF.dataHora.getTime()}`}
                        width="100%"
                        height="100%"
                        showToolbar
                    >
                        <DocumentoLiberacaoRaioX
                            nomePaciente={raioxPDF.nomePaciente}
                            dataNascimento={raioxPDF.dataNascimento}
                            tipoRaioX={raioxPDF.tipoRaioX}
                            medicoSolicitante={raioxPDF.medicoSolicitante}
                            nomeUsuario={raioxPDF.nomeUsuario}
                            dataHora={raioxPDF.dataHora}
                        />
                    </PDFViewer>
                )}
            </Dialog>
        </Template>
    )
}