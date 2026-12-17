-- AlterTable
ALTER TABLE "AgenteComunitario" ADD COLUMN     "unidadeDeOrigemId" INTEGER;

-- AddForeignKey
ALTER TABLE "AgenteComunitario" ADD CONSTRAINT "AgenteComunitario_unidadeDeOrigemId_fkey" FOREIGN KEY ("unidadeDeOrigemId") REFERENCES "Local"("id") ON DELETE SET NULL ON UPDATE CASCADE;
