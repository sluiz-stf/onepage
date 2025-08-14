import React, { useState, useEffect } from 'react';
import FiltroDashboard from '../components/FiltroDashboard';
import KpiCard from '../components/KpiCard';
import BarChart from '../components/BarChart';
import ComboChart from '../components/ComboChart';
import DonutChart from '../components/DonutChart';
import DataTable from '../components/DataTable';
import { useDashboard } from '../hooks/useDashboard';

const Dashboard: React.FC = () => {
  const [filters, setFilters] = useState({
    cliente: 'PROCEMPA',
    periodo: '',
    projeto: '',
    sprint: '',
    operacao: ''
  });

  const { data, loading, error, fetchData } = useDashboard();

  useEffect(() => {
    fetchData(filters);
  }, [filters]);

  return (
    <div className="container mx-auto p-4">
      <FiltroDashboard onChange={setFilters} filters={filters} />
      {loading && <div>Carregando...</div>}
      {error && <div className="text-red-500">{error}</div>}
      {data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-4">
            <KpiCard titulo="Horas Totais" valor={data.horasTotais} tooltip="Soma total das horas registradas." />
            <KpiCard titulo="PF Totais" valor={data.pfTotais} tooltip="Total de Pontos de Função." />
            <KpiCard titulo="Horas/PF" valor={data.horasPorPf} tooltip="Média de horas por ponto de função." />
            <KpiCard titulo="Taxa de Retrabalho" valor={`${data.taxaRetrabalho}%`} tooltip="Percentual de retrabalho calculado." />
          </div>

          <div className="my-4">
            <BarChart data={data.produtividadePorEtapa} metas={data.metasEtapas} />
          </div>

          <div className="my-4">
            <ComboChart dadosBarras={data.horasPorPfEtapa} dadosLinha={data.adocaoSai} />
          </div>

          <div className="my-4">
            <DonutChart data={data.distribuicaoHorasPorEtapa} />
          </div>

          <div className="my-4">
            <DataTable data={data.itensDetalhados} />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;