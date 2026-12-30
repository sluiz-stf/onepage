import React, { useEffect, useState } from 'react';
import { useDashboard } from '../hooks/useDashboard';
import FiltroDashboard from '../components/FiltroDashboard';
import KpiCard from '../components/KpiCard';
import BarChart from '../components/BarChart';
import ComboChart from '../components/ComboChart';
import DonutChart from '../components/DonutChart';
import DataTable from '../components/DataTable';
const initial = {
  cliente: 'demo',
  projeto: '',
  periodo: '',
  sprint: '',
  operacao: '',
};
export default function Dashboard() {
  const [filters, setFilters] = useState(initial);
  const { data, loading, error, fetchData } = useDashboard();
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    void fetchData(filters);
  }, [filters, fetchData]);
  async function upload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = '';
    const form = new FormData();
    form.append('file', file);
    setBusy(true);
    setNotice('');
    try {
      const r = await fetch('/ingest/csv', {
        method: 'POST',
        headers: { 'X-Client-Key': 'local' },
        body: form,
      });
      if (!r.ok) throw new Error((await r.json()).message);
      setFilters({ ...initial, cliente: 'local' });
      setNotice('Importação concluída em Meus dados.');
    } catch (e: any) {
      setNotice('Importação recusada. ' + e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <header>
        <nav>
          <strong>
            <i>◩</i> OnePage
          </strong>
          <span>Indicadores de entrega</span>
          <small>● &nbsp; Ambiente local</small>
        </nav>
      </header>
      <main>
        <section className="title">
          <div>
            <small>
              {filters.cliente === 'demo'
                ? 'DEMONSTRAÇÃO · DADOS SINTÉTICOS'
                : 'MEUS DADOS · CSV'}
            </small>
            <h1>Visão de entrega</h1>
          </div>
          <aside>
            <a href="/exemplo.csv" download>
              Baixar modelo
            </a>
            <label className="upload">
              {busy ? 'Importando…' : '↑  Importar CSV'}
              <input
                aria-label="Importar CSV"
                type="file"
                accept=".csv"
                disabled={busy}
                onChange={upload}
              />
            </label>
          </aside>
        </section>
        {notice && <p role="status">{notice}</p>}
        <details>
          <summary>Como importar e interpretar os dados</summary>
          <p>
            Use o modelo em UTF-8, com vírgulas, até 2 MB e 2.000 registros.
            Tempo Gasto em segundos. Reimportar atualiza as chaves existentes e
            mantém as demais. Use apenas dados fictícios. No modo demo, os dados
            são descartados ao encerrar.
          </p>
          <p>
            PF significa pontos de função. Retrabalho inclui as horas das
            tarefas do tipo Defeito ou com o rótulo Debito_Tecnico. O filtro de
            operação pesquisa a etapa.
          </p>
        </details>
        <section className="filter">
          <FiltroDashboard filters={filters} onChange={setFilters} />
          <button
            onClick={() => setFilters({ ...initial, cliente: filters.cliente })}
          >
            Limpar filtros
          </button>
        </section>
        {loading && <p role="status">Carregando…</p>}
        {error && <p role="alert">{error}</p>}
        {data &&
          !loading &&
          (data.itensDetalhados.length === 0 ? (
            <section className="panel">
              Nenhum item encontrado. Importe um CSV ou revise os filtros.
            </section>
          ) : (
            <>
              <section className="metrics">
                <KpiCard
                  titulo="Horas totais"
                  valor={data.horasTotais}
                  tooltip="Horas registradas"
                />
                <KpiCard
                  titulo="PF totais"
                  valor={data.pfTotais}
                  tooltip="Pontos de função"
                />
                <KpiCard
                  titulo="Horas/PF"
                  valor={data.horasPorPf ?? '—'}
                  tooltip="Horas totais por ponto de função"
                />
                <KpiCard
                  titulo="Taxa de retrabalho"
                  valor={data.taxaRetrabalho + '%'}
                  tooltip="Percentual das horas dedicadas a retrabalho"
                />
              </section>
              <section className="charts">
                <BarChart
                  data={data.produtividadePorEtapa}
                  metas={data.metasEtapas}
                />
                <DonutChart data={data.distribuicaoHorasPorEtapa} />
                <ComboChart
                  dadosBarras={data.horasPorPfEtapa}
                  dadosLinha={data.adocaoSai}
                />
              </section>
              <section className="panel">
                <h3>Itens de trabalho · {data.itensDetalhados.length}</h3>
                <DataTable
                  key={JSON.stringify(filters)}
                  data={data.itensDetalhados}
                />
              </section>
            </>
          ))}
      </main>
    </>
  );
}
