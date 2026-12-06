
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string; pacienteId: string }> }
) {
    try {
        const sessao = await auth();

        if (!sessao?.user) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            );
        }

        const { id, pacienteId } = await params;

        const protocoloId = Number(id);
        const pacienteIdNumero = Number(pacienteId);

        if (
            !Number.isInteger(protocoloId) ||
            protocoloId <= 0 ||
            !Number.isInteger(pacienteIdNumero) ||
            pacienteIdNumero <= 0
        ) {
            return NextResponse.json(
                { mensagem: "IDs inválidos." },
                { status: 400 }
            );
        }

        // Verifica se o paciente pertence a este protocolo
        const protocolo = await prisma.protocoloDeExame.findFirst({
            where: {
                id: protocoloId,
                listaDePacientes: {
                    some: {
                        id: pacienteIdNumero,
                    },
                },
            },
        });

        if (!protocolo) {
            return NextResponse.json(
                {
                    mensagem:
                        "Protocolo ou paciente não encontrado, ou paciente não pertence a este protocolo.",
                },
                { status: 404 }
            );
        }

        // Exclui somente o paciente vinculado
        await prisma.protocoloDeExame.update({
            where: {
                id: protocoloId,
            },
            data: {
                listaDePacientes: {
                    deleteMany: {
                        id: pacienteIdNumero,
                    },
                },
            },
        });

        return NextResponse.json(
            { mensagem: "Paciente excluído do protocolo com sucesso." },
            { status: 200 }
        );
    } catch (erro) {
        console.error("Erro ao excluir paciente do protocolo:", erro);

        return NextResponse.json(
            { mensagem: "Erro ao excluir paciente do protocolo." },
            { status: 500 }
        );
    }
}
