<div align="center">
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg?logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/FastAPI-005571?logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License MIT">
</div>

<br />

<div align="center">
  <h1 align="center">📈 Painel Cambial</h1>
  <p align="center">
    Um dashboard financeiro de alta performance para monitoramento de câmbio, criptomoedas e cálculo de swap em tempo real.
    <br />
    <br />
    <a href="#-recursos">Recursos</a>
    ·
    <a href="#-tecnologias">Tecnologias</a>
    ·
    <a href="#-iniciando-o-projeto">Iniciando o Projeto</a>
    ·
    <a href="#-endpoints-da-api">API</a>
  </p>
</div>

---

## 🚀 Visão Geral

O **Painel Cambial** é uma Single Page Application (SPA) voltada para o mercado financeiro. Ele fornece uma visão unificada de mais de 50 pares de ativos globais, consumindo dados em tempo real. O sistema também inclui uma engine de conversão avançada (**Cross-Rate Swap Calculator**) que permite simulações de troca direta entre quaisquer moedas globais, calculando a paridade de forma invisível.

Com uma arquitetura otimizada, o backend em **FastAPI** processa requisições assíncronas e serve o binário de produção do **React** na mesma porta, eliminando problemas de CORS e facilitando o deployment.

---

## ✨ Recursos

- **⚡ Monitoramento Dinâmico:** Busca automática de cotações (`*-BRL`) com cache inteligente no servidor e polling em background a cada 30 segundos.
- **💹 Gráficos Profissionais (TradingView):** Integração com `lightweight-charts` para renderização de gráficos de Área super responsivos com 30 dias de histórico.
- **💱 Algoritmo de Cross-Rate Swap:** Permite trocar USD por BTC diretamente. O motor matemático utiliza o preço BRL subjacente de cada ativo para encontrar a taxa cruzada exata instantaneamente.
- **🎨 Modern Dark Mode:** Design System construído com *Glassmorphism*, fundos de alto contraste e heurísticas de *Fitts's Law* para garantir legibilidade e conforto visual ("Premium Exchange Feel").
- **🚀 Infraestrutura Unificada:** Frontend e Backend servidos por um único container/processo Uvicorn.

---

## 💻 Tecnologias

### Backend

- **[FastAPI](https://fastapi.tiangolo.com/):** Framework web assíncrono e ultra-rápido.
- **[HTTPX](https://www.python-httpx.org/):** Cliente HTTP totalmente assíncrono para consumo da AwesomeAPI.
- **[Uvicorn](https://www.uvicorn.org/):** Servidor ASGI de alta performance.

### Frontend

- **[React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/):** UI reativa com build ultrarrápido.
- **[Lightweight Charts](https://tradingview.github.io/lightweight-charts/):** Biblioteca oficial do TradingView para visualização financeira.
- **[Lucide React](https://lucide.dev/):** Ícones vetoriais consistentes.
- **Vanilla CSS:** Estilização modular via CSS Variables com foco em performance e customização.

---

## 🛠️ Iniciando o Projeto

Siga as instruções abaixo para rodar o projeto no seu ambiente local.

### 1. Pré-requisitos

- Python 3.10 ou superior
- Node.js 18 ou superior (apenas para ambiente de desenvolvimento/compilação)
- Gerenciador de pacotes NPM ou Yarn

### 2. Instalação do Backend

No diretório raiz do projeto, instale as dependências Python:

```bash
pip install fastapi uvicorn httpx aiohttp
```

### 3. Build do Frontend (Opcional)

> O repositório já deve conter a pasta `frontend/dist/` pré-compilada. Caso você tenha alterado algum arquivo `.jsx` ou `.css` no frontend, gere um novo build:

```bash
cd frontend
npm install
npm run build
cd ..
```

### 4. Executando a Aplicação

Inicie o servidor ASGI com o Uvicorn na raiz do projeto:

```bash
uvicorn app:app --reload --port 8888
```

O painel estará disponível em: **[http://localhost:8888](http://localhost:8888)**

---

## 📡 Endpoints da API

A documentação interativa (Swagger UI) do backend pode ser acessada através de `http://localhost:8888/docs` ao rodar o servidor, contendo:

| Método | Rota                                            | Descrição                                                                                                     |
| ------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `GET` | `/cotacoes_ativas`                            | Retorna o snapshot atual em tempo real de todas as 50+ moedas suportadas.                                       |
| `GET` | `/atualizar?base={X}&destino={Y}&periodo={Z}` | Retorna dados históricos, cálculos de média, tendência e volatilidade de um ativo para os últimos 30 dias. |
| `GET` | `/`                                           | Serve a aplicação SPA estática (React build).                                                                |

---

## 📂 Estrutura do Projeto

```text
painel-cambial/
├── app.py                      # Instância principal do FastAPI e Lógica de Negócios
├── README.md                   # Documentação
└── frontend/                   # Aplicação SPA
    ├── package.json            # Dependências React/Vite
    ├── dist/                   # Artefatos compilados servidos pelo backend
    └── src/
        ├── App.jsx             # Orquestrador Global de Rotas
        ├── App.css             # Design Tokens (Modern Dark Palette)
        └── components/
            ├── ChartComponent.jsx  # Container do Lightweight Charts
            ├── MarketAccordion.jsx # Painel expansível com KPIs (Média/Volatilidade)
            ├── Navbar.jsx          # Navegação superior com Glassmorphism
            ├── TickerBar.jsx       # Ticker de Maiores Altas/Baixas
            └── TradeSwap.jsx       # Calculadora de Cross-Rate
```

---

## 🤝 Contribuindo

Contribuições são extremamente bem-vindas. Se você tem alguma ideia para melhorar este painel, faça um fork do repositório e crie um Pull Request. Você também pode simplesmente abrir uma issue com a tag "enhancement".

1. Faça um Fork do Projeto
2. Crie sua Feature Branch (`git checkout -b feature/NovaFuncionalidade`)
3. Faça o Commit das suas Mudanças (`git commit -m 'feat: adicionando X'`)
4. Faça o Push para a Branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request
