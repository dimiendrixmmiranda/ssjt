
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
    endereco?: string
}

interface TabelaProtocoloProps {
    pacientes: PacienteDoProtocolo[]
    prestador: string
    agentes: {
        id: number
        nome: string
    }[]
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
        alignItems: "stretch",
    },

    cabecalho: {
        backgroundColor: "#e8e8e8",
        borderBottomWidth: 1,
        borderBottomColor: "#333",
    },

    celula: {
        padding: 6,
        justifyContent: "center",
        fontSize: 9,
        borderRightWidth: 0.5,
        borderRightColor: "#999",
    },

    textoCabecalho: {
        fontSize: 9,
        fontWeight: "bold",
    },

    nome: {
        width: "20%",
    },

    nascimento: {
        width: "10%",
        textAlign: "center",
    },

    prestador: {
        width: "15%",
    },

    exames: {
        width: "25%",
    },

    endereco: {
        width: "20%",
    },

    agente: {
        width: "10%",
        borderRightWidth: 0,
    },

    texto: {
        fontSize: 9,
        lineHeight: 1.4,
        textTransform: 'capitalize'
    },

    exame: {
        marginBottom: 2,
    },

    semPacientes: {
        padding: 12,
        textAlign: "center",
        fontSize: 10,
    },
})

function formatarData(data: Date | string) {
    return new Date(data).toLocaleDateString("pt-BR", {
        timeZone: "UTC",
    })
}

export default function TabelaProtocolo({
    pacientes,
    prestador,
    agentes,
}: TabelaProtocoloProps) {
    return (
        <View style={styles.tabela}>

            {/* Cabeçalho da tabela */}
            <View style={[styles.linha, styles.cabecalho]} wrap={false}>
                <View style={[styles.celula, styles.nome]}>
                    <Text style={styles.textoCabecalho}>Nome</Text>
                </View>

                <View style={[styles.celula, styles.nascimento]}>
                    <Text style={styles.textoCabecalho}>DN</Text>
                </View>

                <View style={[styles.celula, styles.prestador]}>
                    <Text style={styles.textoCabecalho}>Prestador</Text>
                </View>

                <View style={[styles.celula, styles.exames]}>
                    <Text style={styles.textoCabecalho}>Tipo do Exame</Text>
                </View>

                <View style={[styles.celula, styles.endereco]}>
                    <Text style={styles.textoCabecalho}>Endereço</Text>
                </View>

                <View style={[styles.celula, styles.agente]}>
                    <Text style={styles.textoCabecalho}>Agente</Text>
                </View>
            </View>

            {/* Pacientes */}
            {pacientes.length > 0 ? (
                pacientes.map((paciente) => {
                    const agente = agentes.find(
                        item => item.id === paciente.agenteComunitarioId
                    )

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
                            <View style={[styles.celula, styles.prestador]}>
                                <Text style={styles.texto}>
                                    {prestador}
                                </Text>
                            </View>
                            <View style={[styles.celula, styles.exames]}>
                                {paciente.tiposDeExames.map((tipo, index) => (
                                    <Text
                                        key={index}
                                        style={[styles.texto, styles.exame]}
                                    >
                                        {tipo}
                                    </Text>
                                ))}
                            </View>
                            <View style={[styles.celula, styles.endereco]}>
                                <Text style={[styles.texto, styles.exame]}>
                                    {
                                        paciente.endereco ? paciente.endereco : 'Não informado'
                                    }
                                </Text>
                            </View>
                            <View style={[styles.celula, styles.agente]}>
                                <Text style={styles.texto}>
                                    {agente?.nome.split(" ")[0] ?? "Não informado"}
                                </Text>
                            </View>
                        </View>
                    )
                })
            ) : (
                <Text style={styles.semPacientes}>
                    Nenhum paciente adicionado ao protocolo.
                </Text>
            )}

        </View>
    )
}
