
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const agenteId = Number(id)

        if (!Number.isInteger(agenteId) || agenteId <= 0) {
            return NextResponse.json(
                { erro: "ID do agente comunitário inválido." },
                { status: 400 }
            )
        }

        const body = await request.json()

        const { nome, unidadeDeOrigemId } = body

        if (!nome?.trim()) {
            return NextResponse.json(
                { erro: "O nome do agente é obrigatório." },
                { status: 400 }
            )
        }

        if (
            !Number.isInteger(unidadeDeOrigemId) ||
            unidadeDeOrigemId <= 0
        ) {
            return NextResponse.json(
                { erro: "Selecione uma unidade de origem válida." },
                { status: 400 }
            )
        }

        const agenteExistente = await prisma.agenteComunitario.findUnique({
            where: { id: agenteId }
        })

        if (!agenteExistente) {
            return NextResponse.json(
                { erro: "Agente comunitário não encontrado." },
                { status: 404 }
            )
        }

        const localExistente = await prisma.local.findUnique({
            where: { id: unidadeDeOrigemId }
        })

        if (!localExistente) {
            return NextResponse.json(
                { erro: "Unidade de origem não encontrada." },
                { status: 404 }
            )
        }
        const agenteAtualizado = await prisma.agenteComunitario.update({
            where: { id: agenteId },
            data: {
                nome: nome.trim(),
                unidadeDeOrigemId
            },
            include: {
                unidadeDeOrigem: true
            }
        })
        return NextResponse.json({
            mensagem: "Agente comunitário atualizado com sucesso!",
            agente: agenteAtualizado
        })
    } catch (erro) {
        console.error("Erro ao atualizar agente comunitário:", erro)
        return NextResponse.json(
            { erro: "Não foi possível atualizar o agente comunitário." },
            { status: 500 }
        )
    }
}
