-- CreateTable
CREATE TABLE "AreaDeAtuacao" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "geometria" JSONB NOT NULL,
    "agenteComunitarioId" INTEGER NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AreaDeAtuacao_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "AreaDeAtuacao" ADD CONSTRAINT "AreaDeAtuacao_agenteComunitarioId_fkey" FOREIGN KEY ("agenteComunitarioId") REFERENCES "AgenteComunitario"("id") ON DELETE CASCADE ON UPDATE CASCADE;
