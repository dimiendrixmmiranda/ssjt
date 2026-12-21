
import {
    StyleSheet,
    Text,
    View
} from "@react-pdf/renderer"

const styles = StyleSheet.create({
    container: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#000000",
        borderStyle: "solid",
        padding: 8,
        marginTop: 10
    },
    titulo: {
        fontSize: 11,
        fontWeight: "bold",
        marginBottom: 6,
        textAlign: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },
    linha: {
        borderBottomWidth: 1,
        borderBottomColor: "#000",
        marginBottom: 8,
    },
    linhaInformacoes: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 4,
        display: "flex",
        alignItems: "center"
    },
    campo: {
        flexDirection: "row",
        alignItems: "flex-end",
    },
    label: {
        fontSize: 9,
        fontWeight: "bold",
    },
    valor: {
        textTransform: "capitalize",
        fontSize: 9,
        marginLeft: 4,
    },
})

interface InformacoesDoSolicitanteProps {
    encaminhamento: any
}

export default function InformacoesDoSolicitante({
    encaminhamento
}: InformacoesDoSolicitanteProps) {

    const unidade = encaminhamento?.unidadeDeOrigem
    const medico = encaminhamento?.medicoSolicitante
    const especialidade = encaminhamento?.especialidadeDoPrestador

    const endereco = unidade
        ? [
            unidade.rua,
            unidade.numero ? `Nº ${unidade.numero}` : null,
            unidade.bairro,
            unidade.complemento ? `(${unidade.complemento})` : null
        ].filter(Boolean).join(", ")
        : ""

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>
                Informações do Solicitante
            </Text>

            <View style={styles.linha} />

            {/* Primeira linha de informações */}
            <View style={styles.linhaInformacoes}>
                <View style={styles.campo}>
                    <Text style={styles.label}>Médico Solicitante:</Text>
                    <Text style={styles.valor}>
                        {medico?.nome || ""}
                    </Text>
                </View>

                <View style={styles.campo}>
                    <Text style={styles.label}>Especialidade:</Text>
                    <Text style={styles.valor}>
                        {especialidade?.nome || ""}
                    </Text>
                </View>

                <View style={styles.campo}>
                    <Text style={styles.label}>CNS:</Text>
                    <Text style={styles.valor}>
                        {"1234567"}
                    </Text>
                </View>

                <View style={styles.campo}>
                    <Text style={styles.label}>Telefone:</Text>
                    <Text style={styles.valor}>
                        {unidade?.telefone1 || ""}
                    </Text>
                </View>
            </View>

            {/* Segunda linha de informações */}
            <View style={styles.linhaInformacoes}>
                <View style={styles.campo}>
                    <Text style={styles.label}>Nome da Unidade:</Text>
                    <Text style={styles.valor}>
                        {unidade?.nome || ""}
                    </Text>
                </View>

                <View style={styles.campo}>
                    <Text style={styles.label}>Endereço:</Text>
                    <Text style={styles.valor}>
                        {endereco}
                    </Text>
                </View>
            </View>
        </View>
    )
}
