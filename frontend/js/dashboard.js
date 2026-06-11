// ============================================================
// DASHBOARD — visão geral (KPIs, disponibilidade, obras recentes)
// ============================================================
function renderDashboard() {
  setBreadcrumb('Dashboard');
  setHeaderActions('');

  const obrasAtivas      = state.obras.filter(o => o.status === 'Em andamento');
  const obrasFinalizadas = state.obras.filter(o => o.status === 'Finalizada');
  const totalEmUso       = getTotalEmUso();
  const totalDisp        = getTotalDisponivel();
  const totalMaquinas    = getTotalUnidades();
  const totalInativas    = getTotalInativas();

  // Alerta de máquinas com unidades quebradas
  const alertaInativas = bannerInativas({ detalhado: true });

  const maqCards = state.maquinarios.map(m => {
    const emUso   = getEmUso(m.id);
    const inativas = getInativas(m.id);
    const disp    = getDisponivel(m.id);
    const pct     = m.quantidade_total > 0 ? Math.round(((emUso + inativas) / m.quantidade_total) * 100) : 0;
    const color   = inativas > 0 ? '#ef4444' : pct >= 90 ? '#f97316' : '#22c55e';
    return `
      <div class="flex items-center gap-3 py-2">
        <div class="flex-1 min-w-0">
          <div class="flex justify-between items-center mb-1">
            <span class="text-xs text-gray-300 truncate font-medium">${esc(m.nome)}${inativas > 0 ? ` <span style="color:#f87171;font-size:10px">⚠ ${inativas} inativa</span>` : ''}</span>
            <span class="text-xs text-gray-500 ml-2 shrink-0">${emUso + inativas}/${m.quantidade_total}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%;background:${color}"></div>
          </div>
        </div>
        <div class="shrink-0">
          ${disp > 0 ? `<span class="text-xs text-green-400 font-semibold">${disp} disp.</span>` : `<span class="text-xs text-red-400 font-semibold">0 disp.</span>`}
        </div>
      </div>`;
  }).join('<hr class="divider">');

  const recentObras = [...state.obras]
    .sort((a,b) => (b.data_inicio||'').localeCompare(a.data_inicio||''))
    .slice(0,5)
    .map(o => {
      const maqEmUso = o.maquinas.filter(m => m.status === 'Em uso').reduce((s,m)=>s+m.quantidade,0);
      return `
        <div class="table-row flex items-center justify-between py-3 px-1 cursor-pointer" onclick="navigate('obra-detail',${o.id})">
          <div class="flex-1 min-w-0">
            <div class="text-sm font-medium text-gray-100 truncate">${esc(o.nome)}</div>
            <div class="text-xs text-gray-500">${esc(o.cliente)} · ${esc(o.cidade)}/${esc(o.estado)}</div>
          </div>
          <div class="flex items-center gap-3 ml-4 shrink-0">
            ${maqEmUso > 0 ? `<span class="text-xs text-orange-400">${maqEmUso} máq. em uso</span>` : ''}
            ${statusBadge(o.status)}
          </div>
        </div>`;
    }).join('');

  document.getElementById('content').innerHTML = `
    <div class="space-y-6 max-w-6xl">
      <!-- KPI Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="card">
          <div class="text-xs text-gray-500 mb-2 font-medium">Obras Ativas</div>
          <div class="text-3xl font-bold text-blue-400">${obrasAtivas.length}</div>
          <div class="text-xs text-gray-600 mt-1">${obrasFinalizadas.length} finalizadas</div>
        </div>
        <div class="card">
          <div class="text-xs text-gray-500 mb-2 font-medium">Máquinas em Uso</div>
          <div class="text-3xl font-bold text-orange-400">${totalEmUso}</div>
          <div class="text-xs text-gray-600 mt-1">de ${totalMaquinas} no total</div>
        </div>
        <div class="card">
          <div class="text-xs text-gray-500 mb-2 font-medium">Disponíveis</div>
          <div class="text-3xl font-bold text-green-400">${totalDisp}</div>
          <div class="text-xs text-gray-600 mt-1">${state.maquinarios.length} tipos cadastrados</div>
        </div>
        <div class="card" style="${totalInativas > 0 ? 'border-color:rgba(239,68,68,0.3)' : ''}">
          <div class="text-xs text-gray-500 mb-2 font-medium">Inativas / Quebradas</div>
          <div class="text-3xl font-bold" style="color:${totalInativas > 0 ? '#f87171' : '#6b7280'}">${totalInativas}</div>
          <div class="text-xs mt-1" style="color:${totalInativas > 0 ? '#f87171' : '#4b5563'}">${totalInativas > 0 ? 'requer atenção' : 'tudo operacional'}</div>
        </div>
      </div>

      <!-- Alerta de inativas -->
      ${alertaInativas}

      <!-- Grid: machine status + recent obras -->
      <div class="grid lg:grid-cols-2 gap-6">
        <!-- Machine Status -->
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <div class="section-title">Disponibilidade dos Maquinários</div>
            <button onclick="navigate('maquinarios')" class="text-xs text-orange-400 hover:text-orange-300">Ver todos →</button>
          </div>
          <div>${maqCards}</div>
        </div>

        <!-- Recent Obras -->
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <div class="section-title">Obras Recentes</div>
            <button onclick="navigate('obras')" class="text-xs text-orange-400 hover:text-orange-300">Ver todas →</button>
          </div>
          <div>${recentObras || '<div class="empty-state"><p>Nenhuma obra cadastrada.</p></div>'}</div>
        </div>
      </div>
    </div>
  `;
}
