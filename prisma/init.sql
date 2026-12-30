-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Client" (
    "id" SERIAL NOT NULL,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Client_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClientParams" (
    "client_id" INTEGER NOT NULL,
    "metas_json" JSONB NOT NULL,
    "regras_json" JSONB NOT NULL,
    "campos_mapeamento_json" JSONB NOT NULL,

    CONSTRAINT "ClientParams_pkey" PRIMARY KEY ("client_id")
);

-- CreateTable
CREATE TABLE "Issue" (
    "id" SERIAL NOT NULL,
    "client_id" TEXT NOT NULL,
    "chave" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "resumo" TEXT NOT NULL,
    "responsavel" TEXT NOT NULL,
    "sprint" TEXT NOT NULL,
    "tempo_gasto_seg" INTEGER NOT NULL,
    "tempo_gasto" DOUBLE PRECISION NOT NULL,
    "pf" INTEGER NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "labels" TEXT[],
    "links" JSONB,
    "etapa" TEXT,
    "retrabalho" BOOLEAN NOT NULL DEFAULT false,
    "projeto" TEXT,

    CONSTRAINT "Issue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AggregatesCache" (
    "client_id" TEXT NOT NULL,
    "periodo_hash" TEXT NOT NULL,
    "filtros_json" JSONB NOT NULL,
    "kpis_json" JSONB NOT NULL,
    "charts_json" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AggregatesCache_pkey" PRIMARY KEY ("client_id","periodo_hash")
);

-- CreateIndex
CREATE UNIQUE INDEX "Client_key_key" ON "Client"("key");

-- CreateIndex
CREATE UNIQUE INDEX "Issue_client_id_chave_key" ON "Issue"("client_id", "chave");

-- AddForeignKey
ALTER TABLE "ClientParams" ADD CONSTRAINT "ClientParams_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Issue" ADD CONSTRAINT "Issue_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "Client"("key") ON DELETE RESTRICT ON UPDATE CASCADE;
