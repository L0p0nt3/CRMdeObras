# AntiGravity — CRM Obras & Máquinas (Frontend)

Aplicação **100% client-side** para gestão de maquinários, obras e manutenções.
Originalmente era um único arquivo `crm.html` — agora está separada por linguagem
(HTML / CSS / JS) e modularizada por domínio.

## Como rodar

Na **raiz do projeto** (`Obras/`, um nível acima desta pasta):

```
npm run dev
```

Sobe um servidor de desenvolvimento estático e abre o navegador em
`http://localhost:5173`. Não precisa de `npm install` — o servidor
(`scripts/dev-server.mjs`) é Node puro, sem dependências. Para trocar a porta:
`PORT=3000 npm run dev`. Para não abrir o navegador: `NO_OPEN=1 npm run dev`.

> Alternativa sem npm: como é tudo estático, você também pode abrir
> [`index.html`](index.html) direto no navegador, ou servir esta pasta com
> `python -m http.server 8000`.

## Estrutura

```
frontend/
├── index.html          # Markup (sidebar, header, modal, toast) — apenas HTML
├── css/
│   └── styles.css       # Todo o CSS extraído do <style> (tema dark + componentes)
└── js/
    ├── config.js        # Constantes de domínio (TIPOS_*, STATUS_*) e dados iniciais (INITIAL)
    ├── persistence.js   # loadState / saveState / resetState (localStorage)
    ├── state.js         # Estado em memória + variáveis de UI (filtros, página atual)
    ├── helpers.js       # Cálculos derivados (getEmUso, getInativas, getDisponivel...)
    ├── formatters.js    # fDate, fMoney, statusBadge
    ├── ui.js            # toast, modal, breadcrumb / header actions
    ├── navigation.js    # navigate, render, renderSidebarStats
    ├── dashboard.js     # Página Dashboard
    ├── maquinarios.js   # Página Maquinários + modais + CRUD
    ├── obras.js         # Página Obras + modais + CRUD
    ├── obra-detalhe.js  # Detalhe da obra + alocação de máquinas
    ├── manutencoes.js   # Página Manutenção + histórico por máquina + CRUD
    └── main.js          # Ponto de entrada (chama render())
```

## Detalhes técnicos

- **Tailwind CSS** continua via CDN (classes utilitárias no HTML).
- Os scripts são carregados como **scripts clássicos** (não ES Modules), na ordem de
  dependência definida no final do `index.html`. Isso mantém as funções no escopo
  global, necessário porque o HTML usa handlers inline (ex.: `onclick="navigate(...)"`).
  A ordem importa apenas para o código executado no carregamento
  (`config` → `persistence` → `state` → ... → `main`).
- **Persistência:** todos os dados ficam em `localStorage` sob a chave `crm_ag_state`.
  **Não há backend** — nenhuma API/servidor. Por isso não existe pasta `backend/`.

## Convenções de código

Para manter o padrão ao editar, reutilize os helpers já existentes em vez de repetir markup:

- **`esc(valor)`** (`formatters.js`) — **sempre** envolva texto livre do usuário (nome,
  descrição, cliente, etc.) antes de injetá-lo via template literal, tanto em conteúdo
  quanto em `value="..."`. Evita quebra de atributos e injeção de HTML.
- **`modalHeader(titulo, subtitulo?)`** (`ui.js`) — cabeçalho padrão de modal com botão de fechar.
- **`pageActionButton(label, onclick)`** (`ui.js`) — botão laranja "+ Novo X" do header das páginas.
- **`ICON_CLOSE` / `ICON_PLUS`** (`ui.js`) — SVGs reutilizados (não cole o SVG inline de novo).
- **`bannerInativas({ detalhado, marginBottom })`** (`ui.js`) — banner de alerta de unidades
  inativas; `detalhado: true` lista cada maquinário (Dashboard), padrão é o resumo compacto.
- **`tableHead(cols)`** (`ui.js`) — gera o `<thead>` padrão das tabelas a partir de uma lista
  de `{ label, pad, align?, style? }`, evitando repetir o `<tr>` e as classes longas em cada `<th>`.
- **`getTotalEmUso()` / `getTotalDisponivel()` / `getTotalInativas()` / `getTotalUnidades()`**
  (`helpers.js`) — totais agregados da frota; prefira-os a `state.maquinarios.reduce(...)`.

## E o backend?

A aplicação não possui código de servidor para separar; tudo roda no navegador com
`localStorage`. Se no futuro quiser persistir em banco de dados / multiusuário, o
caminho natural é criar uma pasta `backend/` com uma API (REST/GraphQL) e substituir
as chamadas de `persistence.js` por `fetch` para essa API.
