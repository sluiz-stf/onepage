# OnePage · Engineering Delivery Dashboard

Explore delivery effort, function points and rework across projects and sprints. OnePage imports a normalized Jira-style CSV and links each aggregate to its underlying issues. The interface is in Brazilian Portuguese.

![OnePage dashboard with synthetic data](docs/dashboard.png)

## Try it locally

Use Node.js 24 and npm. On Windows, double-click **Iniciar-OnePage.cmd**. On first launch, installation and compilation require internet access. Alternatively, from the repository root:

```sh
npm ci --ignore-scripts
npm run build
npm run demo
```

Open http://127.0.0.1:3100. Stop with Ctrl+C. The demo uses PGlite in memory on loopback port 55438. All demo changes disappear on exit. Use synthetic data only. The demo has no authentication and should never be exposed to the internet.

1. Select **Loja** by typing it into **Projeto**. The sample falls from 110 to 52 hours.
2. Choose **Limpar filtros** and **Baixar modelo**. Edit a row and upload the CSV via **Importar CSV**. The dashboard switches to **Meus dados**. The original sample stays under **Demonstração**.
3. Re-uploading updates matching issue keys in that workspace and retains omitted rows. Duplicate keys within one file are rejected. Each batch is transactional.

## Architecture

```mermaid
flowchart LR
  A[CSV] --> B[React]
  B -->|POST /ingest/csv| C[NestJS validation]
  C --> D[Prisma transaction]
  D --> E[(PostgreSQL or PGlite)]
  B -->|GET /analytics/kpis| F[Filters and KPIs]
  F -->|Prisma| E
  F --> G[Dashboard and issue table]
```

Both endpoints use X-Client-Key as a workspace selector (demo or local in the UI). This header provides no authorization. Uploads use multipart field file. Filters are projeto, sprint, operacao (stage) and periodo (creation day in UTC). Text filters use case-insensitive substring matching.

## Data contract

[Download the synthetic CSV](apps/web/public/exemplo.csv). UTF-8, comma-delimited, unique headers, 2 MiB and 2,000 rows per upload. Adapt Jira exports to match these headings before import.

- Required columns are Chave (unique issue key), Tempo Gasto (whole seconds) and Campo personalizado (Qtde PF/Horas) (whole function points, blank means zero).
- Optional columns are Tipo, Resumo, Responsável, Sprint, Projeto, Etapa, Criado Em (YYYY-MM-DD, defaults to first import time), Rótulos (quoted comma-separated labels) and Links (JSON string array).
- Hours are summed from seconds before rounding. Hours per function point includes all hours in the selection. An absent denominator is displayed as a dash. Stages with no points are omitted from the ratio panel.
- Rework is the share of hours for Tipo equal to Defeito or a label equal to Debito_Tecnico. No hours yields 0%. This rule is defined in the ingestion code.
- The synthetic fixture contains 12 issues, 110 hours, 34 points and 10 rework hours. These are test values.

## Verification

After building, run npm test for Jest and Vitest, npm run check for HTTP and database checks, or npm run check:browser to include installed Microsoft Edge and refresh the screenshot. Stop the demo first.

## Optional persistent setup

With Docker Compose, set ONEPAGE_PASSWORD to a new random alphanumeric secret in your shell and run docker compose up --build. The database initializes from prisma/init.sql on the first empty volume. Import the sample manually into Meus dados. Subsequent runs reuse the volume and require the same password. The schema initialization script is not an upgrade path for existing databases.

## Reconstruction notes

Rebuilt from the available application sources. Missing runtime configuration, entry points, CSV integration, query filters, charts and demo were reconstructed. Stage targets and SAI adoption lack source definitions and are not inferred. This is a local portfolio demonstration. Production would require authentication, tenant authorization, database migrations, server-side paging and operational controls.
