
import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import {
    StatusConsulta,
    TipoDeConsulta
} from "@/generated/prisma/enums"

// GET - Buscar consultas
export async function GET(request: NextRequest) {
    try {
        const sessao = await auth()

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { erro: "Não autorizado." },
                { status: 401 }
            )
        }

        const { searchParams } = new URL(request.url)

        const pacienteIdParam = searchParams.get("pacienteId")
        const prestadorIdParam = searchParams.get("prestadorId")
        const statusParam = searchParams.get("status")

        const pacienteId = pacienteIdParam
            ? Number(pacienteIdParam)
            : undefined

        const prestadorId = prestadorIdParam
            ? Number(prestadorIdParam)
            : undefined

        if (
            pacienteId !== undefined &&
            (!Number.isInteger(pacienteId) || pacienteId <= 0)
        ) {
            return NextResponse.json(
                { erro: "ID do paciente inválido." },
                { status: 400 }
            )
        }

        if (
            prestadorId !== undefined &&
            (!Number.isInteger(prestadorId) || prestadorId <= 0)
        ) {
            return NextResponse.json(
                { erro: "ID do prestador inválido." },
                { status: 400 }
            )
        }

        if (
            statusParam &&
            !Object.values(StatusConsulta).includes(
                statusParam as StatusConsulta
            )
        ) {
            return NextResponse.json(
                { erro: "Status da consulta inválido." },
                { status: 400 }
            )
        }

        const consultas = await prisma.consulta.findMany({
            where: {
                ...(pacienteId !== undefined && { pacienteId }),
                ...(prestadorId !== undefined && { prestadorId }),
                ...(statusParam && {
                    status: statusParam as StatusConsulta
                })
            },

            orderBy: {
                dataHoraInicio: "desc"
            },

            include: {
                paciente: true,
                prestador: true,
                local: true,
                especialidade: true,
                preConsulta: true,
                encaminhamentos: true
            }
        })

        return NextResponse.json(consultas, { status: 200 })

    } catch (erro) {
        console.error("Erro ao buscar consultas:", erro)

        return NextResponse.json(
            { erro: "Erro ao buscar consultas." },
            { status: 500 }
        )
    }
}


// POST - Iniciar consulta
export async function POST(request: NextRequest) {
    try {
        const sessao = await auth()

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { erro: "Não autorizado." },
                { status: 401 }
            )
        }

        const dados = await request.json()

        const {
            pacienteId,
            prestadorId,
            localId,
            especialidadeId,
            tipoDeConsulta
        } = dados

        // Validar paciente
        const pacienteIdNum = Number(pacienteId)

        if (
            !Number.isInteger(pacienteIdNum) ||
            pacienteIdNum <= 0
        ) {
            return NextResponse.json(
                { erro: "Informe um paciente válido." },
                { status: 400 }
            )
        }

        // Validar prestador
        const prestadorIdNum = Number(prestadorId)

        if (
            !Number.isInteger(prestadorIdNum) ||
            prestadorIdNum <= 0
        ) {
            return NextResponse.json(
                { erro: "Informe um prestador válido." },
                { status: 400 }
            )
        }

        // Validar local (obrigatório)
        const localIdNum = Number(localId)

        if (
            !Number.isInteger(localIdNum) ||
            localIdNum <= 0
        ) {
            return NextResponse.json(
                { erro: "Informe um local de atendimento válido." },
                { status: 400 }
            )
        }

        // Validar especialidade (opcional)
        const especialidadeIdNum = especialidadeId
            ? Number(especialidadeId)
            : undefined

        if (
            especialidadeIdNum !== undefined &&
            (!Number.isInteger(especialidadeIdNum) ||
                especialidadeIdNum <= 0)
        ) {
            return NextResponse.json(
                { erro: "Especialidade inválida." },
                { status: 400 }
            )
        }

        // Validar tipo de consulta, quando informado
        if (
            tipoDeConsulta !== undefined &&
            tipoDeConsulta !== null &&
            !Object.values(TipoDeConsulta).includes(
                tipoDeConsulta as TipoDeConsulta
            )
        ) {
            return NextResponse.json(
                { erro: "Tipo de consulta inválido." },
                { status: 400 }
            )
        }

        // Verificar paciente
        const paciente = await prisma.paciente.findUnique({
            where: {
                id: pacienteIdNum
            }
        })

        if (!paciente || !paciente.ativo) {
            return NextResponse.json(
                { erro: "Paciente não encontrado ou inativo." },
                { status: 404 }
            )
        }

        // Verificar prestador
        const prestador = await prisma.prestador.findUnique({
            where: {
                id: prestadorIdNum
            }
        })

        if (!prestador || !prestador.ativo) {
            return NextResponse.json(
                { erro: "Prestador não encontrado ou inativo." },
                { status: 404 }
            )
        }

        // Verificar local
        const local = await prisma.local.findUnique({
            where: {
                id: localIdNum
            }
        })

        if (!local || !local.ativo) {
            return NextResponse.json(
                { erro: "Local não encontrado ou inativo." },
                { status: 404 }
            )
        }

        // Verificar especialidade, quando informada
        if (especialidadeIdNum !== undefined) {
            const especialidade =
                await prisma.especialidade.findUnique({
                    where: {
                        id: especialidadeIdNum
                    }
                })

            if (!especialidade || !especialidade.ativo) {
                return NextResponse.json(
                    { erro: "Especialidade não encontrada ou inativa." },
                    { status: 404 }
                )
            }
        }

        // Verificar se já existe consulta em andamento
        // Verificar se já existe consulta em andamento
        const consultaEmAndamento = await prisma.consulta.findFirst({
            where: {
                pacienteId: pacienteIdNum,
                status: StatusConsulta.EM_ANDAMENTO
            },
            include: {
                paciente: true,
                prestador: true,
                local: true,
                especialidade: true,
                preConsulta: true,
                encaminhamentos: true
            }
        })

        if (consultaEmAndamento) {

            // Permitir recuperar somente se for do mesmo médico
            if (consultaEmAndamento.prestadorId !== prestadorIdNum) {
                return NextResponse.json(
                    {
                        erro: "Este paciente já possui uma consulta em andamento com outro médico."
                    },
                    { status: 409 }
                )
            }

            return NextResponse.json(
                {
                    mensagem: "Consulta em andamento recuperada.",
                    consulta: consultaEmAndamento
                },
                { status: 200 }
            )
        }

        // Criar consulta
        const consulta = await prisma.consulta.create({
            data: {
                paciente: {
                    connect: {
                        id: pacienteIdNum
                    }
                },

                prestador: {
                    connect: {
                        id: prestadorIdNum
                    }
                },

                local: {
                    connect: {
                        id: localIdNum
                    }
                },

                ...(especialidadeIdNum !== undefined && {
                    especialidade: {
                        connect: {
                            id: especialidadeIdNum
                        }
                    }
                }),

                ...(tipoDeConsulta && {
                    tipoDeConsulta:
                        tipoDeConsulta as TipoDeConsulta
                }),

                status: StatusConsulta.EM_ANDAMENTO,
                dataHoraInicio: new Date()
            },

            include: {
                paciente: true,
                prestador: true,
                local: true,
                especialidade: true,
                preConsulta: true,
                encaminhamentos: true
            }
        })

        return NextResponse.json(
            {
                mensagem: "Consulta iniciada com sucesso.",
                consulta
            },
            { status: 201 }
        )

    } catch (erro) {
        console.error("Erro ao iniciar consulta:", erro)

        return NextResponse.json(
            { erro: "Erro ao iniciar consulta." },
            { status: 500 }
        )
    }
}
