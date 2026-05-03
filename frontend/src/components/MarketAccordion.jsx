import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ChartComponent from './ChartComponent';

function MarketAccordion({ market }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`/atualizar?base=${market.codigo}&destino=BRL&periodo=30`);
        if (response.data.status === 'success') {
          setData({ stats: response.data.data, chart: response.data.data.ultimos_dias });
        }
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [market.codigo]);

  if (loading) return <div className="accordion-content loading">Carregando mercado...</div>;
  if (!data) return <div className="accordion-content">Falha ao carregar dados.</div>;

  const isUp = data.stats.variação >= 0;

  return (
    <div className="accordion-content">
      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Média 30d</span>
          <span className="kpi-val">R$ {data.stats.média.toFixed(4)}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Volatilidade</span>
          <span className="kpi-val">{data.stats.volatilidade.toFixed(2)}%</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Tendência (30d)</span>
          <span className={`kpi-val ${data.stats.tendencia === 'alta' ? 'text-up' : 'text-down'}`}>
            {data.stats.tendencia.toUpperCase()}
          </span>
        </div>
      </div>
      
      <div className="accordion-chart" style={{ height: 250, width: '100%' }}>
        <ChartComponent data={data.chart} isUp={isUp} />
      </div>
    </div>
  );
}

export default MarketAccordion;
