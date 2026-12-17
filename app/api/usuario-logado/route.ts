import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { compare, hash } from "bcryptjs"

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

export async function PATCH(request: NextRequest) {
    try {
        const sessao = await auth()

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            )
        }

        const dados = await request.json()

        const {
            nome,
            dataDeNascimento,
            senhaAtual,
            novaSenha,
            confirmacaoNovaSenha
        } = dados

        const atualizandoPerfil =
            nome !== undefined || dataDeNascimento !== undefined

        const atualizandoSenha =
            senhaAtual !== undefined ||
            novaSenha !== undefined ||
            confirmacaoNovaSenha !== undefined

        if (!atualizandoPerfil && !atualizandoSenha) {
            return NextResponse.json(
                { mensagem: "Nenhuma informação foi enviada." },
                { status: 400 }
            )
        }

        const usuario = await prisma.usuario.findUnique({
            where: { id: sessao.user.id },
            select: {
                id: true,
                ativo: true,
                senhaHash: true
            }
        })

        if (!usuario || !usuario.ativo) {
            return NextResponse.json(
                { mensagem: "Usuário não encontrado ou inativo." },
                { status: 404 }
            )
        }

        const atualizacao: {
            nome?: string
            dataDeNascimento?: Date | null
            senhaHash?: string
        } = {}

        // Atualização dos dados pessoais
        if (atualizandoPerfil) {
            if (typeof nome !== "string" || !nome.trim()) {
                return NextResponse.json(
                    { mensagem: "Informe um nome válido." },
                    { status: 400 }
                )
            }

            if (nome.trim().length < 3) {
                return NextResponse.json(
                    { mensagem: "O nome deve ter pelo menos 3 caracteres." },
                    { status: 400 }
                )
            }

            atualizacao.nome = nome.trim()

            if (dataDeNascimento === null || dataDeNascimento === "") {
                atualizacao.dataDeNascimento = null
            } else {
                if (
                    typeof dataDeNascimento !== "string" ||
                    !/^\d{4}-\d{2}-\d{2}$/.test(dataDeNascimento)
                ) {
                    return NextResponse.json(
                        { mensagem: "Data de nascimento inválida." },
                        { status: 400 }
                    )
                }

                const nascimento = new Date(
                    `${dataDeNascimento}T12:00:00.000Z`
                )

                if (
                    Number.isNaN(nascimento.getTime()) ||
                    nascimento.toISOString().slice(0, 10) !== dataDeNascimento
                ) {
                    return NextResponse.json(
                        { mensagem: "Data de nascimento inválida." },
                        { status: 400 }
                    )
                }

                if (nascimento > new Date()) {
                    return NextResponse.json(
                        { mensagem: "A data de nascimento não pode ser futura." },
                        { status: 400 }
                    )
                }

                atualizacao.dataDeNascimento = nascimento
            }
        }

        // Atualização da senha
        if (atualizandoSenha) {
            if (
                !senhaAtual ||
                !novaSenha ||
                !confirmacaoNovaSenha
            ) {
                return NextResponse.json(
                    { mensagem: "Preencha todos os campos de senha." },
                    { status: 400 }
                )
            }

            const senhaValida = await compare(
                senhaAtual,
                usuario.senhaHash
            )

            if (!senhaValida) {
                return NextResponse.json(
                    { mensagem: "A senha atual está incorreta." },
                    { status: 400 }
                )
            }

            if (novaSenha.length < 8) {
                return NextResponse.json(
                    { mensagem: "A nova senha deve ter pelo menos 8 caracteres." },
                    { status: 400 }
                )
            }

            if (novaSenha !== confirmacaoNovaSenha) {
                return NextResponse.json(
                    { mensagem: "A confirmação da nova senha não corresponde." },
                    { status: 400 }
                )
            }

            atualizacao.senhaHash = await hash(novaSenha, 12)
        }

        const usuarioAtualizado = await prisma.usuario.update({
            where: { id: usuario.id },
            data: atualizacao,
            select: {
                id: true,
                nome: true,
                email: true,
                dataDeNascimento: true,
                imagem: true,
                tipoDeConta: true,
                ativo: true,
                local: {
                    select: {
                        id: true,
                        nome: true
                    }
                }
            }
        })

        return NextResponse.json({
            mensagem: "Informações atualizadas com sucesso.",
            usuario: usuarioAtualizado
        })

    } catch (erro) {
        console.error("Erro ao atualizar perfil:", erro)

        return NextResponse.json(
            { mensagem: "Não foi possível atualizar as informações." },
            { status: 500 }
        )
    }
}