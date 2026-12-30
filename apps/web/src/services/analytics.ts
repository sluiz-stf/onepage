export type Filters = {
  cliente: string;
  projeto: string;
  sprint: string;
  operacao: string;
  periodo: string;
};
export const fetchDashboardAnalytics = async ({
  cliente,
  ...params
}: Filters) => {
  const r = await fetch('/analytics/kpis?' + new URLSearchParams(params), {
    headers: { 'X-Client-Key': cliente },
  });
  if (!r.ok) throw new Error('Não foi possível consultar o painel.');
  return r.json();
};
