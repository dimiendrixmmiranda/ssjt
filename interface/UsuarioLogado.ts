export interface UsuarioLogado {
    id: string;
    nome: string;
    email: string;
    imagem: string | null;
    ativo: boolean;
    tipoDeConta: string;
    dataDeNascimento: string;
    localId: number | null;
    createdAt: string;
    updatedAt: string;
    local: {
        id: number;
        nome: string;
    } | null;
}