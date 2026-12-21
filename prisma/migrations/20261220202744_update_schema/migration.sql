-- AlterTable
ALTER TABLE "Paciente" ADD COLUMN     "agenteComunitarioId" INTEGER,
ADD COLUMN     "residenciaId" INTEGER;

-- CreateTable
CREATE TABLE "Residencia" (
    "id" SERIAL NOT NULL,
    "pais" TEXT,
    "UF" "UF",
    "municipio" TEXT,
    "bairro" TEXT,
    "rua" TEXT,
    "numero" TEXT,
    "complemento" TEXT,
    "CEP" TEXT,
    "tipoLogradouro" "TipoDeLogradouro",
    "pontoDeReferencia" TEXT,
    "zona" "Zona",
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Residencia_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Residencia_municipio_bairro_idx" ON "Residencia"("municipio", "bairro");

-- CreateIndex
CREATE INDEX "Paciente_agenteComunitarioId_idx" ON "Paciente"("agenteComunitarioId");

-- CreateIndex
CREATE INDEX "Paciente_residenciaId_idx" ON "Paciente"("residenciaId");

-- AddForeignKey
ALTER TABLE "Paciente" ADD CONSTRAINT "Paciente_agenteComunitarioId_fkey" FOREIGN KEY ("agenteComunitarioId") REFERENCES "AgenteComunitario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Paciente" ADD CONSTRAINT "Paciente_residenciaId_fkey" FOREIGN KEY ("residenciaId") REFERENCES "Residencia"("id") ON DELETE SET NULL ON UPDATE CASCADE;
