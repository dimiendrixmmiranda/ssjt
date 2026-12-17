
import { NextResponse } from "next/server"
import { randomUUID } from "crypto"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import cloudinary from "@/lib/cloudinary"

const TAMANHO_MAXIMO = 3 * 1024 * 1024

const TIPOS_PERMITIDOS = [
    "image/jpeg",
    "image/png",
    "image/webp",
]

function validarAssinaturaImagem(
    buffer: Buffer,
    tipo: string
) {
    if (tipo === "image/jpeg") {
        return (
            buffer[0] === 0xff &&
            buffer[1] === 0xd8 &&
            buffer[2] === 0xff
        )
    }

    if (tipo === "image/png") {
        return buffer.subarray(0, 8).equals(
            Buffer.from([
                0x89, 0x50, 0x4e, 0x47,
                0x0d, 0x0a, 0x1a, 0x0a
            ])
        )
    }

    if (tipo === "image/webp") {
        return (
            buffer.toString("ascii", 0, 4) === "RIFF" &&
            buffer.toString("ascii", 8, 12) === "WEBP"
        )
    }

    return false
}

export async function POST(request: Request) {
    let publicIdNovo: string | null = null
    let etapa = "inicialização"

    try {
        const sessao = await auth()
        etapa = "autenticação"

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            )
        }

        if (
            !process.env.CLOUDINARY_CLOUD_NAME ||
            !process.env.CLOUDINARY_API_KEY ||
            !process.env.CLOUDINARY_API_SECRET
        ) {
            return NextResponse.json(
                { mensagem: "Cloudinary não configurado." },
                { status: 500 }
            )
        }

        const usuario = await prisma.usuario.findUnique({
            where: {
                id: sessao.user.id
            },
            select: {
                id: true,
                ativo: true,
                imagemPublicId: true
            }
        })

        if (!usuario || !usuario.ativo) {
            return NextResponse.json(
                { mensagem: "Usuário não encontrado ou inativo." },
                { status: 404 }
            )
        }

        const formData = await request.formData()
        const arquivo = formData.get("foto")

        if (!(arquivo instanceof File)) {
            return NextResponse.json(
                { mensagem: "Nenhuma imagem foi enviada." },
                { status: 400 }
            )
        }

        if (!TIPOS_PERMITIDOS.includes(arquivo.type)) {
            return NextResponse.json(
                { mensagem: "Formato de imagem não permitido." },
                { status: 400 }
            )
        }

        if (arquivo.size === 0 || arquivo.size > TAMANHO_MAXIMO) {
            return NextResponse.json(
                { mensagem: "A imagem deve ter no máximo 3 MB." },
                { status: 400 }
            )
        }

        const buffer = Buffer.from(
            await arquivo.arrayBuffer()
        )

        if (!validarAssinaturaImagem(buffer, arquivo.type)) {
            return NextResponse.json(
                { mensagem: "O arquivo enviado não é uma imagem válida." },
                { status: 400 }
            )
        }

        publicIdNovo = `usuario-${usuario.id}-${randomUUID()}`

        const imagem = await cloudinary.uploader.upload(
            `data:${arquivo.type};base64,${buffer.toString("base64")}`,
            {
                folder: "ssjt/perfis",
                public_id: publicIdNovo,
                resource_type: "image",
                overwrite: false
            }
        )

        try {
            await prisma.usuario.update({
                where: {
                    id: usuario.id
                },
                data: {
                    imagem: imagem.secure_url,
                    imagemPublicId: imagem.public_id
                }
            })
        } catch (erro) {
            await cloudinary.uploader.destroy(
                imagem.public_id,
                { resource_type: "image" }
            ).catch(() => null)

            throw erro
        }

        // Exclui a foto anterior somente depois de salvar a nova.
        if (usuario.imagemPublicId) {
            await cloudinary.uploader.destroy(
                usuario.imagemPublicId,
                { resource_type: "image" }
            ).catch((erro) => {
                console.error("Erro ao excluir foto anterior:", erro)
            })
        }

        return NextResponse.json({
            mensagem: "Foto de perfil atualizada com sucesso.",
            imagem: imagem.secure_url
        })

    } catch (erro) {
        console.error("Erro ao atualizar foto de perfil:", erro)

        return NextResponse.json(
            { mensagem: "Não foi possível atualizar a foto de perfil." },
            { status: 500 }
        )
    }
}

export async function DELETE() {
    try {
        const sessao = await auth()

        if (!sessao?.user?.id) {
            return NextResponse.json(
                { mensagem: "Não autorizado." },
                { status: 401 }
            )
        }

        const usuario = await prisma.usuario.findUnique({
            where: {
                id: sessao.user.id
            },
            select: {
                id: true,
                imagemPublicId: true
            }
        })

        if (!usuario) {
            return NextResponse.json(
                { mensagem: "Usuário não encontrado." },
                { status: 404 }
            )
        }

        await prisma.usuario.update({
            where: {
                id: usuario.id
            },
            data: {
                imagem: null,
                imagemPublicId: null
            }
        })

        if (usuario.imagemPublicId) {
            await cloudinary.uploader.destroy(
                usuario.imagemPublicId,
                { resource_type: "image" }
            ).catch((erro) => {
                console.error("Erro ao excluir imagem do Cloudinary:", erro)
            })
        }

        return NextResponse.json({
            mensagem: "Foto de perfil removida com sucesso.",
            imagem: null
        })

    } catch (erro) {
        console.error("Erro ao remover foto de perfil:", erro)

        return NextResponse.json(
            { mensagem: "Não foi possível remover a foto de perfil." },
            { status: 500 }
        )
    }
}
