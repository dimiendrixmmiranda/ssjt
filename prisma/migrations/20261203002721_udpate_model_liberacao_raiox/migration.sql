-- AlterTable
ALTER TABLE "LiberacaoDeRaioX" ADD COLUMN     "ativo" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "inativadoEm" TIMESTAMP(3),
ADD COLUMN     "inativadoPorId" TEXT;

-- CreateIndex
CREATE INDEX "LiberacaoDeRaioX_ativo_idx" ON "LiberacaoDeRaioX"("ativo");

-- AddForeignKey
ALTER TABLE "LiberacaoDeRaioX" ADD CONSTRAINT "LiberacaoDeRaioX_inativadoPorId_fkey" FOREIGN KEY ("inativadoPorId") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;
