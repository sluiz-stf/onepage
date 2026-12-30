import { renderHook, act, waitFor } from '@testing-library/react';
import { useDashboard } from '../useDashboard';
import { vi } from 'vitest';

// Mock the analytics service
vi.mock('../../services/analytics', () => ({
  fetchDashboardAnalytics: vi.fn(),
}));

import { fetchDashboardAnalytics } from '../../services/analytics';

const sampleResponse = {
  horasTotais: 200,
  pfTotais: 40,
  horasPorPf: 5,
  taxaRetrabalho: 8,
  produtividadePorEtapa: [{ etapa: 'Desenvolvimento', horas: 120 }],
  metasEtapas: [{ etapa: 'Desenvolvimento', meta: 150 }],
  horasPorPfEtapa: [{ etapa: 'Desenvolvimento', horasPorPf: 5 }],
  adocaoSai: [{ etapa: 'Desenvolvimento', adocaoSai: 85 }],
  distribuicaoHorasPorEtapa: [{ etapa: 'Desenvolvimento', horas: 120 }],
  itensDetalhados: [],
};

describe('useDashboard Hook', () => {
  it('has initial state', () => {
    const { result } = renderHook(() => useDashboard());
    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe('');
  });

  it('fetchData updates state on success', async () => {
    (fetchDashboardAnalytics as any).mockResolvedValue(sampleResponse);

    const { result } = renderHook(() => useDashboard());

    act(() => {
      result.current.fetchData({ cliente: 'demo' });
    });

    expect(result.current.loading).toBe(true);

    // Wait for state update
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toEqual(sampleResponse);
    expect(result.current.error).toBe('');
    expect(result.current.loading).toBe(false);
  });

  it('fetchData updates state on error', async () => {
    const errorMessage = 'Network Error';
    (fetchDashboardAnalytics as any).mockRejectedValue({
      message: errorMessage,
    });

    const { result } = renderHook(() => useDashboard());

    act(() => {
      result.current.fetchData({ cliente: 'demo' });
    });

    expect(result.current.loading).toBe(true);

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe(errorMessage);
    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
  });
});
