
import { usePrestadores } from "@/hooks/usePrestadores"
import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
    Image,
} from "@react-pdf/renderer"

interface PreparoEtiquetaOrtopedia {
    local: string
    data: string,
    hora: string,
    quantidade: number
    medico: string
}

const ETIQUETAS_POR_FOLHA = 4
const COLUNAS = 1
const LINHAS = 4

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
        height: 180,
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
    data,
    hora,
    medico
}: {
    local: string
    data: string
    hora: string
    medico: string
}) {
    const desativarHifenizacao = (palavra: string) => [palavra]
    return (
        <View style={styles.etiqueta} wrap={false}>
            <View style={styles.containerTitulo}>
                <Text style={styles.titulo}>
                    CONSULTA EM ORTOPEDIA
                </Text>
            </View>
            <View style={{ marginTop: 15, display: 'flex', flexDirection: 'column', gap: 15 }}>
                <Text style={styles.profissional}>
                    PROFISSIONAL: {medico}
                </Text>
                <Text style={styles.local}>
                    LOCAL: {local.toUpperCase()} - JOAQUIM TÁVORA - PR
                </Text>
                <Text style={styles.dataEHora}>
                    DATA: {data} AS {hora}H
                </Text>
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
                        TRAZER EXAMES PRONTOS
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
                        SE O PACIENTE NÃO PUDER COMPARECER OU NAO ESTIVER PRECISANDO DA CONSULTA, FAVOR AVISAR!
                    </Text>
                </View>
            </View>
        </View>
    )
}

export default function EtiquetaOrtopedia({
    local,
    data,
    hora,
    quantidade,
    medico
}: PreparoEtiquetaOrtopedia) {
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
                                                data={data}
                                                hora={hora}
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
