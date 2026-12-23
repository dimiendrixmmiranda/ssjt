
import {
    Document,
    Page,
    StyleSheet,
    Image,
    View,
    Text,
} from "@react-pdf/renderer"

interface PreparoTesteDeEsteira {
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
        marginBottom: 15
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
        marginLeft: 5,
        maxWidth: '90%'
    },
    texto: {
        fontSize: 13,
        lineHeight: 1.2,
        marginBottom: 8,
        fontWeight: "bold",
    },
    avisoFinal: {
        fontSize: 14,
        lineHeight: 1.2,
        marginBottom: 8,
        fontWeight: "bold",
        fontStyle: 'italic',
        textDecoration: 'underline',
        textAlign: 'center'
    },

})
export default function EtiquetaTesteDeEsteira({
    quantidade,
}: PreparoTesteDeEsteira) {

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
                                    height: 180,
                                    padding: 10,
                                    border: "2px solid #000",
                                }}
                                wrap={false}
                            >
                                <View style={styles.containerTitulo}>
                                    <Text style={styles.titulo}>
                                        PREPARO PARA O EXAME DA ESTEIRA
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
                                        DEPILAR OS PELOS DO TÓRAX E ABDOMEM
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
                                        PACIENTES <Text>USAR TENIS</Text>, CALÇA OU BERMUDA CONFORTÁVEL, PARA CAMINHAR NA ESTEIRA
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
                                        NÃO USAR CALÇAS JEANS, CALÇAS MUITO JUSTAS, BOTAS OU SANDÁLIAS
                                    </Text>
                                </View>
                                <Text style={styles.avisoFinal} hyphenationCallback={(word) => [word]}>
                                    SEM O PREPARO CORRETO, NÃO SERA REALIZADO O EXAME
                                </Text>
                            </View>
                        ))}
                    </View>
                </Page>
            ))}
        </Document>
    )
}