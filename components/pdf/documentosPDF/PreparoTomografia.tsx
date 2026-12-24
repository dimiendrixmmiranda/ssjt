
import {
    Document,
    Page,
    StyleSheet,
    Image,
    View,
    Text,
} from "@react-pdf/renderer"

interface PreparoEtiquetaTomografia {
    quantidade: number
}

const styles = StyleSheet.create({
    page: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        backgroundColor: "#FFFFFF",
        flexDirection: "column",
    },

    containerImagem: {
        width: "100%",
        height: "50%",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 5,
    },

    imagem: {
        width: "100%",
        height: "100%",
        objectFit: "contain",
    },

    etiqueta: {
        width: "100%",
        height: 180,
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
    containerTitulo: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        marginBottom: 10
    },
    titulo: {
        fontSize: 12.5,
        fontWeight: "bold",
        textTransform: 'uppercase'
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
        marginLeft: 5,
        maxWidth: '90%'
    },
    texto: {
        fontSize: 12,
        lineHeight: 1.2,
        marginBottom: 8,
        fontWeight: "bold",
    },

})
export default function EtiquetaTomografia({
    quantidade,
}: PreparoEtiquetaTomografia) {

    const total = Math.max(0, Math.floor(quantidade))

    const quantidadeDePaginas = Math.ceil(total / 4)

    return (
        <Document>
            {Array.from({ length: quantidadeDePaginas }).map((_, pagina) => (
                <Page
                    key={pagina}
                    size="A4"
                    style={{
                        padding: 12,
                        backgroundColor: "#FFFFFF",
                    }}
                >
                    <View
                        style={{
                            flexDirection: "row",
                            flexWrap: "wrap",
                            justifyContent: "space-between",
                            alignContent: "space-between",
                            height: "100%",
                        }}
                    >
                        {Array.from({ length: Math.min(4, total - pagina * 4) }).map((_, index) => (
                            <View
                                key={index}
                                style={{
                                    width: "95%",
                                    height: 190,
                                    padding: 12,
                                    border: "2px solid #000",
                                }}
                                wrap={false}
                            >
                                <View style={styles.containerTitulo}>
                                    <Text style={styles.titulo}>
                                        PREPARO PARA A REALIZAÇÃO DO EXAME DE TOMOGRAFIA
                                    </Text>
                                </View>
                                <View style={styles.containerLevarExamesOrientacoes}>
                                    <Image
                                        src="/arrow.png"
                                        style={{
                                            width: 14,
                                            height: 14,
                                            marginTop: -10,
                                        }}
                                    />

                                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                                        4 HORAS DE JEJUM
                                    </Text>
                                </View>
                                <View style={styles.containerLevarExamesOrientacoes}>
                                    <Image
                                        src="/arrow.png"
                                        style={{
                                            width: 14,
                                            height: 14,
                                            marginTop: -10,
                                        }}
                                    />

                                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                                        3 HORAS ANTES DO EXAME
                                    </Text>
                                </View>
                                <View style={[styles.containerLevarExamesOrientacoes, { marginLeft: 25 }]}>
                                    <Image
                                        src="/asterisco.png"
                                        style={{
                                            width: 14,
                                            height: 14,
                                            marginTop: -10,
                                        }}
                                    />

                                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                                        TOMAR 1 COMPRIMIDO DE LORATADINA E 1 COMPRIMIDO DE OMEPRAZOL
                                    </Text>
                                </View>
                                <View style={[styles.containerLevarExamesOrientacoes, { marginLeft: 25 }]}>
                                    <Image
                                        src="/asterisco.png"
                                        style={{
                                            width: 14,
                                            height: 14,
                                            marginTop: -10,
                                        }}
                                    />

                                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                                        SE O PACIENTE FOR DIABÉTICO, DEVE SUSPENDER A MEDICAÇÃO 1 DIA ANTES DO EXAME E 1 DIA DEPOIS (MEDICAMENTOS DE DIABETES: METFOMINA, GALVOSMET E GLIFAGE)
                                    </Text>
                                </View>
                                <View style={[styles.containerLevarExamesOrientacoes, { marginLeft: 25 }]}>
                                    <Image
                                        src="/asterisco.png"
                                        style={{
                                            width: 14,
                                            height: 14,
                                            marginTop: -10,
                                        }}
                                    />

                                    <Text style={styles.texto} hyphenationCallback={(word) => [word]}>
                                        APÓS A REALIZAÇÃO DO EXAME COM CONTRASTE O PACIENTE DEVE BEBER BASTANTE LIQUIDO (ÁGUA) POIS O MESMO SAI NA URINA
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