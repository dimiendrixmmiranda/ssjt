-- AlterTable
ALTER TABLE "LiberacaoDeRaioX" ADD COLUMN     "medicoSolicitanteId" INTEGER;

-- AddForeignKey
ALTER TABLE "LiberacaoDeRaioX" ADD CONSTRAINT "LiberacaoDeRaioX_medicoSolicitanteId_fkey" FOREIGN KEY ("medicoSolicitanteId") REFERENCES "Prestador"("id") ON DELETE SET NULL ON UPDATE CASCADE;
