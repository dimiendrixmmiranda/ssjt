
import {
    Document,
    Page,
    StyleSheet,
    Image,
    View,
    Text,
} from "@react-pdf/renderer"

interface PreparoEtiquetaRessonanciaSemPreparo {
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
export default function EtiquetaRessonanciaSemPreparo({
    quantidade,
}: PreparoEtiquetaRessonanciaSemPreparo) {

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
                                    maxHeight: 270,
                                    padding: 14,
                                    border: "2px solid #000",
                                }}
                                wrap={false}
                            >
                                <View style={styles.containerTitulo}>
                                    <Text style={styles.titulo}>
                                        SEGUE AS ORIENTAÇÕES PARA REALIZAÇÃO DA RESSONÂNCIA SEM CONTRASTE:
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
                                        NÃO É NECESSÁRIO JEJUM, POIS O EXAME SERÁ REALIZADO SEM CONTRASTE.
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
                                        PODE TOMAR AGUA E SE ALIMENTAR NORMALMENTE, SALVO ORIENTAÇÃO DIRETAMENTE DA EQUIPE.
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
                                        TOMAR SUAS MEDICAÇÕES DE USO CONTÍNUO NORMALMENTE, SALVO ORIENTAÇÃO DIFERENTE DA EQUIPE.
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
                                        USAR ROUPA CONFORTÁVEL E, SE POSSÍVEL, SEM METAIS NA REGIÃO A SER EXAMINADA.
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
                                        RETIRAR OBJETOS METÁLICOS ANTES DO EXAME, COMO BRINCOS, CORRENTES, PIERCINGS, RELÓGIO, CINTO, MOEDAS OU GRAMPOS DE CABELO, CONFORME A REGIÃO AVALIADA.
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
                                        TRAZER DOCUMENTO PESSOAL, PEDIDO MÉDICO.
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
                                        MULHERES DEVEM INFORMAR CASO EXISTA POSSIBILIDADE DE GRAVIDEZ.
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