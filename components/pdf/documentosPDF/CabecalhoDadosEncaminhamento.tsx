
import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
    Image,
} from "@react-pdf/renderer"

interface CabecalhoDadosEncaminhamentoProps {
    quantidade: number
}

const ETIQUETAS_POR_FOLHA = 3
const COLUNAS = 1
const LINHAS = 3

const styles = StyleSheet.create({
    page: {
        paddingTop: 4,
        paddingBottom: 4,
        paddingHorizontal: 0,
        backgroundColor: "#fff",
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
        height: 200,
        paddingTop: 14,
        paddingLeft: 8,
        paddingRight: 8,
        paddingBottom: 8,
        position: "relative",
        marginTop: 0,
    },

    etiquetaVazia: {
        width: "80%",
        height: 190,
    },

    titulo: {
        fontSize: 12,
        marginBottom: 11,
        fontWeight: "bold",
    },

    local: {
        fontSize: 12,
        fontWeight: "bold",
        marginBottom: 10,
        maxWidth: "82%",
        marginLeft: 40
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

    container: {
        display: "flex",
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
    },
    containerDados: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        width: '100%',
        marginTop: 20
    },
    containerPostos: {
        display: "flex",
        flexDirection: 'column',
        gap: 10,
        marginBottom: 10
    },
    containerTitulo: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    campo: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        width: 'auto',
        marginTop: 2,
        marginBottom: 2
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
        marginTop: 15
    },
    dataEHora: {
        fontSize: 12,
        marginBottom: 11,
        fontWeight: "bold",
        marginTop: 15,
        marginLeft: 40
    },
    containerLevarExames: {
        display: "flex",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        marginTop: 10
    },
    rotulo: {
        fontSize: 16,
        fontWeight: "bold",
    },

    valor: {
        fontSize: 16,
        flex: 1,
        textTransform: 'capitalize',
    },
})

function Campo({
    nome,
    widthCampoInteiro,
    width,
}: {
    nome: string,
    widthCampoInteiro: string
    width: string,
}) {
    return (
        <View style={{
            display: "flex",
            flexDirection: 'row',
            alignItems: 'center',
            gap: 2,
            width: `${widthCampoInteiro}`,
            marginTop: 2,
            marginBottom: 2
        }}>
            <Text style={styles.rotulo}>{nome}:</Text>
            <Text style={{ position: 'absolute', bottom: 1, right: 0, width: `${width}`, height: 2, backgroundColor: 'black' }} />
        </View>
    )
}

function Etiqueta() {
    return (
        <>
            <View style={styles.etiqueta} wrap={false}>
                <View style={styles.containerPostos}>
                    <View style={styles.containerTitulo}>
                        <View style={styles.campo}>
                            <Text>( ) Posto Central</Text>
                        </View>
                        <View style={styles.campo}>
                            <Text>( ) Clinica da Mulher</Text>
                        </View>
                        <View style={styles.campo}>
                            <Text>( ) Asa Branca</Text>
                        </View>
                    </View>
                    <View style={styles.containerTitulo}>
                        <View style={styles.campo}>
                            <Text>( ) São Roque</Text>
                        </View>
                        <View style={styles.campo}>
                            <Text>( ) Cruzeiro</Text>
                        </View>
                        <View style={styles.campo}>
                            <Text>( ) Joá</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.container}>
                    <View style={styles.containerDados}>
                        <Campo
                            nome="Nome"
                            widthCampoInteiro="450px"
                            width="400px"
                        />
                        <Campo
                            nome="DN"
                            widthCampoInteiro="120px"
                            width="90px"
                        />
                    </View>
                    <View style={styles.containerDados}>
                        <Campo
                            nome="CPF (OBRIGATÓRIO)"
                            widthCampoInteiro="400px"
                            width="185px"
                        />
                        <Campo
                            nome="SUS"
                            widthCampoInteiro="250px"
                            width="180"
                        />
                    </View>
                    <View style={styles.containerDados}>
                        <Campo
                            nome="Telefone"
                            widthCampoInteiro="230px"
                            width="155px"
                        />
                        <View style={styles.containerTitulo}>
                            <View style={styles.campo}>
                                <Text>( ) 1º Consulta</Text>
                            </View>
                            <View style={styles.campo}>
                                <Text>( ) Retorno</Text>
                            </View>
                            <View style={styles.campo}>
                                <Text>( ) Procedimento</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.containerDados}>
                        <Campo
                            nome="Nome da Mãe"
                            widthCampoInteiro="100%"
                            width="81%"
                        />
                    </View>
                    <View style={styles.containerDados}>
                        <Campo
                            nome="Endereço"
                            widthCampoInteiro="400px"
                            width="285px"
                        />
                        <Campo
                            nome="Bairro"
                            widthCampoInteiro="230px"
                            width="155px"
                        />
                    </View>

                </View>
            </View>
        </>
    )
}

export default function CabecalhoDadosEncaminhamento({
    quantidade,
}: CabecalhoDadosEncaminhamentoProps) {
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
