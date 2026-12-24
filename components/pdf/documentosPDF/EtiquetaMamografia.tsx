import {
    Document,
    Page,
    StyleSheet,
    View,
    Text,
} from "@react-pdf/renderer"

interface PreparoEtiquetaMamografia {
    quantidade: number
}

const styles = StyleSheet.create({
    page: {
        paddingVertical: 12,
        paddingHorizontal: 12,
        backgroundColor: "#FFFFFF",
    },

    grade: {
        flexDirection: "row",
        flexWrap: "wrap",
        width: "100%",
    },

    etiqueta: {
        width: "50%",
        height: 120,
        padding: 8,
        border: "1.5px solid #000",
    },

    containerTitulo: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },

    titulo: {
        fontSize: 14,
        fontWeight: "bold",
        textTransform: "uppercase",
    },

    containerLevarExamesOrientacoes: {
        flexDirection: "row",
        marginLeft: 5,
        maxWidth: "95%",
    },

    texto: {
        fontSize: 11,
        lineHeight: 1.2,
        marginBottom: 6,
        fontWeight: "bold",
    },
})

export default function EtiquetaMamografia({
    quantidade,
}: PreparoEtiquetaMamografia) {

    const total = Math.max(0, Math.floor(quantidade))

    const ETIQUETAS_POR_PAGINA = 12

    const quantidadeDePaginas = Math.ceil(total / ETIQUETAS_POR_PAGINA)

    return (
        <Document>
            {Array.from({ length: quantidadeDePaginas }).map((_, pagina) => (
                <Page
                    key={pagina}
                    size="A4"
                    style={styles.page}
                >
                    <View style={styles.grade}>
                        {Array.from({
                            length: Math.min(
                                ETIQUETAS_POR_PAGINA,
                                total - pagina * ETIQUETAS_POR_PAGINA
                            ),
                        }).map((_, index) => (
                            <View
                                key={index}
                                style={styles.etiqueta}
                                wrap={false}
                            >
                                <View style={styles.containerTitulo}>
                                    <Text style={styles.titulo}>
                                        PREPARO PARA MAMOGRAFIA
                                    </Text>
                                </View>

                                <View style={styles.containerLevarExamesOrientacoes}>
                                    <Text style={styles.texto}>
                                        NO DIA DO EXAME NÃO USAR TALCO,
                                        DESODORANTE OU CREME NAS MAMAS E
                                        NA REGIÃO DAS AXILAS.
                                    </Text>
                                </View>

                                <View style={styles.containerLevarExamesOrientacoes}>
                                    <Text style={styles.texto}>
                                        É NECESSÁRIO LEVAR EXAMES ANTERIORES
                                        DE MAMA (SE HOUVER).
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </Page>
            ))}
        </Document>
    )
}