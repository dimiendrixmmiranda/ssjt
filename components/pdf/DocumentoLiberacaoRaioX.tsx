
import { usePrestadores } from "@/hooks/usePrestadores";
import {
    Document,
    Page,
    View,
    Text,
    Image,
    StyleSheet,
} from "@react-pdf/renderer";

interface DocumentoLiberacaoRaioXProps {
    nomePaciente: string;
    dataNascimento: Date | string;
    tipoRaioX: string;
    medicoSolicitante: string;
    nomeUsuario: string;
    dataHora: Date | string;
}

const styles = StyleSheet.create({
    pagina: {
        padding: 30,
        fontSize: 11,
        fontFamily: "Helvetica",
        color: "#000",
    },
    cabecalho: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderBottomWidth: 1,
        borderBottomColor: "#000",
        paddingBottom: 12,
        marginBottom: 20,
    },
    logo: {
        width: 55,
        height: 55,
        objectFit: "contain",
        marginRight: 12,
    },
    titulo: {
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
    subtitulo: {
        fontSize: 10,
        textAlign: "center",
        marginTop: 4,
    },
    tituloSecao: {
        fontSize: 12,
        fontWeight: "bold",
        marginBottom: 12,
    },
    secao: {
        borderWidth: 1,
        borderColor: "#000",
        padding: 12,
        marginBottom: 16,
    },
    linha: {
        flexDirection: "row",
        marginBottom: 10,
    },
    label: {
        fontWeight: "bold",
        marginRight: 4,
    },
    valor: {
        flex: 1,
    },
    assinatura: {
        marginTop: 'auto',
        alignItems: "center",
    },
    linhaAssinatura: {
        width: 250,
        borderTopWidth: 1,
        borderTopColor: "#000",
        marginBottom: 6,
    },
    textoAssinatura: {
        fontSize: 10,
        textAlign: "center",
    },
});

function formatarData(data: Date | string) {
    const valor = new Date(data);

    return valor.toLocaleDateString("pt-BR", {
        timeZone: "America/Sao_Paulo",
    });
}

function formatarDataHora(data: Date | string) {
    return new Date(data).toLocaleString("pt-BR", {
        timeZone: "America/Sao_Paulo",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).replace(",", " às");
}

export default function DocumentoLiberacaoRaioX({
    nomePaciente,
    dataNascimento,
    tipoRaioX,
    medicoSolicitante,
    nomeUsuario,
    dataHora,
}: DocumentoLiberacaoRaioXProps) {
    return (
        <Document>
            <Page size="A4" style={styles.pagina}>
                <View style={{ width: '105mm', height: '138mm', borderWidth: 1, borderColor: "#000", borderStyle: "solid", display: 'flex', flexDirection: 'column', padding: 8, paddingTop: 15, paddingBottom: 15 }}>
                    <View style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                        <Image
                            src="/logo/brasao-sistema-de-saude.png"
                            style={{
                                width: 40,
                                height: 40,
                                objectFit: "contain",
                                marginBottom: 5,
                                position: 'absolute',
                                top: 0,
                                left: 0
                            }}
                        />
                        <Text style={{ fontSize: 12, fontWeight: 'bold' }}>POSTO DE SAÚDE CENTRAL</Text>
                        <Text style={{ fontSize: 9, fontWeight: 'bold', marginTop: 5 }}>Rua Doutor Munhoz da Rocha, 629 - Centro</Text>
                        <Text style={{ fontSize: 9, fontWeight: 'bold', marginTop: 2 }}>CNES: 2779781</Text>
                        <Image
                            src="/logo-prefeitura.png"
                            style={{
                                width: 40,
                                height: 40,
                                objectFit: "contain",
                                marginBottom: 5,
                                position: 'absolute',
                                top: 0,
                                right: 0
                            }}
                        />
                    </View>
                    <View style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingHorizontal: 20, marginTop: 30 }}>
                        <View style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Dados do Paciente</Text>
                            <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Nome: {nomePaciente.toUpperCase()}</Text>
                            <Text style={{ fontSize: 10, fontWeight: "bold" }}>
                                Data de Nascimento: {new Date(dataNascimento).toLocaleDateString("pt-BR", {
                                    timeZone: "UTC",
                                })}
                            </Text>
                        </View>
                        <View style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Dados do Exame</Text>
                            <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Tipo de Raio-X: {tipoRaioX}</Text>
                            <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Médico Solicitante: {medicoSolicitante || "Não Informado"}</Text>
                            <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Data e Hora da Liberação: {formatarDataHora(dataHora)}</Text>
                        </View>
                        <View style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Local do Atendimento:</Text>
                            <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Hospital Comunitário Dr Lincoln Graça</Text>
                            <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Rua Tenente Ubirajara de Souza, 633 - Centro</Text>
                            <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Fone: (43) 3559-1344</Text>
                        </View>
                        <View style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Responsável pela Liberação</Text>
                            <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Funcionário: {nomeUsuario}</Text>
                        </View>
                    </View>
                    <View style={styles.assinatura}>
                        <View style={styles.linhaAssinatura} />

                        <Text style={styles.textoAssinatura}>
                            Assinatura do responsável
                        </Text>
                    </View>
                    <Text style={{ fontSize: 8, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', marginHorizontal: 'auto', marginTop: 5 }}>
                        Documento de registro de liberação de exame de raio-X.
                    </Text>
                </View>
            </Page>
        </Document>
    );
}
