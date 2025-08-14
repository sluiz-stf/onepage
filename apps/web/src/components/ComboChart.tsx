import React from 'react';
import styles from './ComboChart.module.css';

interface ComboChartProps {
  dadosBarras: { etapa: string; horasPorPf: number }[];
  dadosLinha: { etapa: string; adocaoSai: number }[];
}

const ComboChart: React.FC<ComboChartProps> = ({ dadosBarras, dadosLinha }) => {
  return (
    <div className={styles.comboChartContainer}>
      <h3 className="text-lg font-semibold">Produtividade x Adoção SAI</h3>
      <div className="mt-4">
        {dadosBarras.map((item, index) => {
          const linha = dadosLinha.find(d => d.etapa === item.etapa);
          return (
            <div key={index} className="mb-4">
              <div className="flex justify-between">
                <span>{item.etapa}</span>
                <span>{item.horasPorPf.toFixed(2)} h/PF</span>
              </div>
              <div className="relative h-4 bg-green-200 rounded mb-1">
                <div
                  className="absolute h-4 bg-green-500 rounded"
                  style={{ width: `${Math.min(100, item.horasPorPf * 10)}%` }}
                ></div>
              </div>
              <div className="text-right text-sm text-gray-600">
                Adoção: {linha ? linha.adocaoSai.toFixed(2) : '0.00'}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ComboChart;
