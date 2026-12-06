
import {
    Document,
    Page,
    View,
    Text,
    Image,
    StyleSheet,
} from "@react-pdf/renderer";

import { formatarDataHora } from "@/utils/formatarDataEHora";
import { Font } from "@react-pdf/renderer";

Font.registerHyphenationCallback((word) => [word]);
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
        padding: 24,
        fontSize: 10,
        fontFamily: "Helvetica",
        color: "#000",
    },

    documento: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#000",
        padding: 10,
        flexDirection: "column",
    },

    cabecalho: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "#000",
        paddingBottom: 10,
    },

    logo: {
        width: 40,
        height: 40,
        objectFit: "contain",
    },

    cabecalhoCentral: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },

    tituloInstituicao: {
        fontSize: 12,
        fontWeight: "bold",
        textAlign: "center",
    },

    enderecoInstituicao: {
        fontSize: 8,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 4,
    },

    cnes: {
        fontSize: 8,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 2,
    },

    conteudo: {
        width: "100%",
        flexDirection: "row",
        marginTop: 16,
        minHeight: 100,
    },

    container: {
        flex: 1,
        paddingHorizontal: 6,
        paddingVertical: 4,
        flexDirection: "column",
    },

    containerComBorda: {
        borderRightWidth: 1,
        borderRightColor: "#000",
    },

    tituloSecao: {
        fontSize: 9,
        fontWeight: "bold",
        marginBottom: 8,
    },

    texto: {
        fontSize: 8,
        fontWeight: "bold",
        marginBottom: 5,
        lineHeight: 1.3,
    },

    assinatura: {
        marginTop: 40,
        alignItems: "center",
    },

    linhaAssinatura: {
        width: 200,
        borderTopWidth: 1,
        borderTopColor: "#000",
        marginBottom: 5,
    },

    textoAssinatura: {
        fontSize: 9,
        textAlign: "center",
    },

    rodape: {
        fontSize: 8,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 10,
    },
});

function formatarData(data: Date | string) {
    return new Date(data).toLocaleDateString("pt-BR", {
        timeZone: "UTC",
    });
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
                <View style={styles.documento}>
                    {/* Cabeçalho */}
                    <View style={styles.cabecalho}>
                        <Image
                            src="/logo/brasao-sistema-de-saude.png"
                            style={styles.logo}
                        />

                        <View style={styles.cabecalhoCentral}>
                            <Text style={styles.tituloInstituicao}>
                                POSTO DE SAÚDE CENTRAL
                            </Text>

                            <Text style={styles.enderecoInstituicao}>
                                Rua Doutor Munhoz da Rocha, 629 - Centro
                            </Text>

                            <Text style={styles.cnes}>
                                CNES: 2779781
                            </Text>
                        </View>

                        <Image
                            src="/logo-prefeitura.png"
                            style={styles.logo}
                        />
                    </View>

                    {/* Quatro containers ocupando toda a largura */}
                    <View style={styles.conteudo}>
                        <View
                            style={[
                                styles.container,
                                styles.containerComBorda,
                            ]}
                        >
                            <Text style={styles.tituloSecao}>
                                Dados do Paciente
                            </Text>

                            <Text style={styles.texto}>
                                Nome: {nomePaciente.toUpperCase()}
                            </Text>

                            <Text style={styles.texto}>
                                Data de Nascimento: {formatarData(dataNascimento)}
                            </Text>
                        </View>
                        <View
                            style={[
                                styles.container,
                                styles.containerComBorda,
                            ]}
                        >
                            <Text style={styles.tituloSecao}>
                                Dados do Exame
                            </Text>

                            <Text style={styles.texto}>
                                Tipo de Raio-X: {tipoRaioX}
                            </Text>

                            <Text style={styles.texto}>
                                Médico Solicitante: {medicoSolicitante || "Não Informado"}
                            </Text>

                            <Text style={styles.texto}>
                                Liberação: {formatarDataHora(dataHora)}
                            </Text>
                        </View>
                        <View
                            style={[
                                styles.container,
                                styles.containerComBorda,
                            ]}
                        >
                            <Text style={styles.tituloSecao}>
                                Local do Atendimento
                            </Text>

                            <Text style={styles.texto}>
                                Hospital Comunitário Dr. Lincoln Graça
                            </Text>

                            <Text style={styles.texto}>
                                Rua Tenente Ubirajara de Souza, 633 - Centro
                            </Text>

                            <Text style={styles.texto}>
                                Fone: (43) 3559-1344
                            </Text>
                        </View>
                        <View style={styles.container}>
                            <Text style={styles.tituloSecao}>
                                Responsável pela Liberação
                            </Text>

                            <Text style={styles.texto}>
                                Funcionário: {nomeUsuario}
                            </Text>
                        </View>
                    </View>

                    {/* Assinatura */}
                    <View style={styles.assinatura}>
                        <View style={styles.linhaAssinatura} />

                        <Text style={styles.textoAssinatura}>
                            Assinatura do responsável
                        </Text>
                    </View>

                    {/* Rodapé */}
                    <Text style={styles.rodape}>
                        Documento de registro de liberação de exame de raio-X.
                    </Text>
                </View>
            </Page>
        </Document>
    );
}