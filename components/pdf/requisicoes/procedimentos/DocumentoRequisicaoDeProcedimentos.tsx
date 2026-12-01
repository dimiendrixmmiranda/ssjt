
import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
    Image,
} from "@react-pdf/renderer"

import CabecalhoInstitucional from "../compartilhados/CabecalhoInstitucional"
import InformacoesPaciente from "../compartilhados/InformacoesDoPaciente"
import InformacoesDoSolicitante from "../compartilhados/InformacoesDoSolicitante"
import DadosClinicos from "../compartilhados/DadosClinicos"
import { codigoDaCintilografia } from "@/constants/dados"

interface DocumentoRequisicaoProcedimentosProps {
    encaminhamento: any
    codigoDeBarras: string
}

const styles = StyleSheet.create({
    pagina: {
        padding: 25,
        fontFamily: "Helvetica",
        backgroundColor: "#FFFFFF",
    },

    titulo: {
        fontSize: 12,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 12,
    },

    conteudo: {
        marginTop: 15,
        padding: 8,
        borderWidth: 1,
        borderColor: "#000",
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
    },

    campo: {
        flexDirection: "column",
        alignItems: "flex-start",
    },

    exame: {
        width: "45%",
    },

    label: {
        fontSize: 9,
        fontWeight: "bold",
    },

    valor: {
        fontSize: 9,
        textTransform: "capitalize",
        marginTop: 4,
        textAlign: "center",
    },

    codigo: {
        width: "20%",
        alignItems: "center",
        justifyContent: "center",
    },

    assinatura: {
        flex: 1,
        alignItems: "center",
        justifyContent: "flex-start",
    },

    avisoDocumentos: {
        marginTop: "auto",
        padding: 10,
        borderWidth: 1,
        borderColor: "#D6A400",
        borderRadius: 4,
        backgroundColor: "#FFF9E6",
    },

    tituloAviso: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#8A5700",
        textAlign: "center",
        paddingBottom: 4,
    },

    documentosLinha: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 20,
        marginTop: 6,
    },

    secaoDocumentos: {
        flex: 1,
    },

    subtituloAviso: {
        fontSize: 9,
        fontWeight: "bold",
        marginBottom: 4,
        marginTop: 6,
    },

    listaDocumentos: {
        fontSize: 9,
        marginBottom: 2,
    },

    // FORMULÁRIOS

    cabecalhoFormulario: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15,
    },

    logoTexto: {
        fontSize: 17,
        fontWeight: "bold",
        textAlign: "right",
    },

    textoPequeno: {
        fontSize: 8,
        marginBottom: 5,
        marginTop: 5
    },

    textoNormal: {
        fontSize: 9,
    },

    secao: {
        marginTop: 10,
    },

    tituloSecao: {
        fontSize: 10,
        fontWeight: "bold",
        marginBottom: 8,
    },

    campoLinha: {
        flexDirection: "row",
        alignItems: "flex-start",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "#000",
        height: 31,
        paddingLeft: 5
    },

    campoLabel: {
        fontSize: 8,
        textTransform: 'uppercase'
    },

    linhaPreenchimento: {
        borderBottomWidth: 0.8,
        borderBottomColor: "#000",
        height: 14,
        flex: 1,
        marginLeft: 4,
    },

    linhaLonga: {
        borderBottomWidth: 0.8,
        borderBottomColor: "#000",
        height: 22,
        marginBottom: 5,
    },

    caixa: {
        borderWidth: 0.8,
        borderColor: "#000",
        width: 11,
        height: 11,
        marginRight: 5,
    },

    opcao: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 12,
    },

    linhaOpcoes: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
        gap: 8
    },

    bordaSecao: {
        borderWidth: 0.8,
        borderColor: "#777",
        padding: 10,
        marginBottom: 8,
    },

    pergunta: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 7,
        width: "100%",
    },

    numeroPergunta: {
        width: 23,
        fontSize: 8,
    },

    textoPergunta: {
        fontSize: 8.5,
        flexShrink: 0,
    },
    resposta: {
        width: 32,
        fontSize: 8,
        textAlign: "center",
    },

    linhaResposta: {
        borderBottomWidth: 0.6,
        borderBottomColor: "#555",
        flex: 1,
        height: 12,
        marginLeft: 4,
    },

    rodapeFormulario: {
        position: "absolute",
        bottom: 20,
        left: 25,
        right: 25,
        borderTopWidth: 0.8,
        borderTopColor: "#000",
        paddingTop: 7,
        alignItems: "center",
    },
    linhaHorizontal: {
        flex: 1,
        borderBottomWidth: 0.6,
        borderBottomColor: "#000",
        marginHorizontal: 8,
        height: 10,
    },
})

// Campo com linha para preenchimento
function Campo({ label, width }: { label: string; width?: string }) {
    return (
        <View style={[styles.campoLinha, width ? { width } : { flex: 1 }]}>
            <Text style={styles.campoLabel}>{label}</Text>
        </View>
    )
}

// Checkbox
function Opcao({ texto }: { texto: string }) {
    return (
        <View style={styles.opcao}>
            <View style={styles.caixa} />
            <Text style={styles.textoNormal}>{texto}</Text>
        </View>
    )
}

// Pergunta com SIM e NÃO
function Pergunta({
    numero,
    texto,
    campo = false,
}: {
    numero: string
    texto: string
    campo?: boolean
}) {
    return (
        <View style={styles.pergunta}>
            <Text style={styles.numeroPergunta}>{numero}</Text>
            <Text style={styles.textoPergunta}>{texto}</Text>

            {campo ? (
                <View style={styles.linhaResposta} />
            ) : (
                <>
                    <View style={styles.linhaHorizontal} />
                    <Text style={styles.resposta}>Sim ( )</Text>
                    <Text style={styles.resposta}>Não ( )</Text>
                </>
            )}
        </View>
    )
}

export default function DocumentoRequisicaoProcedimentos({
    encaminhamento,
    codigoDeBarras,
}: DocumentoRequisicaoProcedimentosProps) {

    const ehRessonancia =
        encaminhamento?.procedimento?.codigo === "228"
    const ehCintilografia =
        encaminhamento?.procedimento?.codigo === "825" ||
        encaminhamento?.procedimento?.codigo === "032"

    console.log(encaminhamento.procedimento.codigo)

    const procedimentoCintilografia = codigoDaCintilografia.find((item) =>
        item.codigoDoSus === encaminhamento?.procedimento?.codigo ||
        item.nome === encaminhamento?.procedimento?.nome ||
        (item.codigo !== "000" && item.codigo === encaminhamento?.procedimento?.codigo)
    );

    return (
        <Document>
            {/* PÁGINA 1 - REQUISIÇÃO ORIGINAL */}
            <Page size="A4" orientation="portrait" style={styles.pagina}>

                <CabecalhoInstitucional
                    titulo="Requisição de Exames/Procedimentos - Municipais"
                />

                <View>
                    <InformacoesPaciente encaminhamento={encaminhamento} />
                    <InformacoesDoSolicitante encaminhamento={encaminhamento} />
                    <DadosClinicos encaminhamento={encaminhamento} />
                </View>

                <View style={styles.conteudo}>
                    <Text style={styles.titulo}>
                        Exames/Procedimentos Solicitados
                    </Text>

                    <View style={styles.linha} />

                    <View style={styles.linhaInformacoes}>
                        <View style={[styles.campo, styles.exame]}>
                            <Text style={styles.label}>
                                Exame/Procedimento:
                            </Text>
                            <Text style={styles.valor}>
                                {encaminhamento.procedimento.nome}
                            </Text>
                        </View>

                        <View style={styles.campo}>
                            <Text style={styles.label}>Membro:</Text>
                            <Text style={styles.valor}>
                                {encaminhamento.membroProcedimento?.nome || "Não Informado"}
                            </Text>
                        </View>

                        <View style={styles.campo}>
                            <Text style={styles.label}>Lateralidade:</Text>
                            <Text style={styles.valor}>
                                {encaminhamento.lado?.toLowerCase() || "Não Informado"}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={{ marginTop: 25 }}>
                    <View style={styles.linhaInformacoes}>
                        <View style={styles.codigo}>
                            <Image
                                src={codigoDeBarras}
                                style={{ width: 80, height: 30 }}
                            />
                            <Text style={styles.valor}>
                                {encaminhamento.id}
                            </Text>
                        </View>

                        <View style={styles.assinatura}>
                            <View style={{
                                width: "80%",
                                borderBottomWidth: 1,
                                marginTop: 55,
                            }} />
                            <Text style={styles.valor}>
                                Assinatura do Cliente
                            </Text>
                        </View>

                        <View style={styles.assinatura}>
                            <View style={{
                                width: "80%",
                                borderBottomWidth: 1,
                                marginTop: 55,
                            }} />
                            <Text style={styles.valor}>
                                Solicitante: {encaminhamento?.medicoSolicitante?.nome}
                            </Text>
                            <Text style={styles.valor}>
                                CRM/PR 2525654
                            </Text>
                        </View>
                    </View>
                </View>

                {(encaminhamento?.procedimento?.codigo === "483" ||
                    ehRessonancia) && (
                        <View style={styles.avisoDocumentos}>
                            <Text style={styles.tituloAviso}>
                                ATENÇÃO — DOCUMENTOS NECESSÁRIOS PARA ANEXAR AO PEDIDO
                            </Text>

                            <View style={styles.documentosLinha}>
                                <View style={styles.secaoDocumentos}>
                                    <Text style={styles.subtituloAviso}>
                                        Documentos do paciente
                                    </Text>
                                    <Text style={styles.listaDocumentos}>• RG</Text>
                                    <Text style={styles.listaDocumentos}>• CPF</Text>
                                    <Text style={styles.listaDocumentos}>• Cartão do SUS</Text>
                                    <Text style={styles.listaDocumentos}>
                                        • Comprovante de residência, quando solicitado
                                    </Text>
                                </View>

                                <View style={styles.secaoDocumentos}>
                                    <Text style={styles.subtituloAviso}>
                                        Paciente menor de idade
                                    </Text>
                                    <Text style={styles.listaDocumentos}>• RG do responsável</Text>
                                    <Text style={styles.listaDocumentos}>• CPF do responsável</Text>
                                </View>
                            </View>
                        </View>
                    )}

            </Page>

            {/* LAUDO MÉDICO PARA PROCEDIMENTOS DE ALTA COMPLEXIDADE - APAC */}
            {ehCintilografia && (
                <Page size="A4" orientation="portrait" style={styles.pagina}>

                    {/* CABEÇALHO */}
                    <View style={{
                        flexDirection: "row",
                        borderWidth: 1,
                        borderColor: "#000",
                        minHeight: 65,
                        alignItems: "center",
                        padding: 8,
                    }}>
                        <View style={{
                            width: 55,
                            height: 45,
                            borderWidth: 1,
                            borderColor: "#000",
                            alignItems: "center",
                            justifyContent: "center",
                        }}>
                            <Text style={{ fontSize: 9, fontWeight: "bold" }}>SUS</Text>
                            <Text style={{ fontSize: 7, fontWeight: "bold", textAlign: 'center', marginTop: 5 }}>Estado do Paraná</Text>
                        </View>
                        <View style={{
                            width: 55,
                            height: 45,
                            borderWidth: 1,
                            borderColor: "#000",
                            alignItems: "center",
                            justifyContent: "center",
                        }}>
                            <Text style={{ fontSize: 9, fontWeight: "bold", textAlign: 'center' }}>Ministério da Saúde</Text>
                        </View>

                        <View style={{
                            flex: 1,
                            alignItems: "center",
                            justifyContent: "center",
                        }}>
                            <Text style={{
                                fontSize: 12,
                                fontWeight: "bold",
                                textAlign: "center",
                                borderWidth: 1,
                                borderColor: "#000",
                                padding: 10,
                                paddingLeft: 40,
                                paddingRight: 40,
                            }}>
                                LAUDO MÉDICO PARA PROCEDIMENTOS DE ALTA COMPLEXIDADE APAC
                            </Text>
                        </View>
                    </View>

                    {/* IDENTIFICAÇÃO DO ESTABELECIMENTO SOLICITANTE */}
                    <View style={{ borderWidth: 1, borderTopWidth: 0, borderColor: "#000" }}>
                        <View style={{ backgroundColor: "#222", padding: 2 }}>
                            <Text style={{ color: "#FFF", fontSize: 9, fontWeight: "bold", textAlign: 'center' }}>
                                IDENTIFICAÇÃO DO ESTABELECIMENTO DE SAÚDE (SOLICITANTE)
                            </Text>
                        </View>
                        <View style={{ flexDirection: "row" }}>
                            <Campo label="1 - NOME DO ESTABELECIMENTO DE SAÚDE SOLICITANTE:" width="50%" />
                            <Campo label="2 - CNES:" width="50%" />
                        </View>
                    </View>

                    {/* IDENTIFICAÇÃO DO PACIENTE */}
                    <View style={{ borderWidth: 1, borderTopWidth: 0, borderColor: "#000" }}>
                        <View style={{ backgroundColor: "#222", padding: 2 }}>
                            <Text style={{ color: "#FFF", fontSize: 9, fontWeight: "bold", textAlign: 'center' }}>
                                IDENTIFICAÇÃO DO PACIENTE
                            </Text>
                        </View>
                        <View style={{ flexDirection: 'column', gap: 0 }}>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Nome completo do paciente:" width="50%" />
                                <Campo label="Nº do prontuário:" width="50%" />
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Cartão Nacional de Saúde (CNS):" width="40%" />
                                <Campo label="Data de nascimento:" width="30%" />
                                <Campo label="Sexo:" width="15%" />
                                <Campo label="Raça/Cor:" width="15%" />
                            </View>

                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Nome da mãe:" width="50%" />
                                <Campo label="Nome da pai:" width="50%" />
                            </View>

                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Nome do responsável:" width="50%" />
                                <Campo label="Telefone de contato:" width="50%" />
                            </View>

                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Endereço:" width="50%" />
                                <Campo label="" />
                            </View>

                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Município de residência:" width="40%" />
                                <Campo label="COD. IBGE MUNICIPIO" width="25%" />
                                <Campo label="UF:" width="10%" />
                                <Campo label="CEP:" width="25%" />
                            </View>
                        </View>
                    </View>

                    {/* PROCEDIMENTO SOLICITADO */}
                    <View style={{ borderWidth: 1, borderTopWidth: 0, borderColor: "#000" }}>
                        <View style={{ backgroundColor: "#222", padding: 2 }}>
                            <Text style={{ color: "#FFF", fontSize: 9, fontWeight: "bold", textAlign: 'center' }}>
                                PROCEDIMENTO SOLICITADO
                            </Text>
                        </View>
                        <View>
                            <View style={{ flexDirection: "row", position: 'relative' }}>
                                <Campo label="Código do procedimento:" width="32%" />
                                <Campo label="Nome do procedimento:" />
                                <Campo label="Quantidade:" width="15%" />
                                
                                {ehCintilografia && procedimentoCintilografia && (
                                    <View style={{
                                        position: "absolute",
                                        top: 12.5,
                                        left: 10,
                                        zIndex: 10,
                                        fontWeight: 'bold'
                                    }}>
                                        <Text style={{ fontSize: 11 }}>
                                            {procedimentoCintilografia.codigoDoSus}
                                        </Text>
                                    </View>
                                )}
                                {ehCintilografia && procedimentoCintilografia && (
                                    <View style={{
                                        position: "absolute",
                                        top: 10.5,
                                        left: 180,
                                        zIndex: 10,
                                        fontWeight: 'bold',
                                        width: '260px'
                                    }}>
                                        <Text style={{ fontSize: 9 }}>
                                            {procedimentoCintilografia.nome}
                                        </Text>
                                    </View>
                                )}

                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Código do procedimento:" width="32%" />
                                <Campo label="Nome do procedimento:" />
                                <Campo label="Quantidade:" width="15%" />
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Código do procedimento:" width="32%" />
                                <Campo label="Nome do procedimento:" />
                                <Campo label="Quantidade:" width="15%" />
                            </View>
                        </View>
                    </View>

                    {/* JUSTIFICATIVA DO PROCEDIMENTO */}
                    <View style={{ borderWidth: 1, borderTopWidth: 0, borderColor: "#000" }}>
                        <View style={{ backgroundColor: "#222", padding: 2 }}>
                            <Text style={{ color: "#FFF", fontSize: 9, fontWeight: "bold", textAlign: 'center' }}>
                                JUSTIFICATIVA DO PROCEDIMENTO
                            </Text>
                        </View>

                        <View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Descrição de Diagnóstico" width="50%" />
                                <Campo label="" width="50%" />
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Resumo da Anamnese e Exame Físico" width="50%" />
                                <Campo label="" width="50%" />
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Exames Complementares Realizados" width="50%" />
                                <Campo label="" width="50%" />
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Justificativa do Procedimento" width="50%" />
                                <Campo label="" width="50%" />
                            </View>
                        </View>
                    </View>

                    {/* SOLICITAÇÃO */}
                    <View style={{ borderWidth: 1, borderTopWidth: 0, borderColor: "#000" }}>
                        <View style={{ backgroundColor: "#222" }}>
                            <Text style={{ color: "#FFF", fontSize: 9, fontWeight: "bold", textAlign: 'center' }}>
                                SOLICITAÇÃO
                            </Text>
                        </View>

                        <View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Nome do Profissional Solicitante" width="50%" />
                                <Campo label="Data da Solicitação" width="50%" />
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Documento: ( ) CNS   ( ) CPF   Número do documento (CNS/CPF)" width="50%" />
                                <Campo label="Assinatura e Carimbo" width="50%" />
                            </View>
                        </View>
                    </View>

                    {/* AUTORIZAÇÃO */}
                    <View style={{ borderWidth: 1, borderTopWidth: 0, borderColor: "#000" }}>
                        <View style={{ backgroundColor: "#222" }}>
                            <Text style={{ color: "#FFF", fontSize: 9, fontWeight: "bold", textAlign: 'center' }}>
                                AUTORIZAÇÃO
                            </Text>
                        </View>

                        <View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Nome do Profissional Autorizador" width="50%" />
                                <Campo label="COD ORGÃO EMISSOR NUMERO AUTORIZAÇÃO (APAC)" width="50%" />
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="Documento: ( ) CNS   ( ) CPF   Número do documento (CNS/CPF)" width="50%" />
                                <Campo label="" width="50%" />
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <Campo label="DATA DA AUTORIZAÇÃO" width="50%" />
                                <Campo label="ASSINATURA E CARIMBO    PERIODO DE VALIDADE DA APAC" width="50%" />
                            </View>
                        </View>
                    </View>

                    {/* ESTABELECIMENTO EXECUTANTE */}
                    <View style={{ borderWidth: 1, borderTopWidth: 0, borderColor: "#000" }}>
                        <View style={{ backgroundColor: "#222" }}>
                            <Text style={{ color: "#FFF", fontSize: 9, fontWeight: "bold", textAlign: 'center' }}>
                                IDENTIFICAÇÃO DO ESTABELECIMENTO DE SAÚDE (EXECUTANTE)
                            </Text>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                            <Campo label="NOME DO ESTABELECIMENTO DE SAÚDE EXECUTANTE" width="50%" />
                            <Campo label="CNES" width="50%" />
                        </View>
                    </View>

                </Page>
            )}

            {/* PÁGINA 2 - FORMULÁRIO DE SOLICITAÇÃO */}
            {(ehCintilografia || ehRessonancia) && (
                <Page size="A4" orientation="portrait" style={styles.pagina}>
                    <View style={styles.cabecalhoFormulario}>
                        <View>
                            <Text style={{ fontSize: 13, fontWeight: "bold" }}>
                                FORMULÁRIO DE SOLICITAÇÃO DE EXAME DE {ehCintilografia ? "CINTILOGRAFIA" : "RESSONÂNCIA"}
                            </Text>
                            <Text style={styles.textoPequeno}>
                                PREENCHER COM LETRA LEGÍVEL
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.logoTexto}>PARANÁ</Text>
                            <Text style={{ fontSize: 7, textAlign: "right" }}>
                                GOVERNO DO ESTADO
                            </Text>
                            <Text style={{ fontSize: 7, textAlign: "right" }}>
                                Secretaria da Saúde
                            </Text>
                        </View>
                    </View>

                    <View style={styles.secao}>
                        <Text style={[styles.tituloSecao, { marginBottom: 24 }]}>
                            1 - DADOS DO PACIENTE (Preenchimento obrigatório)
                        </Text>
                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", fontWeight: 'bold' }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Nome:</Text>
                            <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />
                        </View>

                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", marginTop: 7, fontWeight: 'bold' }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Idade:</Text>
                            <View style={{ width: "10%", borderBottomWidth: 1, borderBottomColor: "#000" }} />
                            <Text style={{ fontSize: 9, marginRight: 5 }}>anos:</Text>
                            <Text style={{ marginHorizontal: 15, fontSize: 9 }}>/</Text>
                            <Text style={styles.textoNormal}>Sexo:</Text>
                            <Opcao texto="Feminino" />
                            <Opcao texto="Masculino" />
                        </View>

                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", marginTop: 7, fontWeight: 'bold' }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Endereço:</Text>
                            <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />
                            <Text style={styles.textoNormal}>Nº:</Text>
                            <View style={{ width: "10%", borderBottomWidth: 1, borderBottomColor: "#000" }} />
                            <Text style={styles.textoNormal}>Bairro:</Text>
                            <View style={{ width: "20%", borderBottomWidth: 1, borderBottomColor: "#000" }} />
                        </View>

                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", marginTop: 7, fontWeight: 'bold' }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Município: JOAQUIM TÁVORA - PARANÁ</Text>
                        </View>
                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", marginTop: 7, fontWeight: 'bold' }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Telefone: ({"    "}) _______________________  ({"    "}) _______________________</Text>
                        </View>
                    </View>

                    <View style={[styles.secao, { marginTop: 40 }]}>
                        <Text style={styles.tituloSecao}>
                            2 - DADOS DO MÉDICO ASSISTENTE DA REDE PÚBLICA (Preenchimento obrigatório)
                        </Text>

                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", marginTop: 7, fontWeight: 'bold' }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Nome:</Text>
                            <View style={{ flex: 1, width: "10%", borderBottomWidth: 1, borderBottomColor: "#000" }} />
                            <Text style={{ fontSize: 9, marginRight: 5 }}>CRM/PR:</Text>
                            <View style={{ width: "20%", borderBottomWidth: 1, borderBottomColor: "#000" }} />
                        </View>
                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", marginTop: 7, fontWeight: 'bold' }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Especialidade:</Text>
                            <View style={{ flex: 1, width: "10%", borderBottomWidth: 1, borderBottomColor: "#000" }} />
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Telefone: ({"    "})_____________________________</Text>
                        </View>
                    </View>

                    <View style={{ flexDirection: "row", alignItems: "center", marginTop: 40 }}>
                        <Text style={styles.tituloSecao}>
                            3 - DIAGNÓSTICO
                        </Text>

                        <View style={[styles.linhaOpcoes, { marginLeft: 12, marginBottom: 10 }]}>
                            <Opcao texto="Provisório" />
                            <Opcao texto="Definitivo" />
                        </View>
                    </View>

                    <View style={{ flexDirection: "row", alignItems: "center", marginTop: 30 }}>
                        <Text style={{ fontSize: 10, fontWeight: 'bold', marginRight: 5 }}>4 - EXAME SOLICITADO:</Text>
                        <View style={{ flex: 1, width: "10%", borderBottomWidth: 1, borderBottomColor: "#000", marginBottom: -8 }} />
                    </View>

                    <View style={[styles.secao, { marginTop: 40 }]}>
                        <Text style={styles.tituloSecao}>
                            5 - JUSTIFICATIVA TÉCNICA (Preenchimento obrigatório)
                        </Text>

                        <View style={styles.linhaLonga} />
                        <View style={styles.linhaLonga} />
                        <View style={styles.linhaLonga} />
                    </View>

                    <View style={styles.secao}>
                        <Text style={styles.tituloSecao}>
                            6 - EXAMES ANTERIORES REALIZADOS (Obrigatório anexar cópias dos laudos):
                        </Text>

                        <View style={styles.linhaLonga} />
                        <View style={styles.linhaLonga} />
                        <View style={styles.linhaLonga} />
                    </View>

                    <View style={{ marginTop: 25 }}>
                        <Text style={{ fontSize: 9, textAlign: "center" }}>
                            JOAQUIM TÁVORA/PR, ______ de __________________ de 2026
                        </Text>
                    </View>

                    <View style={{
                        marginTop: 55,
                        alignItems: "flex-end",
                    }}>
                        <View style={{
                            width: "45%",
                            borderBottomWidth: 0.8,
                            marginBottom: 5,
                        }} />
                        <Text style={{ fontSize: 9 }}>
                            Assinatura e Carimbo do Médico Assistente
                        </Text>
                    </View>

                    <View style={styles.rodapeFormulario}>
                        <Text style={{ fontSize: 8, fontWeight: "bold" }}>
                            SESA - SECRETARIA DE ESTADO DA SAÚDE DO PARANÁ
                        </Text>
                        <Text style={{ fontSize: 8, fontWeight: "bold" }}>
                            19ª RS/SRACA - SEÇÃO DE REGULAÇÃO, CONTROLE, AVALIAÇÃO E AUDITORIA
                        </Text>
                        <Text style={{ fontSize: 7 }}>
                            Jacarezinho - Paraná - CEP: 86.400-000 - Rua Paraná, 581 - Centro
                        </Text>
                        <Text style={{ fontSize: 7 }}>
                            Fone: (43) 3511-1131 - Fax: (43) 35250356 - e-mail: scraca19rs@sesa.pr.gov.br
                        </Text>
                    </View>

                </Page>
            )}

            {/* PÁGINA 3 - QUESTIONÁRIO PARTE 1 */}
            {(ehCintilografia || ehRessonancia) && (
                <Page size="A4" orientation="portrait" style={styles.pagina}>

                    <View style={{
                        borderWidth: 0.8,
                        borderColor: "#777",
                        marginBottom: 12,
                    }}>
                        <Text style={[styles.titulo, { marginTop: 20 }]}>
                            QUESTIONÁRIO PARA REALIZAÇÃO DE EXAME DE {ehCintilografia ? "CINTILOGRAFIA" : "RESSONÂNCIA"}
                        </Text>
                        <Text style={{ marginTop: 10 }} />

                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", fontWeight: 'bold', borderWidth: 1, borderColor: "#000", padding: 4, paddingVertical: 20 }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Nome do Paciente:</Text>
                            <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />
                        </View>

                        <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", fontWeight: 'bold', borderWidth: 1, borderColor: "#000", padding: 4, paddingVertical: 20 }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Idade:</Text>
                            <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />
                            <Text style={{ marginHorizontal: 15, fontSize: 9 }}>/</Text>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Peso:</Text>
                            <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Kg./</Text>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Registro de Atendimento (RA):</Text>
                            <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />
                        </View>

                        <View style={{
                            flexDirection: "column",
                            width: "100%",
                            fontWeight: "bold",
                            borderWidth: 1,
                            borderColor: "#000",
                            padding: 4,
                            paddingVertical: 20
                        }}>
                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                <Opcao texto="Pac Externo" />
                                <Opcao texto="Pac Internado" />
                                <Opcao texto="Pac P.S" />
                                <Opcao texto="Outros" />
                            </View>

                            <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%", marginTop: 15 }}>
                                <Text style={{ fontSize: 9, marginRight: 5 }}>Ressonância de:</Text>
                                <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />

                                <Text style={{ fontSize: 9, marginHorizontal: 5 }}>C.S</Text>
                                <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />

                                <Text style={{ fontSize: 9, marginHorizontal: 5 }}>Kaiser</Text>
                                <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: "#000" }} />
                            </View>
                        </View>
                    </View>

                    <View style={styles.linhaOpcoes}>
                        <View style={{ flex: 1 }} />
                        <Text style={{ width: 32, fontSize: 8, textAlign: "center" }}>
                            SIM
                        </Text>
                        <Text style={{ width: 32, fontSize: 8, textAlign: "center" }}>
                            NÃO
                        </Text>
                    </View>

                    <Pergunta numero="01" texto="Usa MARCA PASSO CARDÍACO?" />
                    <Pergunta numero="02" texto="Já foi submetido a alguma cirurgia na cabeça?" />
                    <Pergunta numero="03" texto="Já fez cirurgia para aneurisma?" />
                    <Pergunta numero="04" texto="Tem algum tipo de clip de metal dentro da cabeça?" />
                    <Pergunta numero="05" texto="Que cirurgia você fez?" campo />
                    <Pergunta numero="06" texto="Tem alguma prótese ou algum tipo de metal dentro do corpo? Onde?" campo />
                    <Pergunta numero="07" texto="Usa prótese metálica interna no ouvido?" />
                    <Pergunta numero="08" texto="Usa aparelho para surdez?" />
                    <Pergunta numero="09" texto="Já sofreu ferimento com estilhaço de metal? Cabeça/olho? Ou outra parte?" />
                    <Pergunta numero="10" texto="Já sofreu ferimento com arma de fogo? Onde? Há quanto tempo?" />
                    <Pergunta numero="11" texto="É diabético?" />
                    <Pergunta numero="12" texto="É hipertenso?" />
                    <Pergunta numero="13" texto="É cardíaco?" />
                    <Pergunta numero="14" texto="É tabagista - quantos maços por dia?" />
                    <Pergunta numero="15" texto="Ingere bebida alcoólica com frequência?" />
                    <Pergunta numero="16" texto="Possui asma?" />
                    <Pergunta numero="17" texto="Possui alguma doença renal?" />
                    <Pergunta numero="19" texto="Possui hipertensão arterial?" />
                    <Pergunta numero="20" texto="Outros tipos de doença? Qual?" campo />
                    <Pergunta numero="20" texto="Está grávida ou tem dúvida? De quantos meses?" />
                    <Pergunta numero="21" texto="Já fez cirurgia para catarata? Quando?" />
                    <Pergunta numero="22" texto="Já fez cirurgia cardíaca?" />
                    <Pergunta numero="23" texto="Foi colocado STEN (mola) no coração? Quando?" />
                    <Pergunta numero="24" texto="Já teve obstrução arterial corrigida com cateterismo? Foi colocado STEN na artéria? Quando?" />
                    <Pergunta numero="25" texto="Você está utilizando placas, pontos, agulhas ou outro tipo de material de acupuntura?" />
                    <Pergunta numero="26" texto="Você tem tatuagem ou maquiagem definitiva?" />

                </Page>
            )}

            {/* PÁGINA 4 - QUESTIONÁRIO PARTE 2 */}
            {(ehCintilografia || ehRessonancia) && (
                <Page size="A4" orientation="portrait" style={styles.pagina}>

                    <View style={styles.bordaSecao}>
                        <Text style={styles.tituloSecao}>
                            Já foi submetido a alguma cirurgia?
                        </Text>

                        <View style={styles.linhaOpcoes}>
                            <Opcao texto="Não" />
                            <Opcao texto="Sim" />
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Qual(is) cirurgia(s)?</Text>
                            <View style={{ flex: 1, borderBottomWidth: 0.8, borderBottomColor: "#000", marginBottom: -10 }} />
                        </View>

                        <View style={{ flexDirection: "row", alignItems: "flex-end", marginTop: 8 }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Há quanto tempo?</Text>
                            <View style={{ flex: 1, borderBottomWidth: 0.8, borderBottomColor: "#000" }} />
                        </View>
                    </View>

                    <View style={styles.bordaSecao}>
                        <Text style={styles.tituloSecao}>
                            Já realizou alguma sessão de:
                        </Text>

                        <View style={styles.linhaOpcoes}>
                            <Text style={styles.textoNormal}>Quimioterapia</Text>
                            <Opcao texto="Não" />
                            <Opcao texto="Sim" />
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Há quanto tempo?</Text>
                            <View style={{ flex: 1, borderBottomWidth: 0.8, borderBottomColor: "#000" }} />
                        </View>

                        <View style={styles.linhaOpcoes}>
                            <Text style={styles.textoNormal}>Radioterapia</Text>
                            <Opcao texto="Não" />
                            <Opcao texto="Sim" />
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Há quanto tempo?</Text>
                            <View style={{ flex: 1, borderBottomWidth: 0.8, borderBottomColor: "#000" }} />
                        </View>

                        <View style={{ marginTop: 10, flexDirection: "row", alignItems: "flex-end" }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Em que região do corpo?</Text>
                            <View style={{ flex: 1, borderBottomWidth: 0.8, borderBottomColor: "#000" }} />
                        </View>
                    </View>

                    <View style={styles.bordaSecao}>
                        <Text style={styles.tituloSecao}>
                            Apresenta algum tipo de deficiência:
                        </Text>

                        <View style={{ flexDirection: 'row' }}>
                            <View style={styles.linhaOpcoes}>
                                <Opcao texto="Não" />
                                <Opcao texto="Sim" />
                            </View>

                            <Text style={[styles.textoNormal, { marginLeft: 24, marginRight: 24, marginTop: "auto", marginBottom: "auto" }]}>
                                Se sim:
                            </Text>

                            <View style={{ flexDirection: 'column', gap: 8 }}>
                                <Opcao texto="Fala" />
                                <Opcao texto="Surdez" />
                                <Opcao texto="Limitação física/idade" />
                            </View>

                            <View style={{ flexDirection: 'column', gap: 8 }}>
                                <Opcao texto="Cegueira" />
                                <Opcao texto="Confusão mental" />
                            </View>
                        </View>
                    </View>

                    <View style={{
                        borderWidth: 0.8,
                        borderColor: "#777",
                        padding: 20,
                        marginTop: 12,
                    }}>
                        <View style={styles.linhaOpcoes}>
                            <View style={{ flex: 1, alignItems: "center" }}>
                                <View style={{
                                    width: "90%",
                                    borderBottomWidth: 0.8,
                                    height: 30,
                                }} />
                                <Text style={styles.textoNormal}>
                                    Assinatura do paciente ou responsável
                                </Text>
                            </View>

                            <View style={{ flex: 1, alignItems: "center" }}>
                                <View style={{
                                    width: "90%",
                                    borderBottomWidth: 0.8,
                                    height: 30,
                                }} />
                                <Text style={styles.textoNormal}>
                                    Se for responsável, nome legível
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={{
                        flexDirection: "row",
                        borderWidth: 0.8,
                        borderColor: "#000",
                        padding: 10,
                        marginTop: 12,
                        gap: 12,
                    }}>
                        <View style={{ flex: 1, flexDirection: "row", alignItems: "flex-end" }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>Nome do técnico:</Text>
                            <View style={{ flex: 1, borderBottomWidth: 0.8, borderBottomColor: "#000" }} />
                        </View>

                        <View style={{ width: "30%", flexDirection: "row", alignItems: "flex-end" }}>
                            <Text style={{ fontSize: 9, marginRight: 5 }}>N.º de filmes utilizados:</Text>
                            <View style={{ flex: 1, borderBottomWidth: 0.8, borderBottomColor: "#000" }} />
                        </View>
                    </View>

                    <View style={{
                        flexDirection: "row",
                        borderWidth: 0.8,
                        borderColor: "#000",
                        padding: 10,
                        marginTop: 12,
                    }}>
                        <Text style={{ fontSize: 9, marginRight: 5 }}>Nome que liberou o Exame:</Text>
                        <View style={{ flex: 1, borderBottomWidth: 0.8, borderBottomColor: "#000" }} />
                    </View>

                    <View style={{
                        borderWidth: 0.8,
                        borderColor: "#777",
                        padding: 10,
                        marginTop: 12,
                    }}>
                        <Text style={styles.tituloSecao}>
                            História Clínica e Exames Anteriores
                        </Text>

                        {Array.from({ length: 7 }).map((_, index) => (
                            <View
                                key={index}
                                style={{
                                    borderBottomWidth: 0.7,
                                    borderBottomColor: "#000",
                                    height: 25,
                                }}
                            />
                        ))}
                    </View>

                </Page>
            )}

        </Document>
    )
}
