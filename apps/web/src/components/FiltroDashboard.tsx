import React from 'react';
import styles from './FiltroDashboard.module.css';

interface FiltroDashboardProps {
  filters: {
    cliente: string;
    periodo: string;
    projeto: string;
    sprint: string;
    operacao: string;
  };
  onChange: (filters: any) => void;
}

const FiltroDashboard: React.FC<FiltroDashboardProps> = ({
  filters,
  onChange,
}) => {
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.filtroContainer}>
      <div className="flex gap-4 flex-wrap">
        <div>
          <label htmlFor="cliente">Cliente</label>
          <select
            name="cliente"
            id="cliente"
            value={filters.cliente}
            onChange={handleInputChange}
            className="border p-1 rounded"
          >
            <option value="demo">Demonstração</option>
            <option value="local">Meus dados</option>
          </select>
        </div>
        <div>
          <label htmlFor="periodo">Período (dia)</label>
          <input
            type="date"
            title="Dia de criação (UTC)"
            id="periodo"
            name="periodo"
            value={filters.periodo}
            onChange={handleInputChange}
            className="border p-1 rounded"
          />
        </div>
        <div>
          <label htmlFor="projeto">Projeto</label>
          <input
            type="text"
            id="projeto"
            name="projeto"
            value={filters.projeto}
            onChange={handleInputChange}
            className="border p-1 rounded"
          />
        </div>
        <div>
          <label htmlFor="sprint">Sprint</label>
          <input
            type="text"
            id="sprint"
            name="sprint"
            value={filters.sprint}
            onChange={handleInputChange}
            className="border p-1 rounded"
          />
        </div>
        <div>
          <label htmlFor="operacao">Operação (etapa)</label>
          <input
            type="text"
            id="operacao"
            name="operacao"
            value={filters.operacao}
            onChange={handleInputChange}
            className="border p-1 rounded"
          />
        </div>
      </div>
    </div>
  );
};

export default FiltroDashboard;
