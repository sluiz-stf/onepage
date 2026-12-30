import React from 'react';
import { render, screen } from '@testing-library/react';
import KpiCard from '../KpiCard';

describe('KpiCard Component', () => {
  it('renders title, value and tooltip', () => {
    render(
      <KpiCard
        titulo="Horas Totais"
        valor={100}
        tooltip="Soma total das horas."
      />,
    );

    expect(screen.getByText(/Horas Totais/i)).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
    // Verify tooltip via title attribute on the '?' element
    const tooltipElement = screen.getByTitle(/Soma total das horas/i);
    expect(tooltipElement).toBeInTheDocument();
  });
});
