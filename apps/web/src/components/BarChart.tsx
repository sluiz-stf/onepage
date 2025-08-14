import React from 'react';
import styles from './BarChart.module.css';

interface BarChartProps {
  data: { etapa: string; horas: number }[];
  metas: { etapa: string; meta: number }[];
}

const BarChart: React.FC<BarChartProps> = ({ data, metas }) => {
  return (
    <div className={styles.barChartContainer}>
      <h3 className="text-lg font-semibold">Produtividade por Etapa</h3>
      <div className="mt-4">
        {data.map((item, index) => {
          const metaItem = metas.find(m => m.etapa === item.etapa);
          const percentual = metaItem ? Math.min(100, (item.horas / metaItem.meta) * 100) : 0;
          return (
            <div key={index} className="mb-2">
              <div className="flex justify-between">
                <span>{item.etapa}</span>
                <span>{item.horas}h</span>
              </div>
              <div className="relative h-4 bg-gray-200 rounded">
                <div
                  className="absolute h-4 bg-blue-500 rounded"
                  style={{ width: `${percentual}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BarChart;
