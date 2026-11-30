import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";


// GET - Listar protocolos de exames
export async function GET() {
    try {
        const sessao = await auth();

        if (!sessao?.user) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            );
        }

        const protocolos = await prisma.protocoloDeExame.findMany({
            include: {
                prestador: {
                    select: {
                        id: true,
                        nome: true,
                    },
                },
                unidadeDeAtendimento: {
                    select: {
                        id: true,
                        nome: true,
                    },
                },
                listaDePacientes: true,
            },
            orderBy: {
                dataDaRealizacaoDoExame: "desc",
            },
        });

        return NextResponse.json(protocolos, { status: 200 });

    } catch (erro) {
        console.error("Erro ao buscar protocolos de exames:", erro);

        return NextResponse.json(
            { mensagem: "Erro ao buscar protocolos de exames." },
            { status: 500 }
        );
    }
}


// POST - Criar protocolo de exame
export async function POST(request: NextRequest) {
    try {
        const sessao = await auth();

        if (!sessao?.user) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            );
        }

        const body = await request.json();

        const {
            prestadorId,
            unidadeDeAtendimentoId,
            dataDaRealizacaoDoExame,
            listaDePacientes,
        } = body;

        // Validação dos campos principais
        if (
            !prestadorId ||
            !unidadeDeAtendimentoId ||
            !dataDaRealizacaoDoExame
        ) {
            return NextResponse.json(
                { mensagem: "Preencha os dados obrigatórios do protocolo." },
                { status: 400 }
            );
        }

        // Validação da data de realização
        const dataRealizacao = new Date(
            `${dataDaRealizacaoDoExame}T00:00:00.000Z`
        );

        if (isNaN(dataRealizacao.getTime())) {
            return NextResponse.json(
                { mensagem: "Data de realização inválida." },
                { status: 400 }
            );
        }

        // Validação dos pacientes
        // for (const paciente of listaDePacientes) {
        //     if (
        //         !paciente.nomeDoPaciente?.trim() ||
        //         !paciente.dataDeNascimento ||
        //         !Array.isArray(paciente.tiposDeExames) ||
        //         paciente.tiposDeExames.length === 0
        //     ) {
        //         return NextResponse.json(
        //             {
        //                 mensagem: "Verifique os dados dos pacientes e seus exames.",
        //             },
        //             { status: 400 }
        //         );
        //     }

        //     const dataNascimento = new Date(
        //         `${paciente.dataDeNascimento}T00:00:00.000Z`
        //     );

        //     if (isNaN(dataNascimento.getTime())) {
        //         return NextResponse.json(
        //             {
        //                 mensagem: `Data de nascimento inválida para ${paciente.nomeDoPaciente}.`,
        //             },
        //             { status: 400 }
        //         );
        //     }
        // }

        // Verificar se o prestador e o local existem
        const [prestador, local] = await Promise.all([
            prisma.prestador.findUnique({
                where: { id: Number(prestadorId) },
            }),
            prisma.local.findUnique({
                where: { id: Number(unidadeDeAtendimentoId) },
            }),
        ]);

        if (!prestador || !local) {
            return NextResponse.json(
                { mensagem: "Prestador ou unidade de atendimento não encontrados." },
                { status: 404 }
            );
        }

        // Criar protocolo e pacientes relacionados
        const protocolo = await prisma.protocoloDeExame.create({
            data: {
                prestadorId: Number(prestadorId),
                unidadeDeAtendimentoId: Number(unidadeDeAtendimentoId),
                dataDaRealizacaoDoExame: dataRealizacao,
            },
            include: {
                prestador: true,
                unidadeDeAtendimento: true,
                listaDePacientes: true,
            },
        })

        return NextResponse.json(
            {
                mensagem: "Protocolo de exame criado com sucesso!",
                protocolo,
            },
            { status: 201 }
        );

    } catch (erro) {
        console.error("Erro ao criar protocolo de exame:", erro);

        return NextResponse.json(
            { mensagem: "Erro ao criar protocolo de exame." },
            { status: 500 }
        );
    }
}