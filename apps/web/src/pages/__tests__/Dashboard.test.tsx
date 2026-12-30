import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import Dashboard from '../Dashboard';
import { vi } from 'vitest';
import * as useDashboardHook from '../../hooks/useDashboard';

const sampleData = {
  horasTotais: 100,
  pfTotais: 20,
  horasPorPf: 5,
  taxaRetrabalho: 10,
  produtividadePorEtapa: [{ etapa: 'Análise', horas: 40 }],
  metasEtapas: [{ etapa: 'Análise', meta: 50 }],
  horasPorPfEtapa: [{ etapa: 'Análise', horasPorPf: 5 }],
  adocaoSai: [{ etapa: 'Análise', adocaoSai: 80 }],
  distribuicaoHorasPorEtapa: [{ etapa: 'Análise', horas: 40 }],
  itensDetalhados: [
    {
      chave: 'ID-1',
      resumo: 'Item de teste',
      responsavel: 'Fulano',
      tipo: 'Bug',
      rotulos: ['QA_'],
      sprint: 'Sprint 1',
      tempoGasto: 3600,
      pf: 2,
      etapa: 'Testes',
      retrabalho: true,
      links: ['http://exemplo.com'],
    },
  ],
};

describe('Dashboard Page', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the FiltroDashboard component', () => {
    vi.spyOn(useDashboardHook, 'useDashboard').mockReturnValue({
      data: null,
      loading: false,
      error: '',
      fetchData: vi.fn(),
    });

    render(<Dashboard />);
    // The FiltroDashboard component has a select with label "Cliente"
    expect(screen.getByLabelText(/cliente/i)).toBeInTheDocument();
  });

  it('displays loading state', () => {
    vi.spyOn(useDashboardHook, 'useDashboard').mockReturnValue({
      data: null,
      loading: true,
      error: '',
      fetchData: vi.fn(),
    });

    render(<Dashboard />);
    expect(screen.getByText(/carregando/i)).toBeInTheDocument();
  });

  it('displays error state', () => {
    const errorMessage = 'Erro ao carregar os dados';
    vi.spyOn(useDashboardHook, 'useDashboard').mockReturnValue({
      data: null,
      loading: false,
      error: errorMessage,
      fetchData: vi.fn(),
    });

    render(<Dashboard />);
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it('renders dashboard data when available', async () => {
    const fetchDataMock = vi.fn();
    vi.spyOn(useDashboardHook, 'useDashboard').mockReturnValue({
      data: sampleData,
      loading: false,
      error: '',
      fetchData: fetchDataMock,
    });

    render(<Dashboard />);

    // Check that KPI cards are rendered
    expect(screen.getByText(/Horas Totais/i)).toBeInTheDocument();
    expect(screen.getByText(/PF Totais/i)).toBeInTheDocument();
    expect(screen.getByText(/Horas\/PF/i)).toBeInTheDocument();
    expect(screen.getByText(/Taxa de Retrabalho/i)).toBeInTheDocument();

    // Check that one of the charts is rendered by its heading
    expect(screen.getByText(/^Horas por etapa$/i)).toBeInTheDocument();
    expect(screen.getByText(/Produtividade x Adoção SAI/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Distribuição de Horas por Etapa/i),
    ).toBeInTheDocument();

    // Check that DataTable renders header
    expect(screen.getByRole('columnheader', {name: 'Chave'})).toBeInTheDocument();
  });
});
