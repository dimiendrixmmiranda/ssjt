import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const sessao = await auth();

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { erro: "Usuário não autenticado." },
                { status: 401 }
            );
        }

        const usuario = await prisma.usuario.findUnique({
            where: {
                id: sessao.user.id,
            },
            select: {
                id: true,
                nome: true,
                email: true,
                imagem: true,
                ativo: true,
                tipoDeConta: true,
                dataDeNascimento: true,
                localId: true,
                createdAt: true,
                updatedAt: true,
                local: {
                    select: {
                        id: true,
                        nome: true,
                    },
                },
            },
        });

        if (!usuario) {
            return NextResponse.json(
                { erro: "Usuário não encontrado." },
                { status: 404 }
            );
        }

        return NextResponse.json({ usuario });

    } catch (erro) {
        console.error("Erro ao buscar usuário logado:", erro);

        return NextResponse.json(
            { erro: "Erro ao buscar usuário logado." },
            { status: 500 }
        );
    }
}