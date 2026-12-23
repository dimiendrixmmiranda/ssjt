
import {
    Document,
    Page,
    StyleSheet,
    Image,
    View,
    Text,
} from "@react-pdf/renderer"

interface PreparoEtiquetaRessonancia {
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
        fontSize: 16,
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
        marginLeft: 15,
        maxWidth: '90%'
    },
    texto: {
        fontSize: 13,
        lineHeight: 1.2,
        marginBottom: 8,
        fontWeight: "bold",
    },

})
export default function EtiquetaRessonancia({
    quantidade,
}: PreparoEtiquetaRessonancia) {

    const total = Math.max(0, Math.floor(quantidade))

    const quantidadeDePaginas = Math.ceil(total / 3)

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
                                    maxHeight: 250,
                                    padding: 14,
                                    border: "2px solid #000",
                                }}
                                wrap={false}
                            >
                                <View style={styles.containerTitulo}>
                                    <Text style={styles.titulo}>
                                        PREPARO PARA RESSONANCIA
                                    </Text>
                                </View>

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
                                        ADULTO OU CRIANÇA ACIMA DE 40KG:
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
                                        Dieta leve na véspera do exame (evitar alimentos fritos, carnes gordurosas, fruta com caroço)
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
                                        Jejum absoluto de 6 horas antes do exame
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
                                        Tomar 2 comprimidos de laxante (dulcolax) ás 20 horas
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
                                        Tomar 40 gotas de luftal antes de deitar e 40 gotas duas horas antes do exame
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
                                        Não é necessário suspender a medicação controlada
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
                                        Se for mulher trazer um absorvente intimo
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