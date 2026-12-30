import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FiltroDashboard from '../FiltroDashboard';

const defaultFilters = {
  cliente: 'demo',
  periodo: '',
  projeto: '',
  sprint: '',
  operacao: '',
};

describe('FiltroDashboard Component', () => {
  it('renders with default filters', () => {
    render(<FiltroDashboard filters={defaultFilters} onChange={vi.fn()} />);
    expect(screen.getByLabelText(/cliente/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/período/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/projeto/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/sprint/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/operação/i)).toBeInTheDocument();
  });

  it('calls onChange when an input value changes', () => {
    const handleChange = vi.fn();
    render(
      <FiltroDashboard filters={defaultFilters} onChange={handleChange} />,
    );

    const inputProjeto = screen.getByLabelText(/projeto/i);
    fireEvent.change(inputProjeto, {
      target: { value: 'Projeto X', name: 'projeto' },
    });
    expect(handleChange).toHaveBeenCalledWith({
      ...defaultFilters,
      projeto: 'Projeto X',
    });
  });
});
