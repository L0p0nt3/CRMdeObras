// ============================================================
// UI — toast, modal, header/breadcrumb e componentes reutilizáveis
// ============================================================

// ----- ÍCONES (SVG reutilizados em vários lugares) -----
const ICON_CLOSE = `<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`;
const ICON_PLUS  = `<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>`;

// ----- TOAST -----
function toast(msg, type='green') {
  const colors = {
    green: 'background:#14532d;color:#4ade80;border:1px solid rgba(34,197,94,0.3)',
    red:   'background:#450a0a;color:#f87171;border:1px solid rgba(239,68,68,0.3)',
    blue:  'background:#1e3a5f;color:#60a5fa;border:1px solid rgba(59,130,246,0.3)',
    orange:'background:#431407;color:#fb923c;border:1px solid rgba(249,115,22,0.3)',
  };
  const t = document.getElementById('toast');
  const ti = document.getElementById('toast-inner');
  ti.style.cssText = colors[type]||colors.green;
  ti.textContent = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3000);
}

// ----- MODAL -----
function openModal(html, large=false) {
  const box = document.getElementById('modal-box');
  box.className = 'modal-box' + (large?' modal-box-lg':'');
  document.getElementById('modal-content').innerHTML = html;
  document.getElementById('modal').classList.remove('hidden');
}
function closeModal() {
  document.getElementById('modal').classList.add('hidden');
  document.getElementById('modal-content').innerHTML = '';
}
function handleModalOverlayClick(e) {
  if (e.target.id === 'modal') closeModal();
}

// Cabeçalho padrão de modal: título (+ subtítulo opcional) e botão de fechar.
function modalHeader(title, subtitle = '') {
  return `
      <div class="flex items-center justify-between mb-5">
        <div>
          <div class="section-title">${title}</div>
          ${subtitle ? `<div style="font-size:12px;color:#6b7280;margin-top:2px">${subtitle}</div>` : ''}
        </div>
        <button onclick="closeModal()" class="text-gray-500 hover:text-white">${ICON_CLOSE}</button>
      </div>`;
}

// ----- HEADER / BREADCRUMB -----
function setBreadcrumb(html) {
  document.getElementById('breadcrumb').innerHTML = html;
}
function setHeaderActions(html) {
  document.getElementById('header-actions').innerHTML = html;
}

// Botão "+ Novo X" usado no header de cada página.
function pageActionButton(label, onclick) {
  return `<button class="btn-primary" onclick="${onclick}">${ICON_PLUS}${label}</button>`;
}

// Banner de alerta de unidades inativas (manutenção em aberto). Retorna ''
// quando não há inativas. Duas variantes:
//   detalhado: lista cada maquinário afetado (Dashboard)
//   compacto:  resumo em uma linha (página Maquinários)
function bannerInativas({ detalhado = false, marginBottom = false } = {}) {
  const total = getTotalInativas();
  if (total === 0) return '';
  const afetados = state.maquinarios.filter(m => getInativas(m.id) > 0);
  const wrapStyle = `background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:10px;padding:12px 16px${marginBottom ? ';margin-bottom:12px' : ''}`;
  const verBtn = (extra) => `<button onclick="navigate('manutencoes')" style="font-size:12px;color:#f97316;background:none;border:none;cursor:pointer;${extra}">Ver manutenções →</button>`;

  if (detalhado) {
    const lista = afetados
      .map(m => `<span class="inline-flex items-center gap-1"><strong>${esc(m.nome)}</strong>: ${getInativas(m.id)} un. inativa(s)</span>`)
      .join(' &nbsp;·&nbsp; ');
    return `<div style="${wrapStyle}" class="flex items-start gap-3">
      <span style="font-size:18px;line-height:1.2">⚠️</span>
      <div>
        <div style="color:#f87171;font-size:13px;font-weight:600;margin-bottom:4px">${total} unidade(s) fora de operação — manutenção em aberto</div>
        <div style="color:#9ca3af;font-size:12px">${lista}</div>
        ${verBtn('margin-top:8px;padding:0')}
      </div>
    </div>`;
  }

  return `<div style="${wrapStyle}" class="flex items-center gap-3">
    <span style="font-size:18px">⚠️</span>
    <span style="color:#f87171;font-size:13px"><strong>${total} unidade(s)</strong> fora de operação em ${afetados.length} maquinário(s). Veja o histórico de manutenção.</span>
    ${verBtn('margin-left:auto')}
  </div>`;
}

// <thead> padrão das tabelas. `cols` é uma lista de { label, pad, align?, style? }.
// O <tr> e o sufixo de classes (text-xs/uppercase/etc.) são iguais em toda tabela.
function tableHead(cols) {
  const ths = cols.map(c => {
    const style = c.style ? ` style="${c.style}"` : '';
    return `<th class="${c.pad} text-${c.align||'left'} text-xs text-gray-500 font-semibold uppercase tracking-wider"${style}>${c.label}</th>`;
  }).join('');
  return `<thead>
            <tr style="background:#0d1117;border-bottom:1px solid #1f2937">${ths}</tr>
          </thead>`;
}
