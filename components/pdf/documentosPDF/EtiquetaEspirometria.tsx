
import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
    Image,
} from "@react-pdf/renderer"

interface PreparoEtiquetaEspirometria {
    local: string
    quantidade: number
}

const ETIQUETAS_POR_FOLHA = 4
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
        height: 260,
        marginBottom: 0,
    },

    etiqueta: {
        width: "100%",
        height: 260,
        paddingTop: 14,
        paddingLeft: 14,
        paddingRight: 12,
        paddingBottom: 8,
        position: "relative",
        marginTop: 15,
        marginLeft: 15,
        marginRight: 15,
        marginBottom: 15,
        border: '2px solid #000',
    },

    etiquetaVazia: {
        width: "80%",
        height: 190,
    },

    titulo: {
        fontSize: 16,
        fontWeight: "bold",
        textTransform: 'uppercase',
        marginBottom: 5
    },

    local: {
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 5,
        marginTop: 5,
        maxWidth: "82%",
    },
    doutor: {
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 5,
        marginTop: 5,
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
        fontSize: 14,
        marginBottom: 11,
        display: 'flex',
        flexDirection: 'row',
        fontWeight: "bold",
    },

    texto: {
        fontSize: 13,
        lineHeight: 1.2,
        marginBottom: 11,
        fontWeight: "bold",
    },

    containerTexto: {
        display: "flex",
        flexDirection: 'column',
        gap: 2,
        marginTop: 15
    },
    dataEHora: {
        fontSize: 12,
        fontWeight: "bold",
        marginTop: 5,
        marginBottom: 5,
    },
    containerLevarExames: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 10
    },
    containerLevarExamesOrientacoes: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginLeft: 15,
        maxWidth: '90%'
    },
})

function Etiqueta({
    local,
}: {
    local: string
}) {
    const desativarHifenizacao = (palavra: string) => [palavra]
    return (
        <View style={styles.etiqueta} wrap={false}>
            <View style={styles.containerTitulo}>
                <Text style={styles.titulo}>
                    ESPIROMETRIA - PROVA DE FUNÇÃO PULMONAR
                </Text>
            </View>
            <Text style={styles.local}>
                LOCAL: {local.toUpperCase()} - JOAQUIM TÁVORA - PR
            </Text>
            <Text style={styles.doutor}>
                DR MICHEL DE LIMA
            </Text>
            <View style={styles.containerTexto}>
                <View style={styles.containerLevarExames}>
                    <Image
                        src="/arrow.png"
                        style={{
                            width: 14,
                            height: 14,
                            marginTop: -10,
                        }}
                    />
                    <Text style={styles.texto}>
                        PREPARO PARA O DIA DO EXAME:
                    </Text>
                </View>
                <View style={styles.containerLevarExamesOrientacoes}>
                    <Image
                        src="/asterisco.png"
                        style={{
                            width: 14,
                            height: 14,
                            marginTop: -10,
                        }}
                    />

                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                        NÃO ESTAR EM JEJUM
                    </Text>
                </View>
                <View style={styles.containerLevarExamesOrientacoes}>
                    <Image
                        src="/asterisco.png"
                        style={{
                            width: 14,
                            height: 14,
                            marginTop: -10,
                        }}
                    />

                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                        NÃO TOMAR CAFÉ PRETO
                    </Text>
                </View>
                <View style={styles.containerLevarExamesOrientacoes}>
                    <Image
                        src="/asterisco.png"
                        style={{
                            width: 14,
                            height: 14,
                            marginTop: -10,
                        }}
                    />

                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                        NÃO FUMAR
                    </Text>
                </View>
                <View style={styles.containerLevarExamesOrientacoes}>
                    <Image
                        src="/asterisco.png"
                        style={{
                            width: 14,
                            height: 14,
                            marginTop: -10,
                        }}
                    />

                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                        NÃO USAR REMÉDIO PARA O PULMÃO (BOMBINHA, SPRAY NASAL)
                    </Text>
                </View>
                <View style={styles.containerLevarExamesOrientacoes}>
                    <Image
                        src="/asterisco.png"
                        style={{
                            width: 14,
                            height: 14,
                            marginTop: -10,
                        }}
                    />

                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                        PODE TOMAR OUTROS MEDICAMENTOS DE SUA ROTINA (HIPERTENÇÃO, DIABETES, CORAÇÃO, ETC)
                    </Text>
                </View>
            </View>
        </View>
    )
}

export default function EtiquetaEspirometria({
    local,
    quantidade,
}: PreparoEtiquetaEspirometria) {
    const total = Math.max(0, Math.floor(quantidade))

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
