import { useAgentesComunitarios } from "@/hooks/useAgentesComunitarios"
import {
    View,
    Text,
    StyleSheet,
} from "@react-pdf/renderer"

interface PacienteDoProtocolo {
    id: number
    nomeDoPaciente: string
    dataDeNascimento: Date | string
    tiposDeExames: string[]
    agenteComunitarioId: number | null
    recebido: boolean
}

interface TabelaProtocoloPorAgenteProps {
    pacientes: PacienteDoProtocolo[]
}

const styles = StyleSheet.create({
    tabela: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#333",
    },

    linha: {
        flexDirection: "row",
        borderBottomWidth: 0.5,
        borderBottomColor: "#999",
        alignItems: "center",
    },

    cabecalho: {
        backgroundColor: "#e8e8e8",
        borderBottomWidth: 1,
        borderBottomColor: "#333",
    },

    celula: {
        padding: 6,
        justifyContent: "center",
        fontSize: 8,
        borderRightWidth: 0.5,
        borderRightColor: "#999",
    },

    textoCabecalho: {
        fontSize: 8,
        fontWeight: "bold",
    },

    nome: {
        width: "25%",
    },

    nascimento: {
        width: "10%",
        textAlign: "center",
    },

    exames: {
        width: "20%",
    },

    agente: {
        width: "20%",
    },

    recebido: {
        width: "25%",
        borderRightWidth: 0,
        textAlign: "center",
    },

    texto: {
        fontSize: 8,
        lineHeight: 1.3,
        textTransform: "capitalize",
    },

    semPacientes: {
        padding: 12,
        textAlign: "center",
        fontSize: 9,
    },
})

function formatarData(data: Date | string) {
    return new Date(data).toLocaleDateString("pt-BR", {
        timeZone: "UTC",
    })
}

export default function TabelaProtocoloPorAgente({
    pacientes,
}: TabelaProtocoloPorAgenteProps) {
    const { agentes } = useAgentesComunitarios()
    return (
        <View style={styles.tabela}>
            <View style={[styles.linha, styles.cabecalho]} wrap={false}>
                <View style={[styles.celula, styles.nome]}>
                    <Text style={styles.textoCabecalho}>Nome do paciente</Text>
                </View>

                <View style={[styles.celula, styles.nascimento]}>
                    <Text style={styles.textoCabecalho}>DN</Text>
                </View>

                <View style={[styles.celula, styles.exames]}>
                    <Text style={styles.textoCabecalho}>Tipos de exames</Text>
                </View>

                <View style={[styles.celula, styles.agente]}>
                    <Text style={styles.textoCabecalho}>Agente</Text>
                </View>

                <View style={[styles.celula, styles.recebido]}>
                    <Text style={styles.textoCabecalho}>Assinatura</Text>
                </View>
            </View>

            {pacientes.length > 0 ? (
                pacientes.map((paciente) => {
                    const agente = agentes.find(agente => agente.id == paciente.agenteComunitarioId)
                    return (
                        <View
                            key={paciente.id}
                            style={styles.linha}
                            wrap={false}
                        >
                            <View style={[styles.celula, styles.nome]}>
                                <Text style={styles.texto}>
                                    {paciente.nomeDoPaciente}
                                </Text>
                            </View>

                            <View style={[styles.celula, styles.nascimento]}>
                                <Text style={styles.texto}>
                                    {formatarData(paciente.dataDeNascimento)}
                                </Text>
                            </View>

                            <View style={[styles.celula, styles.exames]}>
                                <Text style={styles.texto}>
                                    {paciente.tiposDeExames.join(", ")}
                                </Text>
                            </View>
                            <View style={[styles.celula, styles.agente]}>
                                <Text style={styles.texto}>
                                    {agente?.nome}
                                </Text>
                            </View>

                            <View style={[styles.celula, styles.recebido]}>
                                <Text style={styles.texto} />
                            </View>
                        </View>
                    )
                })
            ) : (
                <Text style={styles.semPacientes}>
                    Nenhum paciente encontrado para este agente.
                </Text>
            )}
        </View>
    )
}