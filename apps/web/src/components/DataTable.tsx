import React, { useState } from 'react';
import styles from './DataTable.module.css';

interface DataTableProps {
  data: {
    chave: string;
    resumo: string;
    responsavel: string;
    tipo: string;
    rotulos: string[];
    sprint: string;
    tempoGasto: number;
    pf: number;
    etapa: string;
    retrabalho: boolean;
    links: string[];
  }[];
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  const indexLast = currentPage * itemsPerPage;
  const indexFirst = indexLast - itemsPerPage;
  const currentItems = data.slice(indexFirst, indexLast);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className={styles.tableContainer}>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th>Chave</th>
            <th>Resumo</th>
            <th>Responsável</th>
            <th>Tipo</th>
            <th>Rótulos</th>
            <th>Sprint</th>
            <th>Horas (h)</th>
            <th>PF</th>
            <th>Etapa</th>
            <th>Retrabalho</th>
            <th>Links</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {currentItems.map((item, index) => (
            <tr key={index}>
              <td>{item.chave}</td>
              <td>{item.resumo}</td>
              <td>{item.responsavel}</td>
              <td>{item.tipo}</td>
              <td>{item.rotulos.join(', ')}</td>
              <td>{item.sprint}</td>
              <td>{item.tempoGasto.toFixed(2)}</td>
              <td>{item.pf}</td>
              <td>{item.etapa}</td>
              <td>{item.retrabalho ? 'Sim' : 'Não'}</td>
              <td>{item.links.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-between items-center mt-4">
        <button
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Anterior
        </button>
        <span>
          Página {currentPage} de {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Próxima
        </button>
      </div>
    </div>
  );
};

export default DataTable;
