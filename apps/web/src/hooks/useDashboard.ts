import { useState } from 'react';
import { fetchDashboardAnalytics } from '../services/analytics';

export const useDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchData = async (filters: any) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchDashboardAnalytics(filters);
      setData(response);
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar os dados');
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchData };
};
