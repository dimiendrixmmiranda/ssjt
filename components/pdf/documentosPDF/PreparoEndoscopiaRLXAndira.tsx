
import {
    Document,
    Page,
    StyleSheet,
    Image,
    View,
} from "@react-pdf/renderer"

interface PreparoEtiquetaEdaRLXAndiraProps {
    imagem: string
    quantidade: number
}

const IMAGENS_POR_PAGINA = 2

const styles = StyleSheet.create({
    page: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        backgroundColor: "#FFFFFF",
        flexDirection: "column",
    },

    containerImagem: {
        width: "100%",
        height: "50%",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 5,
    },

    imagem: {
        width: "100%",
        height: "100%",
        objectFit: "contain",
    },
})

export default function EtiquetaEdaRLXAndira({
    imagem,
    quantidade,
}: PreparoEtiquetaEdaRLXAndiraProps) {
    const total = Math.max(0, Math.floor(quantidade))

    const quantidadeDePaginas = Math.ceil(
        total / IMAGENS_POR_PAGINA
    )

    return (
        <Document>
            {Array.from({ length: quantidadeDePaginas }).map(
                (_, paginaIndex) => (
                    <Page
                        key={paginaIndex}
                        size="A4"
                        orientation="portrait"
                        style={styles.page}
                    >
                        {Array.from({
                            length: IMAGENS_POR_PAGINA,
                        }).map((_, imagemIndex) => {
                            const indice =
                                paginaIndex * IMAGENS_POR_PAGINA +
                                imagemIndex

                            if (indice >= total) {
                                return (
                                    <View
                                        key={imagemIndex}
                                        style={styles.containerImagem}
                                    />
                                )
                            }

                            return (
                                <View
                                    key={imagemIndex}
                                    style={styles.containerImagem}
                                >
                                    <Image
                                        src={imagem}
                                        style={styles.imagem}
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
