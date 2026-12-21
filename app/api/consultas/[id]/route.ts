import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

import {
    StatusConsulta,
    TipoDeConsulta,
    TipoDeEncaminhamento,
    CategoriaEspecialidade,
    SituacaoDeEncaminhamento,
    StatusDeAgendamento
} from "@/generated/prisma/enums"

// GET - Buscar consulta específica
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const sessao = await auth()

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { erro: "Não autorizado." },
                { status: 401 }
            )
        }

        const { id } = await params
        const consultaId = Number(id)

        if (!Number.isInteger(consultaId) || consultaId <= 0) {
            return NextResponse.json(
                { erro: "ID da consulta inválido." },
                { status: 400 }
            )
        }

        const consulta = await prisma.consulta.findUnique({
            where: { id: consultaId },
            include: {
                paciente: true,
                prestador: true,
                local: true,
                especialidade: true,
                preConsulta: true,
                encaminhamentos: {
                    include: {
                        paciente: true,
                        medicoSolicitante: true,
                        unidadeDeOrigem: true,
                        especialidadeEncaminhada: true,
                        procedimento: true
                    }
                }
            }
        })

        if (!consulta) {
            return NextResponse.json(
                { erro: "Consulta não encontrada." },
                { status: 404 }
            )
        }

        return NextResponse.json(consulta, { status: 200 })

    } catch (erro) {
        console.error("Erro ao buscar consulta:", erro)

        return NextResponse.json(
            { erro: "Erro ao buscar consulta." },
            { status: 500 }
        )
    }
}


// PATCH - Atualizar ou finalizar consulta e criar encaminhamentos
export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const sessao = await auth()

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { erro: "Não autorizado." },
                { status: 401 }
            )
        }

        const { id } = await params
        const consultaId = Number(id)

        if (!Number.isInteger(consultaId) || consultaId <= 0) {
            return NextResponse.json(
                { erro: "ID da consulta inválido." },
                { status: 400 }
            )
        }

        const dados = await request.json()

        const consultaExistente = await prisma.consulta.findUnique({
            where: { id: consultaId }
        })

        if (!consultaExistente) {
            return NextResponse.json(
                { erro: "Consulta não encontrada." },
                { status: 404 }
            )
        }

        if (consultaExistente.status !== StatusConsulta.EM_ANDAMENTO) {
            return NextResponse.json(
                {
                    erro: "Esta consulta já foi encerrada e não pode ser alterada."
                },
                { status: 409 }
            )
        }

        const {
            queixas,
            exameFisico,
            diagnostico,
            cid,
            conduta,
            observacoes,
            tipoDeConsulta,
            status,
            preConsulta,
            especialidades = [],
            procedimentos = []
        } = dados

        // Validar os arrays recebidos
        if (
            !Array.isArray(especialidades) ||
            !Array.isArray(procedimentos)
        ) {
            return NextResponse.json(
                { erro: "Os encaminhamentos enviados são inválidos." },
                { status: 400 }
            )
        }

        // Validar tipo de consulta
        if (
            tipoDeConsulta !== undefined &&
            !Object.values(TipoDeConsulta).includes(tipoDeConsulta)
        ) {
            return NextResponse.json(
                { erro: "Tipo de consulta inválido." },
                { status: 400 }
            )
        }

        // Validar status
        if (
            status !== undefined &&
            !Object.values(StatusConsulta).includes(status)
        ) {
            return NextResponse.json(
                { erro: "Status da consulta inválido." },
                { status: 400 }
            )
        }

        // Encaminhamentos só podem ser criados ao finalizar a consulta
        if (
            (especialidades.length > 0 || procedimentos.length > 0) &&
            status !== StatusConsulta.FINALIZADA
        ) {
            return NextResponse.json(
                {
                    erro: "Os encaminhamentos só podem ser criados ao finalizar a consulta."
                },
                { status: 400 }
            )
        }

        // Validar dados de cada especialidade
        for (const item of especialidades) {
            if (
                !Number.isInteger(item.especialidadeId) ||
                item.especialidadeId <= 0
            ) {
                return NextResponse.json(
                    { erro: "Uma das especialidades selecionadas é inválida." },
                    { status: 400 }
                )
            }

            if (
                !Object.values(SituacaoDeEncaminhamento).includes(item.situacao)
            ) {
                return NextResponse.json(
                    { erro: "A situação de um encaminhamento é inválida." },
                    { status: 400 }
                )
            }

            if (
                !Object.values(CategoriaEspecialidade).includes(item.categoria)
            ) {
                return NextResponse.json(
                    { erro: "A categoria de uma especialidade é inválida." },
                    { status: 400 }
                )
            }

            if (
                item.categoria === CategoriaEspecialidade.NORMAL &&
                !Object.values(TipoDeConsulta).includes(item.tipoDeConsulta)
            ) {
                return NextResponse.json(
                    {
                        erro: "Selecione se o encaminhamento é para primeira consulta ou retorno."
                    },
                    { status: 400 }
                )
            }

            if (
                item.categoria === CategoriaEspecialidade.TFD &&
                item.tipoDeConsulta !== null
            ) {
                return NextResponse.json(
                    {
                        erro: "O tipo de consulta não deve ser informado para encaminhamentos TFD."
                    },
                    { status: 400 }
                )
            }
        }

        // Validar dados de cada procedimento
        for (const item of procedimentos) {
            if (
                !Number.isInteger(item.procedimentoId) ||
                item.procedimentoId <= 0
            ) {
                return NextResponse.json(
                    { erro: "Um dos procedimentos selecionados é inválido." },
                    { status: 400 }
                )
            }

            if (
                !Object.values(SituacaoDeEncaminhamento).includes(item.situacao)
            ) {
                return NextResponse.json(
                    { erro: "A situação de um encaminhamento é inválida." },
                    { status: 400 }
                )
            }
        }

        // Montar atualização dos dados clínicos
        const dadosConsulta = {
            ...(queixas !== undefined && { queixas }),
            ...(exameFisico !== undefined && { exameFisico }),
            ...(diagnostico !== undefined && { diagnostico }),
            ...(cid !== undefined && { cid }),
            ...(conduta !== undefined && { conduta }),
            ...(observacoes !== undefined && { observacoes }),

            ...(tipoDeConsulta !== undefined && {
                tipoDeConsulta
            }),

            ...(status !== undefined && {
                status
            }),

            ...(status === StatusConsulta.FINALIZADA ||
                status === StatusConsulta.CANCELADA
                ? { dataHoraFim: new Date() }
                : {})
        }

        // Atualizar consulta, pré-consulta e encaminhamentos na mesma transação
        const consultaAtualizada = await prisma.$transaction(
            async (tx) => {

                const consulta = await tx.consulta.update({
                    where: { id: consultaId },
                    data: dadosConsulta
                })

                // Atualizar ou cadastrar pré-consulta
                if (preConsulta !== undefined && preConsulta !== null) {
                    const dadosPreConsulta = {
                        peso: preConsulta.peso,
                        altura: preConsulta.altura,
                        pressaoSistolica: preConsulta.pressaoSistolica,
                        pressaoDiastolica: preConsulta.pressaoDiastolica,
                        temperatura: preConsulta.temperatura,
                        frequenciaCardiaca: preConsulta.frequenciaCardiaca,
                        frequenciaRespiratoria: preConsulta.frequenciaRespiratoria,
                        saturacaoOxigenio: preConsulta.saturacaoOxigenio,
                        glicemia: preConsulta.glicemia,
                        observacoes: preConsulta.observacoes
                    }

                    await tx.preConsulta.upsert({
                        where: { consultaId },

                        update: {
                            ...dadosPreConsulta,
                            realizadoPor: {
                                connect: { id: sessao.user?.id }
                            },
                            realizadoEm: new Date()
                        },

                        create: {
                            ...dadosPreConsulta,
                            consulta: {
                                connect: { id: consultaId }
                            },
                            realizadoPor: {
                                connect: { id: sessao.user?.id }
                            }
                        }
                    })
                }

                // Criar encaminhamentos somente ao finalizar a consulta
                if (status === StatusConsulta.FINALIZADA) {

                    // Buscar e validar especialidades
                    const idsEspecialidades = especialidades.map(
                        (item: { especialidadeId: number }) => item.especialidadeId
                    )

                    const especialidadesCadastradas =
                        await tx.especialidade.findMany({
                            where: {
                                id: { in: idsEspecialidades },
                                ativo: true
                            }
                        })

                    if (especialidadesCadastradas.length !== new Set(idsEspecialidades).size) {
                        throw new Error(
                            "Uma ou mais especialidades não foram encontradas ou estão inativas."
                        )
                    }

                    for (const item of especialidades) {
                        const especialidade = especialidadesCadastradas.find(
                            esp => esp.id === item.especialidadeId
                        )

                        if (!especialidade) {
                            throw new Error("Especialidade não encontrada.")
                        }

                        // A categoria selecionada precisa existir no cadastro
                        if (!especialidade.categoria.includes(item.categoria)) {
                            throw new Error(
                                `A categoria ${item.categoria} não está disponível para a especialidade ${especialidade.nome}.`
                            )
                        }

                        await tx.encaminhamento.create({
                            data: {
                                tipo: TipoDeEncaminhamento.CONSULTA,

                                pacienteId: consulta.pacienteId,
                                unidadeDeOrigemId: consulta.localId,
                                medicoSolicitanteId: consulta.prestadorId,

                                // Especialidade vinculada à consulta, quando informada
                                especialidadeDoPrestadorId:
                                    consulta.especialidadeId ?? null,

                                especialidadeEncaminhadaId:
                                    item.especialidadeId,

                                categoria: item.categoria,

                                tipoDeConsulta:
                                    item.categoria === CategoriaEspecialidade.NORMAL
                                        ? item.tipoDeConsulta
                                        : null,

                                situacao: item.situacao,

                                statusDeAgendamento:
                                    StatusDeAgendamento.AGUARDANDO_REGULACAO,

                                consultaId: consulta.id,

                                dataDeEntrada: new Date(),

                                cid: consulta.cid
                            }
                        })
                    }

                    // Buscar e validar procedimentos
                    const idsProcedimentos = procedimentos.map(
                        (item: { procedimentoId: number }) => item.procedimentoId
                    )

                    const procedimentosCadastrados =
                        await tx.procedimento.findMany({
                            where: {
                                id: { in: idsProcedimentos },
                                ativo: true
                            }
                        })

                    if (procedimentosCadastrados.length !== new Set(idsProcedimentos).size) {
                        throw new Error(
                            "Um ou mais procedimentos não foram encontrados ou estão inativos."
                        )
                    }

                    for (const item of procedimentos) {
                        await tx.encaminhamento.create({
                            data: {
                                tipo: TipoDeEncaminhamento.PROCEDIMENTO,

                                pacienteId: consulta.pacienteId,
                                unidadeDeOrigemId: consulta.localId,
                                medicoSolicitanteId: consulta.prestadorId,

                                procedimentoId: item.procedimentoId,

                                situacao: item.situacao,

                                statusDeAgendamento:
                                    StatusDeAgendamento.AGUARDANDO_REGULACAO,

                                consultaId: consulta.id,

                                dataDeEntrada: new Date(),

                                cid: consulta.cid
                            }
                        })
                    }
                }

                return await tx.consulta.findUnique({
                    where: { id: consulta.id },
                    include: {
                        paciente: true,
                        prestador: true,
                        local: true,
                        especialidade: true,
                        preConsulta: true,

                        encaminhamentos: {
                            include: {
                                paciente: true,
                                unidadeDeOrigem: true,
                                medicoSolicitante: true,
                                especialidadeDoPrestador: true,
                                especialidadeEncaminhada: true,
                                procedimento: true,
                                membroProcedimento: true,
                                prestadorExecutante: true,
                                localDeAtendimento: true
                            }
                        }
                    }
                })
            }
        )

        return NextResponse.json(
            {
                mensagem:
                    status === StatusConsulta.FINALIZADA
                        ? "Consulta finalizada com sucesso."
                        : status === StatusConsulta.CANCELADA
                            ? "Consulta cancelada com sucesso."
                            : "Consulta atualizada com sucesso.",

                consulta: consultaAtualizada,

                encaminhamentos: consultaAtualizada?.encaminhamentos ?? []
            },
            { status: 200 }
        )

    } catch (erro) {
        console.error("Erro ao atualizar consulta:", erro)

        return NextResponse.json(
            {
                erro: erro instanceof Error
                    ? erro.message
                    : "Erro ao atualizar consulta."
            },
            { status: 500 }
        )
    }
}