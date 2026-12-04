
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

interface Params {
    params: Promise<{ id: string }>;
}

export async function PATCH(
    request: Request,
    { params }: Params
) {
    try {
        const sessao = await auth();

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            );
        }

        const { id } = await params;
        const idNumerico = Number(id);

        if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
            return NextResponse.json(
                { mensagem: "ID da liberação inválido." },
                { status: 400 }
            );
        }

        const resultado = await prisma.liberacaoDeRaioX.updateMany({
            where: {
                id: idNumerico,
                ativo: true,
            },
            data: {
                ativo: false,
                inativadoEm: new Date(),
                inativadoPorId: sessao.user.id,
            },
        });

        if (resultado.count === 0) {
            return NextResponse.json(
                {
                    mensagem:
                        "Liberação não encontrada ou já inativada.",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { mensagem: "Liberação de raio-X inativada com sucesso." },
            { status: 200 }
        );
    } catch (erro) {
        console.error("Erro ao inativar liberação de raio-X:", erro);

        return NextResponse.json(
            { mensagem: "Erro ao inativar a liberação de raio-X." },
            { status: 500 }
        );
    }
}
