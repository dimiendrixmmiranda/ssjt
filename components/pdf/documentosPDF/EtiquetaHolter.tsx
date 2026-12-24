
import { Prestador } from "@/generated/prisma/client"
import { PrestadorComRelacoes, usePrestadores } from "@/hooks/usePrestadores"
import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
    Image,
} from "@react-pdf/renderer"


interface PreparoEtiquetaHolter {
    quantidade: number
    local: string
    medico?: PrestadorComRelacoes
}

const ETIQUETAS_POR_FOLHA = 3
const COLUNAS = 1
const LINHAS = 3

const styles = StyleSheet.create({
    page: {
        paddingTop: 4,
        paddingBottom: 4,
        paddingHorizontal: 0,
        backgroundColor: "#FFFFFF",
        fontFamily: "Helvetica",
    },

    linha: {
        flexDirection: "row",
        justifyContent: "center",
        height: 240,
        marginBottom: 0,
    },

    etiqueta: {
        width: "100%",
        height: 245,
        paddingTop: 14,
        paddingLeft: 14,
        paddingRight: 12,
        paddingBottom: 8,
        position: "relative",
        borderWidth: 2,
        borderStyle: "solid",
        borderColor: "#000000",
        marginBottom: 20,
        marginLeft: 20,
        marginRight: 20,
        marginTop: 20,
    },

    etiquetaVazia: {
        width: "80%",
        height: 190,
    },

    titulo: {
        fontSize: 16,
        marginBottom: 11,
        fontWeight: "bold",
        textDecoration: 'underline'
    },

    profissional: {
        fontSize: 14,
        fontWeight: "bold",
        maxWidth: "82%",
    },
    local: {
        fontSize: 14,
        fontWeight: "bold",
        maxWidth: "82%",
    },

    logo: {
        position: "absolute",
        width: 50,
        height: 70,
        right: 8,
        top: 7,
        objectFit: "contain",
    },

    orientacao: {
        display: 'flex',
        gap: 2,
        flexDirection: "row",
        marginTop: 12,
    },

    marcador: {
        fontSize: 12,
        fontWeight: "bold",
        lineHeight: 1.1,
    },

    textoOrientacao: {
        fontSize: 12,
        lineHeight: 1.12,
        fontWeight: "bold",
        maxWidth: '80%'
    },

    containerTitulo: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },

    atencao: {
        fontSize: 12,
        marginBottom: 11,
        marginLeft: 90,
        display: 'flex',
        flexDirection: 'row',
        fontWeight: "bold",
    },

    texto: {
        fontSize: 12,
        marginBottom: 11,
        fontWeight: "bold",
    },

    containerTexto: {
        display: "flex",
        flexDirection: 'column',
        gap: 2,
        marginTop: 20
    },
    dataEHora: {
        fontSize: 14,
        marginTop: 5,
        fontWeight: "bold",
    },
    containerLevarExames: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        marginTop: 10,
        maxWidth: '90%'
    }
})

function Etiqueta({
    local,
    medico
}: {
    local: string
    medico?: PrestadorComRelacoes
}) {
    const desativarHifenizacao = (palavra: string) => [palavra]
    console.log(medico?.nome)
    return (
        <View style={styles.etiqueta} wrap={false}>
            <View style={styles.containerTitulo}>
                <Text style={styles.titulo}>
                    HOLTER - MONITORAMENTO DO RITMO CARDIACO 24 HORAS
                </Text>
            </View>
            <View style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 15 }}>
                <Text style={styles.profissional}>
                    ATENDIMENTO{" "}
                    <Text style={{ textDecoration: "underline" }}>
                        {medico?.id === 29
                            ? "DENTRO DO MUNICÍPIO"
                            : "FORA DO MUNICÍPIO"
                        }
                    </Text>
                </Text>
                <Text style={styles.profissional}>
                    PRESTADOR: {medico?.nome.toUpperCase()}
                </Text>
                <Text style={styles.local}>
                    LOCAL: {local.toUpperCase()} - JOAQUIM TÁVORA - PR
                </Text>
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "flex-start",
                        gap: 30,
                    }}
                >
                    <Text style={styles.dataEHora}>
                        DATA: ____/____
                    </Text>
                    <Text style={styles.dataEHora}>
                        HORA: _________
                    </Text>
                </View>
            </View>
            <View style={styles.containerTexto}>
                <View style={styles.containerLevarExames}>
                    <Image
                        src="/arrow.png"
                        style={{
                            width: 10,
                            height: 10,
                            marginTop: -10,
                        }}
                    />
                    <Text style={styles.texto}>
                        PACIENTE IR/VIR DE BANHO TOMADO
                    </Text>
                </View>
                <View style={styles.containerLevarExames}>
                    <Image
                        src="/arrow.png"
                        style={{
                            width: 10,
                            height: 10,
                            marginTop: -10,
                        }}
                    />
                    <Text style={styles.texto}>
                        HOMENS DEVEM DEPILAR O TORAX ANTES DO EXAME
                    </Text>
                </View>
                <View style={styles.containerLevarExames}>
                    <Image
                        src="/arrow.png"
                        style={{
                            width: 10,
                            height: 10,
                            marginTop: -10,
                        }}
                    />
                    <Text style={styles.texto}>
                        NÃO PASSAR POMADAS OU CREMES CORPORAIS NA REGIÃO DO TORAX
                    </Text>
                </View>
                <View style={styles.containerLevarExames}>
                    <Image
                        src="/arrow.png"
                        style={{
                            width: 10,
                            height: 10,
                            marginTop: -10,
                        }}
                    />
                    <Text style={styles.texto}>
                        NÃO RETIRAR O APARELHO SEM AJUDA DA EQUIPE DE ENFERMAGEM
                    </Text>
                </View>
                <View style={styles.containerLevarExames}>
                    <Image
                        src="/arrow.png"
                        style={{
                            width: 10,
                            height: 10,
                            marginTop: -10,
                        }}
                    />
                    <Text style={styles.texto}>
                        EM CASO DE DESISTÊNCIA, POR FAVOR AVISAR! SUA VAGA SERÁ PASSADA PARA OUTRO PACIENTE
                    </Text>
                </View>
            </View>
        </View>
    )
}

export default function EtiquetaHolter({
    local,
    quantidade,
    medico
}: PreparoEtiquetaHolter) {
    const total = Math.max(0, Math.floor(quantidade))
    console.log(medico)
    const quantidadeDeFolhas = Math.ceil(
        total / ETIQUETAS_POR_FOLHA
    )

    return (
        <Document>
            {Array.from({ length: quantidadeDeFolhas }).map(
                (_, paginaIndex) => (
                    <Page
                        key={paginaIndex}
                        size="A4"
                        orientation="portrait"
                        style={styles.page}
                    >
                        {Array.from({ length: LINHAS }).map(
                            (_, linhaIndex) => (
                                <View
                                    key={linhaIndex}
                                    style={styles.linha}
                                >
                                    {Array.from({
                                        length: COLUNAS,
                                    }).map((_, colunaIndex) => {
                                        const indice =
                                            paginaIndex * ETIQUETAS_POR_FOLHA +
                                            linhaIndex * COLUNAS +
                                            colunaIndex

                                        if (indice >= total) {
                                            return (
                                                <View
                                                    key={colunaIndex}
                                                    style={styles.etiquetaVazia}
                                                />
                                            )
                                        }

                                        return (
                                            <Etiqueta
                                                key={colunaIndex}
                                                local={local || "SELECIONE"}
                                                medico={medico}
                                            />
                                        )
                                    })}
                                </View>
                            )
                        )}
                    </Page>
                )
            )}
        </Document>
    )
}
