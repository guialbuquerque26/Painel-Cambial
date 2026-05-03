import React, { useState } from 'react';
import { ArrowDownUp } from 'lucide-react';

function TradeSwap({ markets }) {
  // Adicionar BRL como opção base
  const allAssets = [{ codigo: 'BRL', nome: 'Real Brasileiro', valor: 1 }, ...markets];

  const [fromAsset, setFromAsset] = useState('USD');
  const [toAsset, setToAsset] = useState('BRL');
  const [fromAmount, setFromAmount] = useState('');

  const fromData = allAssets.find(m => m.codigo === fromAsset) || allAssets[0];
  const toData = allAssets.find(m => m.codigo === toAsset) || allAssets[0];

  // Cálculo de taxa cruzada
  // Preço do ativo de origem em reais dividido pelo preço do ativo destino em reais
  const rate = fromData.valor / toData.valor;
  
  const toAmount = fromAmount ? (parseFloat(fromAmount) * rate).toFixed(6) : '';

  const handleSwapDirection = () => {
    setFromAsset(toAsset);
    setToAsset(fromAsset);
    setFromAmount(toAmount);
  };

  return (
    <div className="trade-view-container">
      <div className="trade-panel">
        <h2 style={{ marginBottom: '24px', color: 'var(--text-primary)', fontSize: '20px' }}>Swap Instantâneo</h2>
        
        <div className="trade-form">
          {/* Caixa DE (Origem) */}
          <div className="swap-box">
            <div className="swap-header">
              <label>De (Origem)</label>
              <span>Saldo: 0.00 {fromAsset}</span>
            </div>
            <div className="swap-input-row">
              <input 
                type="number" 
                value={fromAmount} 
                onChange={e => setFromAmount(e.target.value)} 
                placeholder="0.00" 
                className="swap-input" 
              />
              <select value={fromAsset} onChange={e => setFromAsset(e.target.value)} className="swap-select">
                {allAssets.map(m => (
                  <option key={m.codigo} value={m.codigo}>{m.codigo}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Botão de Inverter */}
          <div className="swap-divider">
            <button className="swap-invert-btn" onClick={handleSwapDirection}>
              <ArrowDownUp size={18} color="var(--text-primary)" />
            </button>
          </div>

          {/* Caixa PARA (Destino) */}
          <div className="swap-box">
            <div className="swap-header">
              <label>Para (Destino - Estimado)</label>
              <span>Saldo: 0.00 {toAsset}</span>
            </div>
            <div className="swap-input-row">
              <input 
                type="number" 
                value={toAmount} 
                disabled 
                placeholder="0.00" 
                className="swap-input disabled" 
              />
              <select value={toAsset} onChange={e => setToAsset(e.target.value)} className="swap-select">
                {allAssets.map(m => (
                  <option key={m.codigo} value={m.codigo}>{m.codigo}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="swap-rate-info">
            <span>Taxa de Conversão</span>
            <span>1 {fromAsset} = {rate.toFixed(6)} {toAsset}</span>
          </div>

          <button 
            className="swap-submit-btn" 
            onClick={() => alert(`Ordem de Swap de ${fromAmount} ${fromAsset} para ${toAsset} registrada.`)}
            disabled={!fromAmount || parseFloat(fromAmount) <= 0}
          >
            Confirmar Swap
          </button>
        </div>
      </div>
    </div>
  );
}

export default TradeSwap;
