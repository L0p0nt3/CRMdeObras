// ============================================================
// NAVIGATION — roteamento entre páginas e render do shell
// ============================================================
function navigate(page, obraId) {
  currentPage = page;
  if (obraId !== undefined) currentObraId = obraId;
  obraFilter = 'Todas';
  render();
}

function render() {
  // Nav highlight
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('nav-active');
    const nav = btn.getAttribute('data-nav');
    if (nav === currentPage || (currentPage === 'obra-detail' && nav === 'obras')) {
      btn.classList.add('nav-active');
    }
  });
  // Badge de manutenções abertas no nav
  const abertas = (state.manutencoes||[]).filter(m => STATUS_MANU_ABERTOS.includes(m.status)).length;
  const lbl = document.getElementById('nav-manu-label');
  if (lbl) lbl.innerHTML = abertas > 0
    ? `Manutenção <span style="background:#ef4444;color:#fff;border-radius:10px;padding:1px 7px;font-size:10px;font-weight:700;margin-left:4px">${abertas}</span>`
    : 'Manutenção';

  // Sidebar stats
  renderSidebarStats();

  // Page
  const content = document.getElementById('content');
  content.className = 'flex-1 overflow-y-auto p-6 fade-in';
  void content.offsetWidth; // trigger reflow for animation

  switch(currentPage) {
    case 'dashboard':   renderDashboard(); break;
    case 'maquinarios': renderMaquinarios(); break;
    case 'obras':       renderObras(); break;
    case 'obra-detail': renderObraDetalhe(); break;
    case 'manutencoes': renderManutencoes(); break;
    default:            renderDashboard();
  }
}

function renderSidebarStats() {
  const ativas     = state.obras.filter(o => o.status === 'Em andamento').length;
  const totalEmUso = getTotalEmUso();
  const totalDisp  = getTotalDisponivel();
  const totalInativas = getTotalInativas();
  const inativasLine = totalInativas > 0
    ? `<div class="flex justify-between text-xs"><span style="color:#f87171">⚠ Inativas/quebradas</span><span style="color:#f87171;font-weight:700">${totalInativas}</span></div>`
    : '';
  document.getElementById('sidebar-stats').innerHTML = `
    <div class="text-xs text-gray-600 font-medium uppercase tracking-wider mb-1">Resumo</div>
    <div class="flex justify-between text-xs"><span class="text-gray-500">Obras ativas</span><span class="text-blue-400 font-semibold">${ativas}</span></div>
    <div class="flex justify-between text-xs"><span class="text-gray-500">Máq. em uso</span><span class="text-orange-400 font-semibold">${totalEmUso}</span></div>
    <div class="flex justify-between text-xs"><span class="text-gray-500">Máq. disponíveis</span><span class="text-green-400 font-semibold">${totalDisp}</span></div>
    ${inativasLine}
  `;
}
