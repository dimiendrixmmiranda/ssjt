
import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
    try {
        const sessao = await auth()

        if (!sessao?.user) {
            return NextResponse.json(
                { erro: "Não autorizado." },
                { status: 401 }
            )
        }

        const agentes = await prisma.agenteComunitario.findMany({
            include: {
                areasDeAtuacao: true
            },
            orderBy: {
                nome: "asc"
            }
        })

        return NextResponse.json(agentes, { status: 200 })

    } catch (erro) {
        console.error("ERRO COMPLETO AO BUSCAR AGENTES:", erro)

        return NextResponse.json(
            {
                erro: erro instanceof Error
                    ? erro.message
                    : "Erro desconhecido ao buscar agentes."
            },
            { status: 500 }
        )
    }
}
export async function POST(request: NextRequest) {
    try {
        const sessao = await auth()

        if (!sessao?.user) {
            return NextResponse.json(
                { erro: "Não autorizado." },
                { status: 401 }
            )
        }

        const { nome } = await request.json()

        if (!nome || typeof nome !== "string" || !nome.trim()) {
            return NextResponse.json(
                { erro: "Informe o nome do agente comunitário." },
                { status: 400 }
            )
        }

        const nomeFormatado = nome.trim()

        // Verifica se já existe um agente com esse nome
        const agenteExistente = await prisma.agenteComunitario.findFirst({
            where: {
                nome: {
                    equals: nomeFormatado,
                    mode: "insensitive"
                }
            }
        })

        if (agenteExistente) {
            return NextResponse.json(
                { erro: "Já existe um agente comunitário cadastrado com esse nome." },
                { status: 409 }
            )
        }

        const agente = await prisma.agenteComunitario.create({
            data: {
                nome: nomeFormatado
            }
        })

        return NextResponse.json(
            {
                mensagem: "Agente comunitário cadastrado com sucesso!",
                agente
            },
            { status: 201 }
        )

    } catch (erro) {
        console.error("ERRO COMPLETO AO CADASTRAR AGENTE:", erro)

        return NextResponse.json(
            {
                erro: erro instanceof Error
                    ? erro.message
                    : "Erro desconhecido ao cadastrar agente."
            },
            { status: 500 }
        )
    }
}
