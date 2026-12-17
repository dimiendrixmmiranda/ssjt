
import {
    View,
    Text,
    Image,
    StyleSheet,
} from "@react-pdf/renderer"

interface CabecalhoProtocoloProps {
    prestador: string
    unidadeDeAtendimento: string
    dataDaRealizacaoDoExame: Date | string
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 18,
    },

    cabecalhoInstitucional: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderBottomWidth: 1,
        borderBottomColor: "#222",
        paddingBottom: 10,
        marginBottom: 12,
    },

    brasao: {
        width: 65,
        height: 65,
        objectFit: "contain",
        marginRight: 15,
        marginLeft: 15,
    },

    identificacao: {
        alignItems: "center",
        justifyContent: "center",
    },

    prefeitura: {
        fontSize: 13,
        fontWeight: "bold",
        textTransform: "uppercase",
        marginBottom: 3,
    },

    secretaria: {
        fontSize: 11,
        fontWeight: "bold",
        marginBottom: 3,
    },

    municipio: {
        fontSize: 9,
    },

    titulo: {
        fontSize: 15,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 12,
    },

    dadosProtocolo: {
        borderWidth: 1,
        borderColor: "#333",
        padding: 9,
        gap: 6,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },

    linhaDados: {
        flexDirection: "row",
        alignItems: "center",
    },

    rotulo: {
        fontSize: 10,
        fontWeight: "bold",
    },

    valor: {
        fontSize: 10,
    },
})

function formatarData(data: Date | string) {
    return new Date(data).toLocaleDateString("pt-BR", {
        timeZone: "UTC",
    })
}

export default function CabecalhoProtocolo({
    prestador,
    unidadeDeAtendimento,
    dataDaRealizacaoDoExame,
}: CabecalhoProtocoloProps) {
    return (
        <View style={styles.container}>

            {/* Identificação institucional */}
            <View style={styles.cabecalhoInstitucional}>
                <Image
                    src="/logo/brasao-sistema-de-saude.png"
                    style={styles.brasao}
                />

                <View style={styles.identificacao}>
                    <Text style={styles.prefeitura}>
                        Prefeitura Municipal de Joaquim Távora
                    </Text>

                    <Text style={styles.secretaria}>
                        Secretaria Municipal de Saúde
                    </Text>

                    <Text style={styles.municipio}>
                        Joaquim Távora - Paraná
                    </Text>
                </View>

                <Image
                    src="/logo-prefeitura.png"
                    style={styles.brasao}
                />
            </View>

            {/* Título */}
            <Text style={styles.titulo}>
                PROTOCOLO DE EXAMES
            </Text>

            {/* Informações do protocolo */}
            <View style={styles.dadosProtocolo}>

                <View style={styles.linhaDados}>
                    <Text style={styles.rotulo}>Prestador: </Text>
                    <Text style={styles.valor}>{prestador}</Text>
                </View>

                <View style={styles.linhaDados}>
                    <Text style={styles.rotulo}>Unidade de atendimento: </Text>
                    <Text style={styles.valor}>
                        {unidadeDeAtendimento}
                    </Text>
                </View>

                <View style={styles.linhaDados}>
                    <Text style={styles.rotulo}>
                        Data da realização dos exames:
                    </Text>
                    <Text style={styles.valor}>
                        {formatarData(dataDaRealizacaoDoExame)}
                    </Text>
                </View>

            </View>
        </View>
    )
}
