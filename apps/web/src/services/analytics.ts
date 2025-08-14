import axios from 'axios';

// Em uma aplicação real, a chave do cliente deve ser gerenciada com segurança
const clientKey = 'SUA_CHAVE_DE_CLIENTE';

export const fetchDashboardAnalytics = async (filters: any) => {
  const response = await axios.get('/analytics/kpis', {
    headers: { 'X-Client-Key': clientKey },
    params: filters
  });
  return response.data;
};
