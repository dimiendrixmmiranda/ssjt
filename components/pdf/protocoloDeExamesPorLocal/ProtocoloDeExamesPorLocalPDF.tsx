import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
} from "@react-pdf/renderer"
import TabelaProtocoloPorAgente from "./TabelaProtocolo"


interface PacienteDoProtocolo {
    id: number
    nomeDoPaciente: string
    dataDeNascimento: Date | string
    tiposDeExames: string[]
    agenteComunitarioId: number | null
    recebido: boolean
}

interface ProtocoloPorLocalPDFProps {
    protocolo: {
        dataDaRealizacaoDoExame: Date | string
        prestador: {
            nome: string
        }
        unidadeDeAtendimento: {
            nome: string
        }
        listaDePacientes: PacienteDoProtocolo[]
    }
    agente: {
        id: number
        nome: string
    }
}

const styles = StyleSheet.create({
    pagina: {
        padding: 25,
        fontFamily: "Helvetica",
        fontSize: 9,
    },

    cabecalho: {
        marginBottom: 15,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#333",
        flexDirection: 'column'
    },

    titulo: {
        fontSize: 15,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
    },

    informacao: {
        fontSize: 9,
        marginBottom: 4,
    },

    destaque: {
        fontWeight: "bold",
    },
})

function formatarData(data: Date | string) {
    return new Date(data).toLocaleDateString("pt-BR", {
        timeZone: "UTC",
    })
}

export default function ProtocoloDeExamesPorLocalPDF({
    protocolo,
    agente,
}: ProtocoloPorLocalPDFProps) {
    return (
        <Document>
            <Page size="A4" orientation="landscape" style={styles.pagina}>
                <View style={styles.cabecalho}>
                    <Text style={styles.titulo}>
                        PROTOCOLO DE EXAMES POR LOCAL DE ORIGEM
                    </Text>
                    <View style={{flexDirection: 'row', gap: 6}}>
                        <Text style={styles.informacao}>
                            <Text style={styles.destaque}>Local de origem: </Text>
                            {agente.nome}
                        </Text>

                        <Text style={styles.informacao}>
                            <Text style={styles.destaque}>Prestador: </Text>
                            {protocolo.prestador.nome}
                        </Text>

                        <Text style={styles.informacao}>
                            <Text style={styles.destaque}>Local de realização do exame: </Text>
                            {protocolo.unidadeDeAtendimento.nome}
                        </Text>

                        <Text style={styles.informacao}>
                            <Text style={styles.destaque}>Data da realização: </Text>
                            {formatarData(protocolo.dataDaRealizacaoDoExame)}
                        </Text>
                    </View>
                </View>

                <TabelaProtocoloPorAgente
                    pacientes={protocolo.listaDePacientes}
                />
            </Page>
        </Document>
    )
}