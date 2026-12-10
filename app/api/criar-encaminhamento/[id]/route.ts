
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();

        if (!session?.user) {
            return NextResponse.json(
                { erro: "Não autorizado." },
                { status: 401 }
            );
        }

        const { id } = await params;
        const encaminhamentoId = Number(id);

        if (!Number.isInteger(encaminhamentoId) || encaminhamentoId <= 0) {
            return NextResponse.json(
                { erro: "ID do encaminhamento inválido." },
                { status: 400 }
            );
        }

        const body = await request.json();

        const {
            dataDeSaida,
            dataDeAgendamentoLocal,
            prestadorExecutanteId,
            localDeAtendimentoId,
            horarioDeAgendamento
        } = body;

        // Validação dos campos obrigatórios
        if (
            !dataDeAgendamentoLocal ||
            !prestadorExecutanteId ||
            !localDeAtendimentoId ||
            !horarioDeAgendamento
        ) {
            return NextResponse.json(
                { erro: "Preencha os dados obrigatórios do agendamento." },
                { status: 400 }
            );
        }

        // Verifica se o encaminhamento existe
        const encaminhamentoExistente =
            await prisma.encaminhamento.findUnique({
                where: { id: encaminhamentoId }
            });

        if (!encaminhamentoExistente) {
            return NextResponse.json(
                { erro: "Encaminhamento não encontrado." },
                { status: 404 }
            );
        }

        // Verifica se o prestador existe e está ativo
        const prestador = await prisma.prestador.findUnique({
            where: {
                id: Number(prestadorExecutanteId)
            }
        });

        if (!prestador || !prestador.ativo) {
            return NextResponse.json(
                { erro: "Prestador não encontrado ou inativo." },
                { status: 404 }
            );
        }

        // Verifica se o local existe e está ativo
        const local = await prisma.local.findUnique({
            where: {
                id: Number(localDeAtendimentoId)
            }
        });

        if (!local || !local.ativo) {
            return NextResponse.json(
                { erro: "Local de atendimento não encontrado ou inativo." },
                { status: 404 }
            );
        }

        // Validação da data de agendamento
        const dataAgendamento = new Date(dataDeAgendamentoLocal);

        if (isNaN(dataAgendamento.getTime())) {
            return NextResponse.json(
                { erro: "Data de agendamento inválida." },
                { status: 400 }
            );
        }

        // Validação da data de saída
        let dataSaida: Date | null = null;

        if (dataDeSaida) {
            dataSaida = new Date(dataDeSaida);

            if (isNaN(dataSaida.getTime())) {
                return NextResponse.json(
                    { erro: "Data de saída inválida." },
                    { status: 400 }
                );
            }
        }

        // Identifica se é o primeiro agendamento ou uma correção
        const estaEditando =
            encaminhamentoExistente.statusDeAgendamento === "AGENDADO";

        // Se já foi corrigido, não permite outra edição
        if (
            estaEditando &&
            encaminhamentoExistente.editadoUmaVez
        ) {
            return NextResponse.json(
                {
                    erro: "Este agendamento já teve sua única correção realizada."
                },
                { status: 409 }
            );
        }

        // Condição atômica: impede que duas requisições
        // consumam a mesma permissão de edição.
        const resultado = await prisma.encaminhamento.updateMany({
            where: {
                id: encaminhamentoId,
                statusDeAgendamento:
                    encaminhamentoExistente.statusDeAgendamento,
                editadoUmaVez: false
            },
            data: {
                statusDeAgendamento: "AGENDADO",
                dataDeSaida: estaEditando
                    ? encaminhamentoExistente.dataDeSaida
                    : dataSaida,
                dataDeAgendamentoLocal: dataAgendamento,
                prestadorExecutanteId: prestador.id,
                localDeAtendimentoId: local.id,
                horarioDeAgendamento,

                // Só marca como editado quando já estava agendado.
                ...(estaEditando && {
                    editadoUmaVez: true
                })
            }
        })

        // Nenhum registro atualizado significa que o estado
        // mudou ou que a permissão de edição já foi consumida.
        if (resultado.count === 0) {
            return NextResponse.json(
                {
                    erro: "Não foi possível atualizar. Este agendamento já foi corrigido ou sofreu uma alteração simultânea."
                },
                { status: 409 }
            );
        }

        // Busca o encaminhamento atualizado
        const encaminhamentoAtualizado =
            await prisma.encaminhamento.findUnique({
                where: {
                    id: encaminhamentoId
                },
                include: {
                    paciente: true,
                    unidadeDeOrigem: true,
                    medicoSolicitante: true,
                    especialidadeDoPrestador: true,
                    especialidadeEncaminhada: true,
                    procedimento: {
                        include: {
                            membros: true
                        }
                    },
                    membroProcedimento: true,
                    prestadorExecutante: true,
                    localDeAtendimento: true
                }
            });

        return NextResponse.json(encaminhamentoAtualizado, {
            status: 200
        });

    } catch (error) {
        console.error("Erro ao atualizar encaminhamento:", error);

        return NextResponse.json(
            { erro: "Erro interno ao atualizar encaminhamento." },
            { status: 500 }
        );
    }
}
