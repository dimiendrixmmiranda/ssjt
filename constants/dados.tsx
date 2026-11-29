'use client'
import { Local } from "@/generated/prisma/browser"
import { AtendimentoDentroOuForaDoMunicipio, CampoDeBusca, CategoriaEspecialidade, Convenio, Deficiencia, EstadoCivil, FatorRH, GrauDeEscolaridade, LadoDoCorpo, PossibilidadeDeRetorno, Raca, Sexo, SituacaoDeEncaminhamento, StatusDeAgendamento, TipoDeAtendimentoDoPrestador, TipoDeConsulta, TipoDeConta, TipoDeLocal, TipoDeLogradouro, TipoSanguineo, UF, Zona } from "@/generated/prisma/enums"
export const opcoesDeTipoDeLocal = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(TipoDeLocal).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]

export const opcoesDeAtendimentoDentroOuForaDoMunicipio = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(AtendimentoDentroOuForaDoMunicipio).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]

export const opcoesDeLocais = (locais: Local[]) => {
    return [
        {
            valor: "",
            label: "Selecione"
        },
        ...locais.map(local => ({
            valor: String(local.id),
            label: local.nome
        }))
    ];
}

export const opcoesDeTipoDeConta = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(TipoDeConta).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]

export const opcoesDeSexo = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(Sexo).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]

export const opcoesDeEstadoCivil = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(EstadoCivil).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesDeCorERaca = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(Raca).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesDeTipoSanguineo = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(TipoSanguineo).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesFatorRH = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(FatorRH).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesDeUF = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(UF).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesDeGrauEscolaridade = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(GrauDeEscolaridade).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesDeTipoLogradouro = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(TipoDeLogradouro).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesDeZona = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(Zona).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesCampoDeBusca = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(CampoDeBusca).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesStatusDeAgendamento = [
    ...Object.values(StatusDeAgendamento).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]

export const opcoesDeDeficiencia = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(Deficiencia).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]

export const opcoesSimNao = [
    { valor: "SIM", label: "Sim" },
    { valor: "NAO", label: "Não" },
]


export const opcoesCategoriaDaConsulta = [
    {
        valor: null,
        label: "Selecione"
    },
    {
        valor: CategoriaEspecialidade.NORMAL,
        label: "Normal"
    },
    {
        valor: CategoriaEspecialidade.TFD,
        label: "TFD"
    }
]


export const opcoesTipoDeConsulta = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(TipoDeConsulta).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]

export const opcoesTipoDeAtendimentoDoPrestador = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(TipoDeAtendimentoDoPrestador).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesSituacaoDeEncaminhamento = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(SituacaoDeEncaminhamento).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesPossibilidadeDeRetorno = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(PossibilidadeDeRetorno).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesLadoDoCorpo = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(LadoDoCorpo).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesDeRetorno = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(PossibilidadeDeRetorno).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]
export const opcoesDeConvenio = [
    {
        valor: '',
        label: "Selecione"
    },
    ...Object.values(Convenio).map(tipo => ({
        valor: tipo,
        label: tipo.replaceAll('_', ' ').toLowerCase()
    }))
]

export const normalizarTexto = (texto: string) =>
    texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim()

export const OPCOES_HORARIOS_DE_MANHA = [
    '07:30',
    '07:35',
    '07:40',
    '07:45',
    '07:50',
    '07:55',
    '08:00',
    '08:05',
    '08:10',
    '08:15',
    '08:20',
    '08:25',
    '08:30',
    '08:35',
    '08:40',
    '08:45',
    '08:50',
    '08:55',
    '09:00',
]

export const OPCOES_HORARIOS_DE_TARDE = [
    '13:00',
    '13:05',
    '13:10',
    '13:15',
    '13:20',
    '13:25',
    '13:30',
    '13:35',
    '13:40',
    '13:45',
    '13:50',
    '13:55',
    '14:00',
    '14:05',
    '14:10',
    '14:15',
    '14:20',
    '14:25',
    '14:30',
]

export const CORES_PRESTADORES = [
    "#2563EB", // Azul
    "#DC2626", // Vermelho
    "#16A34A", // Verde
    "#9333EA", // Roxo
    "#EA580C", // Laranja
    "#0891B2", // Ciano
    "#DB2777", // Rosa
    "#CA8A04", // Amarelo escuro
    "#4F46E5", // Índigo
    "#0D9488", // Turquesa
    "#BE123C", // Cereja
    "#65A30D", // Lima
    "#7C3AED", // Violeta
    "#C2410C", // Laranja escuro
    "#0369A1", // Azul oceano
    "#A21CAF", // Magenta
    "#15803D", // Verde escuro
    "#B45309", // Âmbar
    "#475569", // Cinza azulado
    "#0F766E", // Verde petróleo
    "#6D28D9", // Púrpura
    "#E11D48", // Rosa avermelhado
    "#4D7C0F", // Verde oliva
    "#1D4ED8", // Azul royal
    "#933F5C", // Bordô
    "#0E7490", // Azul profundo
    "#5B8C5A", // Verde musgo
    "#A855F7", // Lilás
    "#D97706", // Mostarda
    "#64748B", // Cinza ardósia
    "#08916A", // Verde esmeralda
    "#C026D3", // Fúcsia
    "#1E40AF", // Azul marinho
    "#B91C1C", // Vermelho escuro
    "#84CC16", // Verde lima
    "#7E22CE", // Roxo escuro
    "#F97316", // Laranja vivo
    "#0F9B8E", // Verde água
    "#9F1239", // Vinho
    "#A16207", // Dourado escuro
]


export interface BloqueioAgenda {
    data: string;
    titulo: string;
    tipo: "FERIADO" | "EVENTO" | "PONTO_FACULTATIVO";
}

export const bloqueiosAgenda: BloqueioAgenda[] = [
    {
        data: "2026-12-25",
        titulo: "Natal",
        tipo: "FERIADO",
    },
    {
        data: "2026-04-10",
        titulo: "Capacitação dos profissionais",
        tipo: "EVENTO",
    },
    {
        data: "2026-12-24",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
    {
        data: "2026-12-26",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
];