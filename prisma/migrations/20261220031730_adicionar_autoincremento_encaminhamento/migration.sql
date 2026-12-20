-- AlterTable
CREATE SEQUENCE encaminhamento_id_seq;
ALTER TABLE "Encaminhamento" ALTER COLUMN "id" SET DEFAULT nextval('encaminhamento_id_seq');
ALTER SEQUENCE encaminhamento_id_seq OWNED BY "Encaminhamento"."id";
