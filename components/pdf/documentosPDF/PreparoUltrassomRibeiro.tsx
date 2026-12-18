
import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
} from "@react-pdf/renderer"

interface PreparoUltrassomRibeiroProps {
    local: string
    tipoUltrassom: string
    quantidade: number
}

const ETIQUETAS_POR_FOLHA = 4

const styles = StyleSheet.create({
    page: {
        paddingTop: 14,
        paddingBottom: 14,
        paddingHorizontal: 18,
        backgroundColor: "#FFFFFF",
        fontFamily: "Helvetica",
    },

    linha: {
        width: "100%",
        height: 195,
        justifyContent: "center",
    },

    etiqueta: {
        width: "100%",
        height: 180,
        borderWidth: 0.8,
        borderColor: "#555555",
        paddingTop: 7,
        paddingHorizontal: 8,
        paddingBottom: 8,
        flexDirection: "column",
    },

    local: {
        fontSize: 14,
        fontWeight: "bold",
        textDecoration: "underline",
        marginBottom: 8,
        textTransform: "uppercase",
    },
    
    titulo: {
        fontSize: 14,
        marginBottom: 8,
        fontWeight: "black",
        textDecoration: "underline",
        textTransform: "uppercase",
    },
    
    tipo: {
        fontSize: 10,
        textTransform: "uppercase",
        marginBottom: 20,
    },

    aviso: {
        fontSize: 13,
        fontWeight: "bold",
        lineHeight: 1.65,
        textTransform: "uppercase",
        textAlign: "left",
    },
    rodape: {
        fontSize: 11,
        fontWeight: "bold",
        lineHeight: 1.65,
        textTransform: "uppercase",
        textAlign: "left",
        marginTop: 'auto'
    },

    etiquetaVazia: {
        width: "100%",
        height: 180,
    },
})

function Etiqueta({
    local,
    preparo,
    tipoUltrassom
}: {
    local: string
    preparo: string
    tipoUltrassom: string
}) {
    return (
        <View style={styles.etiqueta} wrap={false}>

            {/* Local de atendimento */}
            <Text style={styles.local}>
                LOCAL: {local.toUpperCase()} - JOAQUIM TÁVORA
            </Text>

            {/* Orientação do preparo */}
            <Text style={styles.titulo}>
                PREPARO P/ O ULTRASSOM: {preparo}
            </Text>
            {/* Tipo de Ultrassom */}
            <Text style={styles.tipo}>
                TIPO DE ULTRASSOM: {tipoUltrassom}
            </Text>

            {/* Aviso ao paciente */}
            <Text style={styles.aviso}>
                COMUNICAMOS QUE O PACIENTE QUE NÃO PRECISAR OU NÃO
                PUDER COMPARECER NA DATA AGENDADA, DEVERÁ AVISAR O
                POSTO DE SAÚDE COM ANTECEDÊNCIA, PARA ENTÃO SER
                PASSADO A VAGA A OUTRO PACIENTE!!
            </Text>

            <Text style={styles.rodape}>
                PACIENTES MENORES DE 18 ANOS DEVERÃO COMPARECER ACOMPANHADOS DO RESPONSÁVEL.
            </Text>

        </View>
    )
}

export default function PreparoUltrassomRibeiro({
    local,
    tipoUltrassom,
    quantidade,
}: PreparoUltrassomRibeiroProps) {

    const total = Math.max(0, Math.floor(quantidade))

    const quantidadeDeFolhas = Math.ceil(
        total / ETIQUETAS_POR_FOLHA
    )

    // Normaliza o nome do procedimento
    const nomeNormalizado = tipoUltrassom
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase()
        .trim()

    function definirPreparo(tipoUltrassom: string): string {
        const nomeNormalizado = tipoUltrassom
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toUpperCase()
            .trim()

        const regrasDePreparo = [
            {
                regex: /ABDOM(E|EN|EM) TOTAL/,
                preparo: "JEJUM DE 8 HORAS",
            },
            {
                regex: /ABDOM(E|EN|EM) SUPERIOR/,
                preparo: "JEJUM DE 8 HORAS",
            },
            {
                regex: /ABDOM(E|EN|EM) INFERIOR/,
                preparo: "JEJUM DE 8 HORAS",
            },
            {
                regex: /VIAS URINARIAS|BEXIGA/,
                preparo: "BEXIGA CHEIA",
            },
            {
                regex: /PELVE|BEXIGA/,
                preparo: "BEXIGA CHEIA",
            },
            {
                regex: /TRANSVAGINAL/,
                preparo: "VIR DE SAIA OU VESTIDO, SE POSSÍVEL",
            },
        ]

        const regraEncontrada = regrasDePreparo.find(regra =>
            regra.regex.test(nomeNormalizado)
        )

        return regraEncontrada?.preparo ?? "SEM PREPARO"
    }


    const preparo = definirPreparo(tipoUltrassom)

    console.log("Procedimento recebido:", tipoUltrassom)
    console.log("Preparo definido:", preparo)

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
                        {Array.from({
                            length: ETIQUETAS_POR_FOLHA,
                        }).map((_, linhaIndex) => {

                            const indice =
                                paginaIndex * ETIQUETAS_POR_FOLHA +
                                linhaIndex

                            if (indice >= total) {
                                return (
                                    <View
                                        key={linhaIndex}
                                        style={styles.linha}
                                    >
                                        <View style={styles.etiquetaVazia} />
                                    </View>
                                )
                            }

                            return (
                                <View
                                    key={linhaIndex}
                                    style={styles.linha}
                                >
                                    <Etiqueta
                                        local={local || "SELECIONE"}
                                        preparo={preparo}
                                        tipoUltrassom={tipoUltrassom}
                                    />
                                </View>
                            )
                        })}
                    </Page>
                )
            )}
        </Document>
    )
}
