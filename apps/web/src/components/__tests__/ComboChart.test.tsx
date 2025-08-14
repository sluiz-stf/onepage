import React from 'react';
import { render, screen } from '@testing-library/react';
import ComboChart from '../ComboChart';

const sampleBarras = [{ etapa: 'Desenvolvimento', horasPorPf: 4.5 }];
const sampleLinha = [{ etapa: 'Desenvolvimento', adocaoSai: 75.25 }];

describe('ComboChart Component', () => {
  it('renders chart with provided dadosBarras and dadosLinha', () => {
    render(<ComboChart dadosBarras={sampleBarras} dadosLinha={sampleLinha} />);
    expect(screen.getByText(/Produtividade x Adoção SAI/i)).toBeInTheDocument();
    expect(screen.getByText(/Desenvolvimento/i)).toBeInTheDocument();
    // Check the horasPorPf text
    expect(screen.getByText(/4.50 h\/PF/i)).toBeInTheDocument();
    // Check the adoption percentage
    expect(screen.getByText(/Adoção: 75.25%/i)).toBeInTheDocument();
  });
});
