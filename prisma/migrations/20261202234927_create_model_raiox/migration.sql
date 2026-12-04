-- CreateTable
CREATE TABLE "LiberacaoDeRaioX" (
    "id" SERIAL NOT NULL,
    "nomePaciente" TEXT NOT NULL,
    "dataNascimento" DATE NOT NULL,
    "tipoRaioX" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "dataHora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LiberacaoDeRaioX_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LiberacaoDeRaioX_nomePaciente_idx" ON "LiberacaoDeRaioX"("nomePaciente");

-- CreateIndex
CREATE INDEX "LiberacaoDeRaioX_dataHora_idx" ON "LiberacaoDeRaioX"("dataHora");

-- AddForeignKey
ALTER TABLE "LiberacaoDeRaioX" ADD CONSTRAINT "LiberacaoDeRaioX_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
