-- AlterTable
ALTER TABLE "AgendamentoDePrestador" ADD COLUMN     "especialidadeId" INTEGER;

-- CreateTable
CREATE TABLE "AgendamentoProcedimento" (
    "agendamentoDePrestadorId" INTEGER NOT NULL,
    "procedimentoId" INTEGER NOT NULL,

    CONSTRAINT "AgendamentoProcedimento_pkey" PRIMARY KEY ("agendamentoDePrestadorId","procedimentoId")
);

-- CreateIndex
CREATE INDEX "AgendamentoProcedimento_procedimentoId_idx" ON "AgendamentoProcedimento"("procedimentoId");

-- AddForeignKey
ALTER TABLE "AgendamentoProcedimento" ADD CONSTRAINT "AgendamentoProcedimento_agendamentoDePrestadorId_fkey" FOREIGN KEY ("agendamentoDePrestadorId") REFERENCES "AgendamentoDePrestador"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgendamentoProcedimento" ADD CONSTRAINT "AgendamentoProcedimento_procedimentoId_fkey" FOREIGN KEY ("procedimentoId") REFERENCES "Procedimento"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgendamentoDePrestador" ADD CONSTRAINT "AgendamentoDePrestador_especialidadeId_fkey" FOREIGN KEY ("especialidadeId") REFERENCES "Especialidade"("id") ON DELETE SET NULL ON UPDATE CASCADE;
