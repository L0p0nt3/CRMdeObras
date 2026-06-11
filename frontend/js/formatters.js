// ============================================================
// FORMATTERS — formatação de datas, moeda e badges de status
// ============================================================

// Escapa texto livre antes de injetar via innerHTML (evita quebra de
// atributos e injeção de HTML quando o valor tem aspas, < ou >).
const HTML_ESCAPES = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' };
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => HTML_ESCAPES[c]);
}

function fDate(s) {
  if (!s) return '—';
  const [y,m,d] = s.split('-');
  return `${d}/${m}/${y}`;
}
function fMoney(v) {
  return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v||0);
}
function statusBadge(s) {
  const map = {
    'Em andamento': 'background:rgba(59,130,246,0.15);color:#60a5fa;border:1px solid rgba(59,130,246,0.25)',
    'Planejada':    'background:rgba(156,163,175,0.15);color:#9ca3af;border:1px solid rgba(156,163,175,0.25)',
    'Pausada':      'background:rgba(234,179,8,0.15);color:#facc15;border:1px solid rgba(234,179,8,0.25)',
    'Finalizada':   'background:rgba(34,197,94,0.15);color:#4ade80;border:1px solid rgba(34,197,94,0.25)',
    'Cancelada':    'background:rgba(239,68,68,0.15);color:#f87171;border:1px solid rgba(239,68,68,0.25)',
    'Em uso':       'background:rgba(249,115,22,0.15);color:#fb923c;border:1px solid rgba(249,115,22,0.25)',
    'Finalizado':   'background:rgba(34,197,94,0.15);color:#4ade80;border:1px solid rgba(34,197,94,0.25)',
    'Disponível':       'background:rgba(34,197,94,0.15);color:#4ade80;border:1px solid rgba(34,197,94,0.25)',
    'Indisponível':     'background:rgba(239,68,68,0.15);color:#f87171;border:1px solid rgba(239,68,68,0.25)',
    'Aberta':           'background:rgba(156,163,175,0.15);color:#9ca3af;border:1px solid rgba(156,163,175,0.25)',
    'Em análise':       'background:rgba(234,179,8,0.15);color:#facc15;border:1px solid rgba(234,179,8,0.25)',
    'Em execução':      'background:rgba(249,115,22,0.15);color:#fb923c;border:1px solid rgba(249,115,22,0.25)',
    'Aguardando peça':  'background:rgba(168,85,247,0.15);color:#c084fc;border:1px solid rgba(168,85,247,0.25)',
    'Corretiva':        'background:rgba(239,68,68,0.12);color:#f87171;border:1px solid rgba(239,68,68,0.2)',
    'Preventiva':       'background:rgba(59,130,246,0.12);color:#60a5fa;border:1px solid rgba(59,130,246,0.2)',
    'Emergencial':      'background:rgba(239,68,68,0.2);color:#fca5a5;border:1px solid rgba(239,68,68,0.3)',
    'Revisão programada':'background:rgba(168,85,247,0.12);color:#c084fc;border:1px solid rgba(168,85,247,0.2)',
  };
  const style = map[s] || 'background:rgba(107,114,128,0.15);color:#9ca3af;border:1px solid rgba(107,114,128,0.25)';
  return `<span class="badge" style="${style}">${s}</span>`;
}
