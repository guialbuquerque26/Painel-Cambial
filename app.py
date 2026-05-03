from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
import httpx
import time
import os
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_PARES_CACHE = None
_PARES_LAST_FETCH = 0

async def obter_pares_brl():
    global _PARES_CACHE, _PARES_LAST_FETCH
    now = time.time()
    if _PARES_CACHE is None or now - _PARES_LAST_FETCH > 3600:
        try:
            async with httpx.AsyncClient() as client:
                r = await client.get('https://economia.awesomeapi.com.br/json/available')
                if r.status_code == 200:
                    data = r.json()
                    _PARES_CACHE = [k for k in data.keys() if k.endswith('-BRL') and k != 'BRL-BRL']
                    _PARES_LAST_FETCH = now
        except Exception as e:
            print("Erro ao buscar moedas disponíveis:", e)
            if _PARES_CACHE is None:
                _PARES_CACHE = ['USD-BRL', 'EUR-BRL', 'BTC-BRL']
    return _PARES_CACHE

@app.get("/cotacoes_ativas")
async def cotacoes_ativas():
    timestamp = int(time.time())
    pares = await obter_pares_brl()
    todas_moedas = ",".join(pares)
    url = f"https://economia.awesomeapi.com.br/last/{todas_moedas}"
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(url)
            response.raise_for_status()
            dados = response.json()
            
        cotacoes_lista = []
        for chave, info in dados.items():
            cotacoes_lista.append({
                'codigo': info['code'],
                'codigo_destino': info['codein'],
                'nome': info['name'],
                'valor': float(info['bid']),
                'variacao_porcentagem': float(info['pctChange']),
                'variacao_absoluta': float(info['varBid']),
                'maxima': float(info['high']),
                'minima': float(info['low']),
                'volume': float(info.get('ask', 0)) * 1000,
                'timestamp': info['timestamp']
            })
            
        return {
            'status': 'success',
            'data': cotacoes_lista,
            'timestamp': timestamp
        }
    except Exception as e:
        print(f"Erro na rota /cotacoes_ativas: {e}")
        return {
            'status': 'error',
            'message': str(e),
            'timestamp': timestamp
        }

@app.get("/atualizar")
async def atualizar(base: str = 'USD', destino: str = 'BRL', periodo: int = 7):
    timestamp = int(time.time())
    
    if periodo not in [1, 7, 15, 30, 60, 90]:
        return {
            'status': 'error',
            'message': 'Período inválido. Use 1, 7, 15, 30, 60 ou 90 dias.',
            'timestamp': timestamp
        }
    
    if base == destino:
        return {
            'status': 'error',
            'message': 'As moedas de origem e destino devem ser diferentes',
            'timestamp': timestamp
        }
    
    par_moeda = f"{base}-{destino}"
    
    if periodo == 1:
        url = f"https://economia.awesomeapi.com.br/json/{par_moeda}/12"
    else:
        url = f"https://economia.awesomeapi.com.br/json/daily/{par_moeda}/{periodo}"
        
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(url)
            response.raise_for_status()
            dados_originais = response.json()
            
        if not isinstance(dados_originais, list) or len(dados_originais) == 0:
            return {
                'status': 'error',
                'message': 'Dados não encontrados'
            }
            
        # Ordenar do mais antigo pro mais novo (Lightweight charts prefere cronológico)
        # AwesomeAPI retorna do mais novo pro mais antigo. Então usamos reverse=False pra inverter dps?
        # A AwesomeAPI retorna o item 0 como o mais recente.
        dados_ordenados = sorted(dados_originais, key=lambda x: int(x['timestamp']), reverse=False)
        valores = [float(item['bid']) for item in dados_ordenados]
        
        ultimos_dias = []
        for cotacao in dados_ordenados:
            ts = int(cotacao['timestamp'])
            if periodo == 1:
                # Time format for intraday in lightweight charts is timestamp in seconds
                data_str = ts
            else:
                data_str = datetime.fromtimestamp(ts).strftime('%Y-%m-%d')
                
            ultimos_dias.append({
                'time': data_str,
                'value': float(cotacao['bid']),
                'open': float(cotacao.get('ask', cotacao['bid'])), # Emulating open
                'high': float(cotacao['high']),
                'low': float(cotacao['low']),
                'close': float(cotacao['bid'])
            })
            
        # Estatísticas (o item mais recente na lista ordenada cronologicamente é o último)
        volatilidade = ((max(valores) - min(valores)) / min(valores) * 100) if min(valores) > 0 else 0
        
        return {
            'status': 'success',
            'data': {
                'média': sum(valores) / len(valores),
                'máxima': max(valores),
                'mínima': min(valores),
                'variação': float(dados_originais[0]['pctChange']), # Originais [0] é o atual
                'ultimos_dias': ultimos_dias,
                'tendencia': 'alta' if valores[-1] > valores[0] else 'baixa',
                'volatilidade': volatilidade,
                'volume': abs(sum([float(item.get('varBid', 0)) for item in dados_originais])),
            },
            'timestamp': timestamp
        }
    except Exception as e:
        print(f"Erro em /atualizar: {e}")
        return {
            'status': 'error',
            'message': str(e),
            'timestamp': timestamp
        }

@app.get("/")
async def serve_frontend():
    index_path = os.path.join('frontend', 'dist', 'index.html')
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"status": "running", "message": "API online. Execute npm run build no frontend."}

# Monta o restante dos arquivos estáticos (CSS, JS)
if os.path.exists(os.path.join('frontend', 'dist')):
    app.mount("/", StaticFiles(directory="frontend/dist", html=True), name="static")

if __name__ == '__main__':
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8888, reload=True)