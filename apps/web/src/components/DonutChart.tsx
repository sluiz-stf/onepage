import React from 'react';
import styles from './DonutChart.module.css';

interface DonutChartProps {
  data: { etapa: string; horas: number }[];
}

const DonutChart: React.FC<DonutChartProps> = ({ data }) => {
  const totalHoras = data.reduce((acc, curr) => acc + curr.horas, 0);

  return (
    <div className={styles.donutChartContainer}>
      <h3 className="text-lg font-semibold">Distribuição de Horas por Etapa</h3>
      <div className="mt-4 flex justify-center items-center">
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <circle cx="18" cy="18" r="15.9155" fill="transparent" stroke="#eee" strokeWidth="3"></circle>
            {data.map((item, index) => {
              const percentual = totalHoras ? (item.horas / totalHoras) * 100 : 0;
              // Cores de exemplo para as etapas
              const cores = ['#f00', '#0f0', '#00f', '#ff0', '#0ff'];
              return (
                <circle
                  key={index}
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="transparent"
                  stroke={cores[index % cores.length]}
                  strokeWidth="3"
                  strokeDasharray={`${percentual} ${100 - percentual}`}
                  strokeDashoffset={index * 10}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};

export default DonutChart;
