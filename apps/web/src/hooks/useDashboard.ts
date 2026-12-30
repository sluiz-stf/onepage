import { useState, useRef, useCallback } from 'react';
import { fetchDashboardAnalytics, type Filters } from '../services/analytics';
export const useDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const current = useRef(0);
  const fetchData = useCallback(async (filters: Filters) => {
    const id = ++current.current;
    setLoading(true);
    setError('');
    try {
      const next = await fetchDashboardAnalytics(filters);
      if (id === current.current) setData(next);
    } catch (e: any) {
      if (id === current.current) {
        setData(null);
        setError(e.message || 'Erro ao carregar os dados');
      }
    } finally {
      if (id === current.current) setLoading(false);
    }
  }, []);
  return { data, loading, error, fetchData };
};
