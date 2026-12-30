import React from 'react';
import { render } from '@testing-library/react';
import DonutChart from '../DonutChart';

const sampleData = [
  { etapa: 'Análise', horas: 40 },
  { etapa: 'Desenvolvimento', horas: 60 },
];

describe('DonutChart Component', () => {
  it('renders an svg donut chart with correct number of circles', () => {
    const { container, getByText } = render(<DonutChart data={sampleData} />);
    // Check heading
    expect(getByText(/Distribuição de Horas por Etapa/i)).toBeInTheDocument();
    // The svg contains 1 background circle and one circle per data item
    const circles = container.querySelectorAll('circle');
    // 1 background circle + 2 data circles = 3
    expect(circles.length).toBe(3);
  });
});
