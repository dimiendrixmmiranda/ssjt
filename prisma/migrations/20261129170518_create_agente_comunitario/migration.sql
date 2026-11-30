/*
  Warnings:

  - You are about to drop the column `agenteComunitario` on the `PacienteDoProtocoloDeExame` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "PacienteDoProtocoloDeExame" DROP COLUMN "agenteComunitario",
ADD COLUMN     "agenteComunitarioId" INTEGER;

-- CreateTable
CREATE TABLE "AgenteComunitario" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AgenteComunitario_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AgenteComunitario_nome_idx" ON "AgenteComunitario"("nome");

-- AddForeignKey
ALTER TABLE "PacienteDoProtocoloDeExame" ADD CONSTRAINT "PacienteDoProtocoloDeExame_agenteComunitarioId_fkey" FOREIGN KEY ("agenteComunitarioId") REFERENCES "AgenteComunitario"("id") ON DELETE SET NULL ON UPDATE CASCADE;
