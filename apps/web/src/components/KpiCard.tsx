import React from 'react';
import styles from './KpiCard.module.css';

interface KpiCardProps {
  titulo: string;
  valor: number | string;
  tooltip: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ titulo, valor, tooltip }) => {
  return (
    <div className={`${styles.card} shadow rounded p-4 bg-white`}>
      <div className="flex justify-between items-center">
        <span className="font-semibold">{titulo}</span>
        <span className="text-xs text-gray-500" title={tooltip}>
          ?
        </span>
      </div>
      <div className="text-2xl font-bold mt-2">{valor}</div>
    </div>
  );
};

export default KpiCard;
