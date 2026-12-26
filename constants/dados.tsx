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
    "#64748D", // Cinza ardósia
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
    "#38BDF8", // Azul céu
    "#1E8E8A", // Verde oceano
    "#F43F5E", // Coral rosado
    "#8B5CF6", // Ametista
    "#FB923C", // Pêssego intenso
    "#14B8A6", // Verde água
    "#E879F9", // Rosa lilás
    "#A3A3A3", // Cinza médio
    "#365314", // Verde floresta
    "#7F1D1D", // Vermelho vinho
    "#4338CA", // Índigo escuro
    "#D946EF", // Magenta claro
    "#92400E", // Marrom âmbar
    "#0284C7", // Azul oceano claro
    "#86EFAC", // Verde menta
    "#C084FC", // Lavanda
    "#F59E0B", // Âmbar vivo
    "#64748B", // Cinza ardósia
    "#BE185D", // Rosa profundo
    "#166534", // Verde pinho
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
        data: "2026-12-23",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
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
    {
        data: "2026-12-27",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
    {
        data: "2026-12-28",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
    {
        data: "2026-12-29",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
    {
        data: "2026-12-30",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
    {
        data: "2026-12-31",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
    {
        data: "2027-01-01",
        titulo: "Ano Novo",
        tipo: "FERIADO",
    },
    {
        data: "2027-01-02",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
    {
        data: "2027-01-03",
        titulo: "Ponto facultativo",
        tipo: "PONTO_FACULTATIVO",
    },
];


export const codigoDaCintilografia = [
    // 1. Cardiovascular
    {
        nome: "Cintilografia de Coração com Gálio 67",
        codigo: "032",
        codigoDoSus: "02.08.01.001-7"
    },
    {
        nome: "Cintilografia do Miocárdio para Avaliação da Perfusão em Situação de Estresse",
        codigo: "825",
        codigoDoSus: "02.08.01.002-5"
    },
    {
        nome: "Cintilografia do Miocárdio para Avaliação da Perfusão em Situação de Repouso",
        codigo: "988",
        codigoDoSus: "02.08.01.003-3"
    },
    {
        nome: "Linfondo Sentinela",
        codigo: "872",
        codigoDoSus: "04.16.02.024-0"
    },
    {
        nome: "Cintilografia Sincronizada de Câmaras Cardíacas em Situação de Esforço",
        codigo: "073",
        codigoDoSus: "02.08.01.007-6"
    },
    {
        nome: "Cintilografia Sincronizada de Câmaras Cardíacas em Situação de Repouso",
        codigo: "991",
        codigoDoSus: "02.08.01.008-4"
    },

    // 2. Digestivo
    {
        nome: "Cintilografia de Fígado e Baço",
        codigo: "133",
        codigoDoSus: "02.08.02.001-2"
    },
    {
        nome: "Cintilografia de Fígado e Vias Biliares",
        codigo: "447",
        codigoDoSus: "02.08.02.002-0"
    },
    {
        nome: "Cintilografia de Glândulas Salivares Com ou Sem Estímulo",
        codigo: "360",
        codigoDoSus: "02.08.02.003-9"
    },
    {
        nome: "Cintilografia de Pâncreas",
        codigo: "159",
        codigoDoSus: "02.08.02.004-7"
    },
    {
        nome: "Cintilografia para Estudo do Trânsito Esofágico (Líquido)",
        codigo: "174",
        codigoDoSus: "02.08.02.005-5"
    },
    {
        nome: "Cintilografia para Estudo do Trânsito Esofágico (Semi-Sólido)",
        codigo: "968",
        codigoDoSus: "02.08.02.006-3"
    },
    {
        nome: "Cintilografia para Estudo do Trânsito Gástrico",
        codigo: "258",
        codigoDoSus: "02.08.02.007-1"
    },
    {
        nome: "Cintilografia para Pesquisa de Divertículo de Meckel",
        codigo: "878",
        codigoDoSus: "02.08.02.008-0"
    },
    {
        nome: "Cintilografia para Pesquisa de Hemorragia Digestiva Ativa",
        codigo: "208",
        codigoDoSus: "02.08.02.009-8"
    },
    {
        nome: "Cintilografia para Pesquisa de Hemorragia Digestiva Não Ativa",
        codigo: "912",
        codigoDoSus: "02.08.02.010-1"
    },
    {
        nome: "Cintilografia para Pesquisa de Refluxo Gastro-Esofágico",
        codigo: "227",
        codigoDoSus: "02.08.02.011-0"
    },

    // 3. Endócrino
    {
        nome: "Cintilografia de Paratireóides",
        codigo: "070",
        codigoDoSus: "02.08.03.001-8"
    },
    {
        nome: "Cintilografia de Tireóide Com ou Sem Captação",
        codigo: "300",
        codigoDoSus: "02.08.03.002-6"
    },
    {
        nome: "Cintilografia de Tireóide com Teste de Supressão / Estímulo",
        codigo: "493",
        codigoDoSus: "02.08.03.003-4"
    },
    {
        nome: "Cintilografia para Pesquisa de Corpo Inteiro",
        codigo: "511",
        codigoDoSus: "02.08.03.004-2"
    },
    {
        nome: "Dose Terapêutica",
        codigo: "509",
        codigoDoSus: "02.08.03.003-4"
    },

    // 4. Geniturinário
    {
        nome: "Cintilografia de Testículo e Bolsa Escrotal",
        codigo: "786",
        codigoDoSus: "02.08.04.003-0"
    },
    {
        nome: "Cintilografia para Pesquisa de Refluxo Vésico-Ureteral",
        codigo: "443",
        codigoDoSus: "02.08.04.004-8"
    },
    {
        nome: "Cintilografia Renal (Qualitativa e/ou Quantitativa) DMSA",
        codigo: "271",
        codigoDoSus: "02.08.04.005-6"
    },
    {
        nome: "Cistocintilografia Direta",
        codigo: "541",
        codigoDoSus: "02.08.04.006-4"
    },
    {
        nome: "Cistocintilografia Indireta",
        codigo: "644",
        codigoDoSus: "02.08.04.007-2"
    },
    {
        nome: "Estudo Renal Dinâmico Com ou Sem Estímulo DTPA",
        codigo: "312",
        codigoDoSus: "02.08.04.010-2"
    },

    // 5. Esquelético
    {
        nome: "Cintilografia de Articulações e/ou Extremidades e/ou Osso",
        codigo: "251",
        codigoDoSus: "02.08.05.001-9"
    },
    {
        nome: "Cintilografia de Esqueleto (Corpo Inteiro)",
        codigo: "302",
        codigoDoSus: "02.08.05.002-7"
    },
    {
        nome: "Cintilografia de Ossos Com ou Sem Fluxo Sanguíneo (Corpo Inteiro)",
        codigo: "503",
        codigoDoSus: "02.08.05.003-5"
    },
    {
        nome: "Cintilografia de Segmento Ósseo com Gálio 67",
        codigo: "914",
        codigoDoSus: "02.08.05.004-3"
    },

    // 6. Nervoso
    {
        nome: "Cintilografia de Perfusão Cerebral com Tálio (SPECT)",
        codigo: "234",
        codigoDoSus: "02.08.06.001-4"
    },

    // 7. Respiratório
    {
        nome: "Cintilografia de Pulmão para Pesquisa de Aspiração",
        codigo: "352",
        codigoDoSus: "02.08.07.002-8"
    },
    {
        nome: "Cintilografia de Pulmão por Inalação",
        codigo: "549",
        codigoDoSus: "02.08.07.003-6"
    },
    {
        nome: "Cintilografia de Pulmão por Perfusão",
        codigo: "757",
        codigoDoSus: "02.08.07.004-4"
    },

    // 8. Hematológico
    {
        nome: "Linfondo Sentinela",
        codigo: "872",
        codigoDoSus: "02.08.08.004-0"
    },
    {
        nome: "Linfocintilografia",
        codigo: "739",
        codigoDoSus: "02.08.08.004-0"
    },

    // 9. Outros Métodos Diagnósticos em Medicina Nuclear in vivo
    {
        nome: "Cintilografia de Glândula Lacrimal (Dacriocintilografia)",
        codigo: "015",
        codigoDoSus: "02.08.09.002-9"
    },

    // 12. Tratamentos por Medicina Nuclear in vivo
    {
        nome: "Tratamento de Dor Óssea com Samário 153",
        codigo: "860",
        codigoDoSus: "03.03.12.005-3"
    },
    {
        nome: "Tratamento de Hipertireoidismo (Plummer - Até 30 mCi)",
        codigo: "185",
        codigoDoSus: "03.03.12.006-1"
    },
    {
        nome: "Tratamento de Hipertireoidismo (Graves)",
        codigo: "338",
        codigoDoSus: "03.03.12.007-0"
    }
];


export const tiposDeRaioX = [
    { id: 1, nome: "Crânio" },
    { id: 2, nome: "Crânio - AP e perfil" },
    { id: 3, nome: "Crânio - PA e perfil" },
    { id: 4, nome: "Crânio - incidência de Towne" },
    { id: 5, nome: "Ossos da face" },
    { id: 6, nome: "Seios da face" },
    { id: 7, nome: "Seios paranasais" },
    { id: 8, nome: "Ossos nasais" },
    { id: 9, nome: "Órbitas" },
    { id: 10, nome: "Órbitas - bilateral" },
    { id: 11, nome: "Arcos zigomáticos" },
    { id: 12, nome: "Arcada zigomático-malar" },
    { id: 13, nome: "Mandíbula" },
    { id: 14, nome: "Mandíbula - AP e oblíquas" },
    { id: 15, nome: "Maxilar" },
    { id: 16, nome: "Articulação temporomandibular (ATM)" },
    { id: 17, nome: "ATM - bilateral" },
    { id: 18, nome: "ATM - boca aberta e fechada" },
    { id: 19, nome: "Cavum" },
    { id: 20, nome: "Sela túrcica" },
    { id: 21, nome: "Mastoides" },
    { id: 22, nome: "Rochedos" },
    { id: 23, nome: "Laringe" },
    { id: 24, nome: "Hioide" },
    { id: 25, nome: "Coluna cervical" },
    { id: 26, nome: "Coluna cervical - AP e perfil" },
    { id: 27, nome: "Coluna cervical - AP, perfil e oblíquas" },
    { id: 28, nome: "Coluna cervical - com incidência transoral" },
    { id: 29, nome: "Coluna cervical - funcional" },
    { id: 30, nome: "Coluna cervical - flexão e extensão" },
    { id: 31, nome: "Coluna torácica (dorsal)" },
    { id: 32, nome: "Coluna torácica - AP e perfil" },
    { id: 33, nome: "Coluna lombar" },
    { id: 34, nome: "Coluna lombar - AP e perfil" },
    { id: 35, nome: "Coluna lombar - com oblíquas" },
    { id: 36, nome: "Coluna lombossacra" },
    { id: 37, nome: "Coluna lombossacra - AP e perfil" },
    { id: 38, nome: "Coluna lombossacra - com oblíquas" },
    { id: 39, nome: "Coluna lombossacra - funcional" },
    { id: 40, nome: "Coluna lombossacra - flexão e extensão" },
    { id: 41, nome: "Coluna toracolombar" },
    { id: 42, nome: "Coluna toracolombar - dinâmica" },
    { id: 43, nome: "Coluna total" },
    { id: 44, nome: "Coluna total - panorâmica para escoliose" },
    { id: 45, nome: "Região sacrococcígea" },
    { id: 46, nome: "Sacro" },
    { id: 47, nome: "Cóccix" },
    { id: 48, nome: "Tórax" },
    { id: 49, nome: "Tórax - PA" },
    { id: 50, nome: "Tórax - AP" },
    { id: 51, nome: "Tórax - PA e perfil" },
    { id: 52, nome: "Tórax - PA, perfil e oblíqua" },
    { id: 53, nome: "Tórax - inspiração e expiração" },
    { id: 54, nome: "Tórax - apicolordótica" },
    { id: 55, nome: "Tórax - decúbito lateral" },
    { id: 56, nome: "Tórax - incidência de Laurell" },
    { id: 57, nome: "Tórax - padrão OIT" },
    { id: 58, nome: "Costelas" },
    { id: 59, nome: "Costelas - por hemitórax" },
    { id: 60, nome: "Esterno" },
    { id: 61, nome: "Mediastino" },
    { id: 62, nome: "Coração e vasos da base" },
    { id: 63, nome: "Coração e vasos da base - PA e perfil" },
    { id: 64, nome: "Coração e vasos da base - PA, perfil e oblíqua" },
    { id: 65, nome: "Diafragma" },
    { id: 66, nome: "Ombro" },
    { id: 67, nome: "Ombro - AP" },
    { id: 68, nome: "Ombro - AP e perfil" },
    { id: 69, nome: "Ombro - três posições" },
    { id: 70, nome: "Ombro - bilateral" },
    { id: 71, nome: "Articulação escapuloumeral" },
    { id: 72, nome: "Articulação acromioclavicular" },
    { id: 73, nome: "Articulação acromioclavicular - bilateral" },
    { id: 74, nome: "Articulação esternoclavicular" },
    { id: 75, nome: "Clavícula" },
    { id: 76, nome: "Escápula" },
    { id: 77, nome: "Braço" },
    { id: 78, nome: "Úmero" },
    { id: 79, nome: "Cotovelo" },
    { id: 80, nome: "Cotovelo - AP e perfil" },
    { id: 81, nome: "Antebraço" },
    { id: 82, nome: "Rádio e ulna" },
    { id: 83, nome: "Punho" },
    { id: 84, nome: "Punho - AP, perfil e oblíqua" },
    { id: 85, nome: "Punho - bilateral" },
    { id: 86, nome: "Mão" },
    { id: 87, nome: "Mão - AP, perfil e oblíqua" },
    { id: 88, nome: "Mão - bilateral" },
    { id: 89, nome: "Dedos da mão" },
    { id: 90, nome: "Dedos da mão - por dedo" },
    { id: 91, nome: "Mão e punho para idade óssea" },
    { id: 92, nome: "Abdômen" },
    { id: 93, nome: "Abdômen simples" },
    { id: 94, nome: "Abdômen - AP" },
    { id: 95, nome: "Abdômen - AP e perfil" },
    { id: 96, nome: "Abdômen - localizado" },
    { id: 97, nome: "Abdômen agudo" },
    { id: 98, nome: "Abdômen - decúbito dorsal" },
    { id: 99, nome: "Abdômen - em pé" },
    { id: 100, nome: "Abdômen - decúbito lateral" },
    { id: 101, nome: "Abdômen - incidência com raios horizontais" },
    { id: 102, nome: "Bacia" },
    { id: 103, nome: "Bacia - AP" },
    { id: 104, nome: "Bacia - AP e oblíquas" },
    { id: 105, nome: "Bacia - bilateral" },
    { id: 106, nome: "Articulação sacroilíaca" },
    { id: 107, nome: "Articulação sacroilíaca - bilateral" },
    { id: 108, nome: "Articulação coxofemoral" },
    { id: 109, nome: "Articulação coxofemoral - bilateral" },
    { id: 110, nome: "Quadril" },
    { id: 111, nome: "Quadril - AP e perfil" },
    { id: 112, nome: "Quadril - direito" },
    { id: 113, nome: "Quadril - esquerdo" },
    { id: 114, nome: "Coxa" },
    { id: 115, nome: "Fêmur" },
    { id: 116, nome: "Joelho" },
    { id: 117, nome: "Joelho - AP e perfil" },
    { id: 118, nome: "Joelho - AP, perfil e axial" },
    { id: 119, nome: "Joelho - AP, perfil e oblíquas" },
    { id: 120, nome: "Joelho - bilateral" },
    { id: 121, nome: "Patela" },
    { id: 122, nome: "Patela - axial" },
    { id: 123, nome: "Perna" },
    { id: 124, nome: "Tíbia e fíbula" },
    { id: 125, nome: "Tornozelo" },
    { id: 126, nome: "Tornozelo - AP, perfil e oblíqua" },
    { id: 127, nome: "Articulação tibiotársica" },
    { id: 128, nome: "Pé" },
    { id: 129, nome: "Pé - AP, perfil e oblíqua" },
    { id: 130, nome: "Pé - bilateral" },
    { id: 131, nome: "Calcâneo" },
    { id: 132, nome: "Calcâneo - axial e perfil" },
    { id: 133, nome: "Dedos do pé" },
    { id: 134, nome: "Dedos do pé - por dedo" },
    { id: 135, nome: "Membros inferiores - panorâmica" },
    { id: 136, nome: "Escanometria de membros inferiores" },
];


export const opcoesDeRaioX = [
    {
        valor: "",
        label: "Selecione"
    },
    ...tiposDeRaioX.map(raio => ({
        valor: String(raio.id),
        label: raio.nome,
    }))
]

export function formatarDataNascimento(data: Date | string | null | undefined) {
    if (!data) return ""

    const [ano, mes, dia] = typeof data === "string"
        ? data.slice(0, 10).split("-").map(Number)
        : [
            data.getFullYear(),
            data.getMonth() + 1,
            data.getDate()
        ]

    return `${String(dia).padStart(2, "0")}/${String(mes).padStart(2, "0")}/${ano}`
}