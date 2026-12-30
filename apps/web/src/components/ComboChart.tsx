import React from 'react';
export default function ComboChart({
  dadosBarras,
  dadosLinha,
}: {
  dadosBarras: { etapa: string; horasPorPf: number }[];
  dadosLinha: { etapa: string; adocaoSai: number }[];
}) {
  return (
    <article>
      <h3>
        {dadosLinha.length
          ? 'Produtividade x Adoção SAI'
          : 'Esforço por ponto de função'}
      </h3>
      {!dadosBarras.length && <p>Sem pontos de função.</p>}
      {dadosBarras.map(({ etapa, horasPorPf }) => {
        const linha = dadosLinha.find((d) => d.etapa === etapa);
        return (
          <div className="ratio" key={etapa}>
            <span>{etapa}</span>
            <strong>{horasPorPf.toFixed(2)} h/PF</strong>
            {linha && <span>Adoção: {linha.adocaoSai.toFixed(2)}%</span>}
          </div>
        );
      })}
    </article>
  );
}
