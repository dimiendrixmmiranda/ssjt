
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

        const { nome, unidadeDeOrigemId, cor } = body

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

        // Validar cor
        if (
            cor !== null &&
            (typeof cor !== "string" ||
                !/^#[0-9A-Fa-f]{6}$/.test(cor))
        ) {
            return NextResponse.json(
                { erro: "Selecione uma cor válida." },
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

        // Verificar se a cor já pertence a outro agente
        const corEmUso = await prisma.agenteComunitario.findFirst({
            where: {
                cor,
                id: { not: agenteId }
            }
        })

        if (corEmUso) {
            return NextResponse.json(
                { erro: "Essa cor já está sendo utilizada por outro agente comunitário." },
                { status: 409 }
            )
        }

        const agenteAtualizado = await prisma.agenteComunitario.update({
            where: { id: agenteId },
            data: {
                nome: nome.trim(),
                unidadeDeOrigemId,
                cor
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

        // Proteção adicional para conflitos de unicidade
        if (
            typeof erro === "object" &&
            erro !== null &&
            "code" in erro &&
            erro.code === "P2002"
        ) {
            return NextResponse.json(
                { erro: "Essa cor já está sendo utilizada por outro agente comunitário." },
                { status: 409 }
            )
        }

        return NextResponse.json(
            { erro: "Não foi possível atualizar o agente comunitário." },
            { status: 500 }
        )
    }
}
