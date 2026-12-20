-- CreateEnum
CREATE TYPE "StatusConsulta" AS ENUM ('EM_ANDAMENTO', 'FINALIZADA', 'CANCELADA');

-- AlterTable
ALTER TABLE "Encaminhamento" ADD COLUMN     "consultaId" INTEGER;

-- CreateTable
CREATE TABLE "Consulta" (
    "id" SERIAL NOT NULL,
    "pacienteId" INTEGER NOT NULL,
    "prestadorId" INTEGER NOT NULL,
    "localId" INTEGER NOT NULL,
    "especialidadeId" INTEGER,
    "tipoDeConsulta" "TipoDeConsulta" NOT NULL DEFAULT 'PRIMEIRA_CONSULTA',
    "status" "StatusConsulta" NOT NULL DEFAULT 'EM_ANDAMENTO',
    "queixas" TEXT,
    "exameFisico" TEXT,
    "diagnostico" TEXT,
    "cid" TEXT,
    "conduta" TEXT,
    "observacoes" TEXT,
    "dataHoraInicio" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dataHoraFim" TIMESTAMP(3),
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Consulta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PreConsulta" (
    "id" SERIAL NOT NULL,
    "consultaId" INTEGER NOT NULL,
    "peso" DOUBLE PRECISION,
    "altura" DOUBLE PRECISION,
    "pressaoSistolica" INTEGER,
    "pressaoDiastolica" INTEGER,
    "temperatura" DOUBLE PRECISION,
    "frequenciaCardiaca" INTEGER,
    "frequenciaRespiratoria" INTEGER,
    "saturacaoOxigenio" INTEGER,
    "glicemia" DOUBLE PRECISION,
    "observacoes" TEXT,
    "realizadoPorId" TEXT,
    "realizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PreConsulta_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Consulta_pacienteId_idx" ON "Consulta"("pacienteId");

-- CreateIndex
CREATE INDEX "Consulta_prestadorId_idx" ON "Consulta"("prestadorId");

-- CreateIndex
CREATE INDEX "Consulta_dataHoraInicio_idx" ON "Consulta"("dataHoraInicio");

-- CreateIndex
CREATE INDEX "Consulta_status_idx" ON "Consulta"("status");

-- CreateIndex
CREATE UNIQUE INDEX "PreConsulta_consultaId_key" ON "PreConsulta"("consultaId");

-- CreateIndex
CREATE INDEX "PreConsulta_realizadoPorId_idx" ON "PreConsulta"("realizadoPorId");

-- AddForeignKey
ALTER TABLE "Consulta" ADD CONSTRAINT "Consulta_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "Paciente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consulta" ADD CONSTRAINT "Consulta_prestadorId_fkey" FOREIGN KEY ("prestadorId") REFERENCES "Prestador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consulta" ADD CONSTRAINT "Consulta_localId_fkey" FOREIGN KEY ("localId") REFERENCES "Local"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consulta" ADD CONSTRAINT "Consulta_especialidadeId_fkey" FOREIGN KEY ("especialidadeId") REFERENCES "Especialidade"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreConsulta" ADD CONSTRAINT "PreConsulta_consultaId_fkey" FOREIGN KEY ("consultaId") REFERENCES "Consulta"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreConsulta" ADD CONSTRAINT "PreConsulta_realizadoPorId_fkey" FOREIGN KEY ("realizadoPorId") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Encaminhamento" ADD CONSTRAINT "Encaminhamento_consultaId_fkey" FOREIGN KEY ("consultaId") REFERENCES "Consulta"("id") ON DELETE SET NULL ON UPDATE CASCADE;
