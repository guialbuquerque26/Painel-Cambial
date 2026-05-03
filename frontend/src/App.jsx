import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import Navbar from './components/Navbar';
import TickerBar from './components/TickerBar';
import MarketAccordion from './components/MarketAccordion';
import TradeSwap from './components/TradeSwap';
import './App.css';

function App() {
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedRow, setExpandedRow] = useState(null);
  const [activeTab, setActiveTab] = useState('mercados');

  useEffect(() => {
    const fetchMarkets = async () => {
      try {
        const response = await axios.get('/cotacoes_ativas');
        if (response.data.status === 'success') {
          setMarkets(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMarkets();
    const intervalId = setInterval(fetchMarkets, 30000);
    return () => clearInterval(intervalId);
  }, []);

  const cleanName = (name) => {
    return name.split('/')[0];
  };

  const filteredMarkets = markets.filter(m => 
    cleanName(m.nome).toLowerCase().includes(search.toLowerCase()) || 
    m.codigo.toLowerCase().includes(search.toLowerCase())
  );

  const toggleRow = (codigo) => {
    if (expandedRow === codigo) setExpandedRow(null);
    else setExpandedRow(codigo);
  };

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <TickerBar markets={markets} />

      <main className="main-content">
        {activeTab === 'mercados' && (
          <>
            <h1 className="market-header">Visão Geral de Ativos</h1>

            <div className="search-container">
              <Search size={16} color="var(--text-secondary)" />
              <input 
                type="text" 
                placeholder="Pesquisar Ativo" 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="market-table-container">
              <table className="market-table">
                <thead>
                  <tr>
                    <th>Ativo</th>
                    <th>Preço Atual</th>
                    <th>Variação 24h</th>
                    <th>Máxima 24h</th>
                    <th>Mínima 24h</th>
                    <th>Volume 24h</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7">
                        <div className="loading-container">Carregando mercados...</div>
                      </td>
                    </tr>
                  ) : filteredMarkets.map((m) => (
                    <React.Fragment key={m.codigo}>
                      <tr onClick={() => toggleRow(m.codigo)} className={expandedRow === m.codigo ? 'row-expanded' : ''}>
                        <td>
                          <div className="pair-info">
                            <div className="coin-avatar">
                              {m.codigo.substring(0, 2)}
                            </div>
                            <div>
                              <div className="pair-name">{m.codigo}</div>
                              <div className="pair-sub">{cleanName(m.nome)}</div>
                            </div>
                          </div>
                        </td>
                        <td className="price-col">R$ {m.valor.toFixed(4)}</td>
                        <td className={`change-col ${m.variacao_porcentagem >= 0 ? 'text-up' : 'text-down'}`}>
                          {m.variacao_porcentagem >= 0 ? '+' : ''}{m.variacao_porcentagem.toFixed(2)}%
                        </td>
                        <td>R$ {m.maxima.toFixed(4)}</td>
                        <td>R$ {m.minima.toFixed(4)}</td>
                        <td>{m.volume ? m.volume.toLocaleString() : 'N/A'}</td>
                        <td style={{ textAlign: 'right' }}>
                          {expandedRow === m.codigo ? <ChevronUp size={20} color="var(--text-secondary)" /> : <ChevronDown size={20} color="var(--text-secondary)" />}
                        </td>
                      </tr>
                      {expandedRow === m.codigo && (
                        <tr className="accordion-row">
                          <td colSpan="7">
                            <MarketAccordion market={m} />
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'trade' && (
          <TradeSwap markets={markets} />
        )}
      </main>
    </div>
  );
}

export default App;
