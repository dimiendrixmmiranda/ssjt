
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { Prisma } from "@/generated/prisma/client"

interface AreaRecebida {
    id: number | string
    nome: string
    geometria: {
        type: "Polygon"
        coordinates: number[][][]
    }
}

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

        const {
            nome,
            unidadeDeOrigemId,
            cor,
            areas
        } = body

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

        // Validar lista de áreas
        if (!Array.isArray(areas)) {
            return NextResponse.json(
                { erro: "Lista de áreas de atuação inválida." },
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
                {
                    erro: "Essa cor já está sendo utilizada por outro agente comunitário."
                },
                { status: 409 }
            )
        }

        // Validar estrutura das áreas
        for (const area of areas as AreaRecebida[]) {
            if (
                !area ||
                typeof area.nome !== "string" ||
                !area.nome.trim() ||
                !area.geometria ||
                area.geometria.type !== "Polygon" ||
                !Array.isArray(area.geometria.coordinates) ||
                area.geometria.coordinates.length === 0
            ) {
                return NextResponse.json(
                    { erro: "Uma das áreas de atuação possui dados inválidos." },
                    { status: 400 }
                )
            }

            if (
                typeof area.id !== "number" &&
                typeof area.id !== "string"
            ) {
                return NextResponse.json(
                    { erro: "Identificador de área inválido." },
                    { status: 400 }
                )
            }
        }

        // Atualizar agente e sincronizar áreas em uma transação
        const agenteAtualizado = await prisma.$transaction(async (tx) => {

            // 1. Atualizar informações do agente
            await tx.agenteComunitario.update({
                where: { id: agenteId },
                data: {
                    nome: nome.trim(),
                    unidadeDeOrigemId,
                    cor
                }
            })

            // 2. Identificar IDs das áreas que continuam existindo
            const idsExistentes = (areas as AreaRecebida[])
                .filter(
                    area =>
                        typeof area.id === "number" &&
                        Number.isInteger(area.id)
                )
                .map(area => area.id as number)

            // 3. Excluir áreas removidas pelo usuário
            await tx.areaDeAtuacao.deleteMany({
                where: {
                    agenteComunitarioId: agenteId,
                    id: {
                        notIn: idsExistentes
                    }
                }
            })

            // 4. Criar novas áreas ou atualizar existentes
            for (const area of areas as AreaRecebida[]) {

                const geometria =
                    area.geometria as unknown as Prisma.InputJsonValue

                if (typeof area.id === "number") {

                    // Atualizar área existente
                    const atualizacao = await tx.areaDeAtuacao.updateMany({
                        where: {
                            id: area.id,
                            agenteComunitarioId: agenteId
                        },
                        data: {
                            nome: area.nome.trim(),
                            geometria
                        }
                    })

                    if (atualizacao.count === 0) {
                        throw new Error(
                            "Uma das áreas informadas não pertence a este agente."
                        )
                    }

                } else {

                    // Criar nova área
                    await tx.areaDeAtuacao.create({
                        data: {
                            nome: area.nome.trim(),
                            geometria,
                            agenteComunitarioId: agenteId
                        }
                    })
                }
            }

            // 5. Retornar agente atualizado com suas áreas
            return await tx.agenteComunitario.findUnique({
                where: { id: agenteId },
                include: {
                    unidadeDeOrigem: true,
                    areasDeAtuacao: true
                }
            })
        })

        return NextResponse.json({
            mensagem: "Agente comunitário e áreas de atuação atualizados com sucesso!",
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
                {
                    erro: "Essa cor já está sendo utilizada por outro agente comunitário."
                },
                { status: 409 }
            )
        }

        return NextResponse.json(
            {
                erro: erro instanceof Error
                    ? erro.message
                    : "Não foi possível atualizar o agente comunitário."
            },
            { status: 500 }
        )
    }
}
