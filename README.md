# Projeto Web NASA

Aplicação web full-stack que coleta, armazena e exibe dados astronômicos fornecidos pelas APIs públicas da NASA (**NeoWs**, **Exoplanet Archive** e **DONKI**). Os dados são extraídos por scripts ETL, armazenados em um banco SQLite e servidos por uma API REST em FastAPI para um front-end interativo em React.

## Funcionalidades

* **Home:** resumo geral com a quantidade total e o registro mais recente de asteroides, exoplanetas e tempestades solares.
* **Asteroides:** busca por nome, filtro por data de aproximação, tabela paginada e gráfico de barras com o diâmetro máximo.
* **Exoplanetas:** filtros por nome, estrela-mãe e ano de descoberta, tabela paginada e gráfico de linha com a quantidade de descobertas por ano.
* **Tempestades Solares:** filtro por classe e intervalo de datas, tabela paginada e gráfico de barras por classe principal.

## Tecnologias

**Back-end e ETL**
* Python 3.14
* FastAPI
* Uvicorn
* SQLAlchemy
* SQLite
* requests
* python-dotenv

**Front-end**
* React
* Vite
* RSuite
* Recharts

## Estrutura do Projeto

```text
projeto-web-nasa/
├── backend-projetoWebNasa/
│   ├── banco_de_dados.py
│   ├── main.py
│   ├── models.py
│   └── requirements.txt
├── frontend-projetoWebNasa/
│   ├── src/
│   │   ├── paginas/
│   │   │   ├── Asteroides.jsx
│   │   │   ├── Exoplanetas.jsx
│   │   │   └── Tempestades.jsx
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
├── scripts_etl/
│   ├── asteroides/
│   │   └── radar_asteroides.py
│   ├── exoplanetas/
│   │   └── arquivo_exoplanetas.py
│   └── tempestades_solares/
│       └── clima_espacial.py
└── .gitignore
```

## Endpoints da API

* `GET /asteroides` — lista todos os asteroides ordenados por data de aproximação.
* `GET /planetas` — lista todos os exoplanetas ordenados por ano de descoberta.
* `GET /planetas/{nome_planeta}` — busca um exoplaneta específico pelo nome.
* `GET /tempestades_solares` — lista todas as tempestades solares ordenadas por data de início.

## Como rodar localmente

1. **Clone o repositório** e entre na pasta do projeto:

```bash
git clone [https://github.com/joaozinvls011/projeto-web-nasa.git](https://github.com/joaozinvls011/projeto-web-nasa.git)
cd projeto-web-nasa
```

2. **Configure a chave da NASA:** crie um arquivo `.env` na raiz do projeto com a sua chave obtida no portal de APIs da NASA:

```env
NASA_API_KEY=sua_chave_aqui
```

3. **Instale as dependências e suba o back-end:**

```bash
cd backend-projetoWebNasa
pip install -r requirements.txt
uvicorn main:app --reload
```

A API ficará disponível em `http://localhost:8000` e a documentação interativa em `http://localhost:8000/docs`.

4. **Popule o banco de dados:** em outro terminal, a partir da raiz do projeto, execute os três scripts dentro de `scripts_etl` (`radar_asteroides.py`, `arquivo_exoplanetas.py` e `clima_espacial.py`).

5. **Instale as dependências e suba o front-end:**

```bash
cd frontend-projetoWebNasa
npm install
npm run dev
```
