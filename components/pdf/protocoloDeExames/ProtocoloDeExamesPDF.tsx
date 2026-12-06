
import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
} from "@react-pdf/renderer"

import CabecalhoProtocolo from "./CabecalhoProtocolo"
import TabelaProtocolo from "./TabelaProtocolo"
import { formatarDataHora } from "@/utils/formatarDataEHora"

interface PacienteDoProtocolo {
    id: number
    nomeDoPaciente: string
    dataDeNascimento: Date | string
    tiposDeExames: string[]
    agenteComunitarioId: number | null
}

interface ProtocoloDeExamesPDFProps {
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
    agentes: {
        id: number
        nome: string
    }[]
}

const styles = StyleSheet.create({
    page: {
        paddingTop: 25,
        paddingBottom: 35,
        paddingHorizontal: 30,
        fontFamily: "Helvetica",
        fontSize: 10,
    },

    conteudo: {
        flexGrow: 1,
    },

    rodape: {
        position: "absolute",
        bottom: 15,
        left: 30,
        right: 30,
        textAlign: "center",
        fontSize: 8,
        color: "#555",
    },
})

export default function ProtocoloDeExamesPDF({
    protocolo,
    agentes,
}: ProtocoloDeExamesPDFProps) {
    const paginasDaVia = [1]
    return (
        <Document>
            {paginasDaVia.map((pagina) => (
                <Page
                    key={`via-1-${pagina}`}
                    size="A4"
                    orientation="landscape"
                    style={styles.page}
                >
                    <View style={styles.conteudo}>
                        <CabecalhoProtocolo
                            prestador={protocolo.prestador.nome}
                            unidadeDeAtendimento={protocolo.unidadeDeAtendimento.nome}
                            dataDaRealizacaoDoExame={protocolo.dataDaRealizacaoDoExame}
                        />
                        <TabelaProtocolo
                            pacientes={protocolo.listaDePacientes}
                            prestador={protocolo.prestador.nome}
                            agentes={agentes}
                        />
                        <View style={{ marginTop: 'auto', marginBottom: 20, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
                            <View>
                                <Text>
                                    Assinatura do Responsável: ____________________________________
                                </Text>
                            </View>
                            <View>
                                <Text>
                                    {formatarDataHora(new Date())}
                                </Text>
                            </View>
                        </View>
                    </View>
                    <Text
                        style={styles.rodape}
                        render={({ pageNumber, totalPages }) =>
                            `Protocolo de exames - Página ${pageNumber} de ${totalPages}`
                        }
                        fixed
                    />
                </Page>
            ))}
        </Document>
    )
}
