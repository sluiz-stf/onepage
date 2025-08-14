import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DataTable from '../DataTable';

// Generate sample data with 11 items to test pagination
const generateData = () => {
  return Array.from({ length: 11 }, (_, i) => ({
    chave: `ID-${i + 1}`,
    resumo: `Resumo ${i + 1}`,
    responsavel: `Responsável ${i + 1}`,
    tipo: 'Tarefa',
    rotulos: ['QA_'],
    sprint: `Sprint ${Math.ceil((i + 1) / 5)}`,
    tempoGasto: 3600,
    pf: 2,
    etapa: 'Testes',
    retrabalho: i % 2 === 0,
    links: [`http://exemplo.com/${i + 1}`]
  }));
};

describe('DataTable Component', () => {
  it('renders correct number of rows per page and pagination controls work', () => {
    const data = generateData();
    render(<DataTable data={data} />);

    // Should display 10 rows on first page
    const rows = screen.getAllByRole('row');
    // Table header is also a row, so rows count should be 11 (1 header + 10 data rows)
    expect(rows.length).toBe(11);

    // Verify pagination text
    expect(screen.getByText(/página 1 de 2/i)).toBeInTheDocument();

    // Click on Próxima button
    const nextButton = screen.getByText(/próxima/i);
    fireEvent.click(nextButton);
    
    // After clicking next, the table should show the remaining 1 data row plus header
    const updatedRows = screen.getAllByRole('row');
    expect(updatedRows.length).toBe(2);
    expect(screen.getByText(/página 2 de 2/i)).toBeInTheDocument();
  });
});
