import React from 'react';
import { render, screen } from '@testing-library/react';
import BarChart from '../BarChart';

const sampleData = [{ etapa: 'Análise', horas: 40 }];
const sampleMetas = [{ etapa: 'Análise', meta: 50 }];

describe('BarChart Component', () => {
  it('renders chart with provided data and metas', () => {
    render(<BarChart data={sampleData} metas={sampleMetas} />);
    expect(screen.getByText(/Produtividade por Etapa/i)).toBeInTheDocument();
    // Check that the stage label and hours are rendered
    expect(screen.getByText(/Análise/i)).toBeInTheDocument();
    expect(screen.getByText(/40h/i)).toBeInTheDocument();
  });
});
