import React from 'react';

function TickerBar({ markets }) {
  const topMovers = [...markets]
    .sort((a, b) => Math.abs(b.variacao_porcentagem) - Math.abs(a.variacao_porcentagem))
    .slice(0, 5);

  return (
    <div className="ticker-bar">
      {topMovers.map((m, i) => (
        <div className="ticker-item" key={i}>
          <span className="ticker-pair">{m.codigo}</span>
          <span className={m.variacao_porcentagem >= 0 ? 'text-up' : 'text-down'}>
            R$ {m.valor.toFixed(4)}
          </span>
          <span className={m.variacao_porcentagem >= 0 ? 'text-up' : 'text-down'}>
            {m.variacao_porcentagem >= 0 ? '+' : ''}{m.variacao_porcentagem.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  );
}

export default TickerBar;
