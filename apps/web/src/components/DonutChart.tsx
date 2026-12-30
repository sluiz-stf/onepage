import React from 'react';
const colors = ['#147e73', '#e5a13b', '#5380ca', '#a18ac9', '#9aaeb6'];
export default function DonutChart({
  data,
}: {
  data: { etapa: string; horas: number }[];
}) {
  const total = data.reduce((s, x) => s + x.horas, 0);
  let offset = 0;
  return (
    <article>
      <h3>Distribuição de Horas por Etapa</h3>
      <div className="ring">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <circle
            cx="20"
            cy="20"
            r="16"
            fill="none"
            stroke="#eee"
            strokeWidth="5"
          />
          {data.map(({ etapa, horas }, i) => {
            const percent = total ? (horas / total) * 100 : 0;
            const start = offset;
            offset += percent;
            return (
              <circle
                key={etapa}
                cx="20"
                cy="20"
                r="16"
                pathLength="100"
                fill="none"
                stroke={colors[i % 5]}
                strokeWidth="5"
                strokeDasharray={percent + ' ' + (100 - percent)}
                strokeDashoffset={-start}
                transform="rotate(-90 20 20)"
              />
            );
          })}
        </svg>
        <div>
          {data.map(({ etapa, horas }, i) => (
            <p key={etapa}>
              <b style={{ color: colors[i % 5] }}>●</b> {etapa}{' '}
              <strong>{total ? Math.round((100 * horas) / total) : 0}%</strong>
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
