/*
  Warnings:

  - A unique constraint covering the columns `[cor]` on the table `AgenteComunitario` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "AgenteComunitario" ADD COLUMN     "cor" VARCHAR(7);

-- CreateIndex
CREATE UNIQUE INDEX "AgenteComunitario_cor_key" ON "AgenteComunitario"("cor");
