// ============================================================
// STATE — estado em memória + variáveis de UI
// ============================================================
let state = loadState();
// migra saves antigos que não têm manutencoes/nextManId
if (!state.manutencoes) state.manutencoes = [];
if (!state._nextManId)  state._nextManId = 4;

let currentPage = 'dashboard';
let currentObraId = null;
let currentMaqId  = null;
let obraFilter = 'Todas';
let manuStatusFilter = 'Todas';
let manuMaqFilter    = 0;
