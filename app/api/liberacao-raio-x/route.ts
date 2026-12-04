
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const sessao = await auth();

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            );
        }

        const liberacoes = await prisma.liberacaoDeRaioX.findMany({
            include: {
                usuario: {
                    select: {
                        id: true,
                        nome: true,
                    },
                },
                medicoSolicitante: {
                    select: {
                        id: true,
                        nome: true,
                        crm: true,
                    },
                },
            },
            orderBy: {
                dataHora: "desc",
            },
        });

        return NextResponse.json(liberacoes, { status: 200 });

    } catch (erro) {
        console.error("Erro ao buscar liberações de raio-X:", erro);

        return NextResponse.json(
            { mensagem: "Erro ao buscar liberações de raio-X." },
            { status: 500 }
        );
    }
}

// POST - Registrar liberação de raio-X
export async function POST(req: Request) {
    try {
        const sessao = await auth();

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            );
        }

        const corpo = await req.json();

        const {
            nomePaciente,
            dataNascimento,
            tipoRaioX,
            medicoSolicitanteId,
        } = corpo;

        const idMedico =
            medicoSolicitanteId === "" || medicoSolicitanteId == null
                ? null
                : Number(medicoSolicitanteId);

        if (idMedico !== null && !Number.isInteger(idMedico)) {
            return NextResponse.json(
                { mensagem: "Médico solicitante inválido." },
                { status: 400 }
            );
        }

        if (
            !nomePaciente?.trim() ||
            !dataNascimento ||
            !tipoRaioX?.trim()
        ) {
            return NextResponse.json(
                { mensagem: "Preencha todos os campos obrigatórios." },
                { status: 400 }
            );
        }

        const nascimento = new Date(`${dataNascimento}T00:00:00.000Z`);

        if (isNaN(nascimento.getTime())) {
            return NextResponse.json(
                { mensagem: "Data de nascimento inválida." },
                { status: 400 }
            );
        }

        const liberacao = await prisma.liberacaoDeRaioX.create({
            data: {
                nomePaciente: nomePaciente.trim(),
                dataNascimento: nascimento,
                tipoRaioX: tipoRaioX.trim(),

                medicoSolicitanteId: idMedico,

                // Usuário autenticado no sistema
                usuarioId: sessao.user.id,
            },
            include: {
                usuario: {
                    select: {
                        id: true,
                        nome: true,
                    },
                },
                medicoSolicitante: {
                    select: {
                        id: true,
                        nome: true,
                        crm: true,
                    },
                },
            },
        });

        return NextResponse.json(liberacao, { status: 201 });

    } catch (erro) {
        console.error("Erro ao registrar liberação de raio-X:", erro);

        return NextResponse.json(
            { mensagem: "Erro ao registrar liberação de raio-X." },
            { status: 500 }
        );
    }
}
