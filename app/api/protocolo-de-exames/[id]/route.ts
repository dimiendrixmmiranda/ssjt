
import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

interface RouteParams {
    params: Promise<{
        id: string
    }>
}
interface Params {
    params: Promise<{
        id: string
    }>
}
export async function PATCH(
    request: NextRequest,
    { params }: RouteParams
) {
    try {
        const sessao = await auth()

        if (!sessao?.user) {
            return NextResponse.json(
                { erro: "Não autorizado." },
                { status: 401 }
            )
        }

        const { id } = await params
        const protocoloId = Number(id)

        if (!Number.isInteger(protocoloId) || protocoloId <= 0) {
            return NextResponse.json(
                { erro: "Identificador do protocolo inválido." },
                { status: 400 }
            )
        }

        const body = await request.json()
        const { listaDePacientes } = body

        if (
            !Array.isArray(listaDePacientes) ||
            listaDePacientes.length === 0
        ) {
            return NextResponse.json(
                { erro: "Informe pelo menos um paciente." },
                { status: 400 }
            )
        }

        for (const paciente of listaDePacientes) {
            if (
                !paciente.nomeDoPaciente?.trim() ||
                !paciente.dataDeNascimento ||
                !Array.isArray(paciente.tiposDeExames) ||
                paciente.tiposDeExames.length === 0
            ) {
                return NextResponse.json(
                    { erro: "Verifique os dados dos pacientes e seus exames." },
                    { status: 400 }
                )
            }

            const dataNascimento = new Date(
                `${paciente.dataDeNascimento}T00:00:00.000Z`
            )

            if (isNaN(dataNascimento.getTime())) {
                return NextResponse.json(
                    {
                        erro: `Data de nascimento inválida para ${paciente.nomeDoPaciente}.`
                    },
                    { status: 400 }
                )
            }
        }

        const protocolo = await prisma.protocoloDeExame.findUnique({
            where: {
                id: protocoloId
            }
        })

        if (!protocolo) {
            return NextResponse.json(
                { erro: "Protocolo não encontrado." },
                { status: 404 }
            )
        }

        const protocoloAtualizado = await prisma.protocoloDeExame.update({
            where: {
                id: protocoloId
            },
            data: {
                listaDePacientes: {
                    create: listaDePacientes.map((paciente: any) => ({
                        nomeDoPaciente: paciente.nomeDoPaciente.trim(),

                        dataDeNascimento: new Date(
                            `${paciente.dataDeNascimento}T00:00:00.000Z`
                        ),

                        tiposDeExames: paciente.tiposDeExames.map(
                            (exame: string) => exame.trim()
                        ),

                        endereco: paciente.endereco,

                        agenteComunitarioId: paciente.agenteComunitarioId
                            ? Number(paciente.agenteComunitarioId)
                            : null,

                        recebido: paciente.recebido ?? false
                    }))
                }
            },
            include: {
                prestador: true,
                unidadeDeAtendimento: true,
                listaDePacientes: {
                    include: {
                        agenteComunitario: true
                    }
                },
            }
        })

        return NextResponse.json(
            {
                mensagem: "Pacientes adicionados ao protocolo com sucesso!",
                protocolo: protocoloAtualizado
            },
            { status: 200 }
        )

    } catch (erro) {
        console.error("Erro ao adicionar pacientes ao protocolo:", erro)

        return NextResponse.json(
            { erro: "Erro ao adicionar pacientes ao protocolo." },
            { status: 500 }
        )
    }
}


export async function DELETE(
    request: Request,
    { params }: Params
) {
    try {
        const { id } = await params

        const protocoloId = Number(id)

        if (!Number.isInteger(protocoloId) || protocoloId <= 0) {
            return NextResponse.json(
                { erro: "ID do protocolo inválido." },
                { status: 400 }
            )
        }

        const protocolo = await prisma.protocoloDeExame.findUnique({
            where: { id: protocoloId }
        })

        if (!protocolo) {
            return NextResponse.json(
                { erro: "Protocolo não encontrado." },
                { status: 404 }
            )
        }

        await prisma.protocoloDeExame.delete({
            where: { id: protocoloId }
        })

        return NextResponse.json({
            mensagem: "Protocolo excluído com sucesso."
        })

    } catch (erro) {
        console.error("Erro ao excluir protocolo:", erro)

        return NextResponse.json(
            { erro: "Não foi possível excluir o protocolo." },
            { status: 500 }
        )
    }
}