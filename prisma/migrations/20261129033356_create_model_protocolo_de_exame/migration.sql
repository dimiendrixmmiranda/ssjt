-- CreateTable
CREATE TABLE "ProtocoloDeExame" (
    "id" SERIAL NOT NULL,
    "prestadorId" INTEGER NOT NULL,
    "unidadeDeAtendimentoId" INTEGER NOT NULL,
    "dataDaRealizacaoDoExame" DATE NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProtocoloDeExame_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PacienteDoProtocoloDeExame" (
    "id" SERIAL NOT NULL,
    "protocoloDeExameId" INTEGER NOT NULL,
    "nomeDoPaciente" TEXT NOT NULL,
    "dataDeNascimento" DATE NOT NULL,
    "tiposDeExames" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "agenteComunitario" TEXT,
    "recebido" BOOLEAN NOT NULL DEFAULT false,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PacienteDoProtocoloDeExame_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProtocoloDeExame_prestadorId_idx" ON "ProtocoloDeExame"("prestadorId");

-- CreateIndex
CREATE INDEX "ProtocoloDeExame_unidadeDeAtendimentoId_idx" ON "ProtocoloDeExame"("unidadeDeAtendimentoId");

-- CreateIndex
CREATE INDEX "ProtocoloDeExame_dataDaRealizacaoDoExame_idx" ON "ProtocoloDeExame"("dataDaRealizacaoDoExame");

-- CreateIndex
CREATE INDEX "PacienteDoProtocoloDeExame_protocoloDeExameId_idx" ON "PacienteDoProtocoloDeExame"("protocoloDeExameId");

-- AddForeignKey
ALTER TABLE "ProtocoloDeExame" ADD CONSTRAINT "ProtocoloDeExame_prestadorId_fkey" FOREIGN KEY ("prestadorId") REFERENCES "Prestador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProtocoloDeExame" ADD CONSTRAINT "ProtocoloDeExame_unidadeDeAtendimentoId_fkey" FOREIGN KEY ("unidadeDeAtendimentoId") REFERENCES "Local"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PacienteDoProtocoloDeExame" ADD CONSTRAINT "PacienteDoProtocoloDeExame_protocoloDeExameId_fkey" FOREIGN KEY ("protocoloDeExameId") REFERENCES "ProtocoloDeExame"("id") ON DELETE CASCADE ON UPDATE CASCADE;
