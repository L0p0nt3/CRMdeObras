// ============================================================
// MANUTENÇÃO — página geral, histórico por máquina e CRUD
// ============================================================

// ----- PÁGINA GERAL -----
function renderManutencoes() {
  setBreadcrumb('Manutenção');
  setHeaderActions(pageActionButton('Nova Manutenção', 'openModalNovaManutencao(0)'));

  const mans = state.manutencoes || [];
  const abertas  = mans.filter(m => STATUS_MANU_ABERTOS.includes(m.status));
  const concl    = mans.filter(m => m.status === 'Concluída');
  const custoTotal = mans.reduce((s,m) => s + (m.custo_pecas||0) + (m.custo_mao_obra||0), 0);
  const totalInativas = getTotalInativas();

  // Filtros
  const statusFilters = ['Todas','Em aberto','Concluída','Cancelada'];
  const filterBtns = statusFilters.map(f => {
    const active = manuStatusFilter === f;
    return `<button onclick="setManuFilter('${f}')" class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${active ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}">${f}</button>`;
  }).join('');

  const maqOpts = `<option value="0">Todos os maquinários</option>` +
    state.maquinarios.map(m => `<option value="${m.id}" ${manuMaqFilter===m.id?'selected':''}>${esc(m.nome)}</option>`).join('');

  // Filtragem
  let filtered = mans;
  if (manuMaqFilter > 0) filtered = filtered.filter(m => m.maquinario_id === manuMaqFilter);
  if (manuStatusFilter === 'Em aberto') filtered = filtered.filter(m => STATUS_MANU_ABERTOS.includes(m.status));
  else if (manuStatusFilter !== 'Todas') filtered = filtered.filter(m => m.status === manuStatusFilter);
  filtered = [...filtered].sort((a,b) => b.data_abertura.localeCompare(a.data_abertura));

  const rows = filtered.map(mn => {
    const maq = getMaq(mn.maquinario_id);
    const custo = (mn.custo_pecas||0) + (mn.custo_mao_obra||0);
    const isAberta = STATUS_MANU_ABERTOS.includes(mn.status);
    return `
      <tr class="table-row">
        <td class="py-3 pl-4 pr-3">
          <div class="font-medium text-gray-100 text-sm">${maq?esc(maq.nome):'—'}</div>
          <div class="text-xs text-gray-500">${maq?esc(maq.tipo):''}</div>
        </td>
        <td class="py-3 px-3">${statusBadge(mn.tipo)}</td>
        <td class="py-3 px-3">${statusBadge(mn.status)}</td>
        <td class="py-3 px-3">
          <div class="text-xs text-gray-300 font-medium">${mn.descricao_problema?esc(mn.descricao_problema):'—'}</div>
          ${mn.descricao_servico ? `<div class="text-xs text-gray-500 mt-0.5 italic">${esc(mn.descricao_servico.slice(0,80))}${mn.descricao_servico.length>80?'…':''}</div>` : ''}
        </td>
        <td class="py-3 px-3 text-xs text-gray-400">${fDate(mn.data_abertura)}</td>
        <td class="py-3 px-3 text-xs text-gray-400">${mn.data_conclusao ? fDate(mn.data_conclusao) : '—'}</td>
        <td class="py-3 px-3 text-xs text-gray-400 text-center">${mn.quantidade_afetada > 0 ? `<span style="color:#f87171;font-weight:600">${mn.quantidade_afetada}</span>` : '—'}</td>
        <td class="py-3 px-3 text-xs text-gray-300">${custo > 0 ? fMoney(custo) : '—'}</td>
        <td class="py-3 pl-2 pr-4">
          <div class="flex items-center gap-1.5">
            ${isAberta ? `<button class="btn-success" onclick="concluirManutencao(${mn.id})">✓ Concluir</button>` : ''}
            <button class="btn-edit" onclick="openModalEditarManutencao(${mn.id})">Editar</button>
            <button class="btn-danger" onclick="excluirManutencao(${mn.id})">Excluir</button>
          </div>
        </td>
      </tr>`;
  }).join('');

  document.getElementById('content').innerHTML = `
    <div class="max-w-7xl space-y-5">
      <!-- KPIs -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="card"><div class="text-xs text-gray-500 mb-1">Em Aberto</div><div class="text-2xl font-bold" style="color:${abertas.length>0?'#fb923c':'#6b7280'}">${abertas.length}</div></div>
        <div class="card"><div class="text-xs text-gray-500 mb-1">Concluídas</div><div class="text-2xl font-bold text-green-400">${concl.length}</div></div>
        <div class="card"><div class="text-xs text-gray-500 mb-1">Unidades Inativas</div><div class="text-2xl font-bold" style="color:${totalInativas>0?'#f87171':'#6b7280'}">${totalInativas}</div></div>
        <div class="card"><div class="text-xs text-gray-500 mb-1">Custo Total</div><div class="text-xl font-bold text-gray-200">${fMoney(custoTotal)}</div></div>
      </div>

      <!-- Filtros -->
      <div class="flex flex-wrap items-center gap-3">
        ${filterBtns}
        <select style="width:auto;padding:6px 12px;font-size:12px" onchange="setManuMaqFilter(parseInt(this.value))">${maqOpts}</select>
        <span class="text-xs text-gray-600">${filtered.length} registro(s)</span>
      </div>

      <!-- Tabela -->
      <div class="card p-0 overflow-hidden">
        <table class="w-full">
          ${tableHead([
            { label:'Maquinário',         pad:'py-2.5 pl-4 pr-3' },
            { label:'Tipo',               pad:'py-2.5 px-3' },
            { label:'Status',             pad:'py-2.5 px-3' },
            { label:'Problema / Serviço', pad:'py-2.5 px-3' },
            { label:'Abertura',           pad:'py-2.5 px-3' },
            { label:'Conclusão',          pad:'py-2.5 px-3' },
            { label:'Inativas',           pad:'py-2.5 px-3', align:'center', style:'color:#f87171' },
            { label:'Custo',              pad:'py-2.5 px-3' },
            { label:'Ações',              pad:'py-2.5 pl-2 pr-4' },
          ])}
          <tbody>${rows || `<tr><td colspan="9" class="py-12 text-center text-gray-600">Nenhuma manutenção encontrada.</td></tr>`}</tbody>
        </table>
      </div>
    </div>
  `;
}

function setManuFilter(f) { manuStatusFilter = f; renderManutencoes(); }
function setManuMaqFilter(id) { manuMaqFilter = id; renderManutencoes(); }

// ----- MODAL HISTÓRICO POR MÁQUINA -----
function openModalHistoricoMaquina(maqId) {
  currentMaqId = maqId;
  const maq = getMaq(maqId);
  if (!maq) return;
  const mans = (state.manutencoes||[]).filter(m => m.maquinario_id === maqId)
    .sort((a,b) => b.data_abertura.localeCompare(a.data_abertura));
  const inativas = getInativas(maqId);
  const abertas  = mans.filter(m => STATUS_MANU_ABERTOS.includes(m.status));
  const custoTotal = mans.reduce((s,m) => s+(m.custo_pecas||0)+(m.custo_mao_obra||0), 0);

  const alertaInativas = inativas > 0
    ? `<div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:10px 14px;margin-bottom:16px;display:flex;align-items:center;gap:8px">
        <span>⚠️</span><span style="color:#f87171;font-size:13px;font-weight:600">${inativas} unidade(s) fora de operação — manutenção em aberto</span>
      </div>`
    : '';

  const rows = mans.map(mn => {
    const custo = (mn.custo_pecas||0)+(mn.custo_mao_obra||0);
    const isAberta = STATUS_MANU_ABERTOS.includes(mn.status);
    return `<tr class="table-row">
      <td class="py-2.5 pl-3 pr-2">
        <div style="font-size:12px;color:#f3f4f6;font-weight:500">${mn.descricao_problema?esc(mn.descricao_problema):'—'}</div>
        ${mn.descricao_servico ? `<div style="font-size:11px;color:#6b7280;margin-top:2px;font-style:italic">${esc(mn.descricao_servico.slice(0,70))}${mn.descricao_servico.length>70?'…':''}</div>` : ''}
      </td>
      <td class="py-2.5 px-2">${statusBadge(mn.tipo)}</td>
      <td class="py-2.5 px-2">${statusBadge(mn.status)}</td>
      <td class="py-2.5 px-2" style="font-size:11px;color:#9ca3af">${fDate(mn.data_abertura)}</td>
      <td class="py-2.5 px-2" style="font-size:12px;color:#9ca3af">${custo > 0 ? fMoney(custo) : '—'}</td>
      <td class="py-2.5 pl-2 pr-3">
        <div style="display:flex;gap:6px">
          ${isAberta ? `<button class="btn-success" onclick="concluirManutencaoModal(${mn.id},${maqId})">✓</button>` : ''}
          <button class="btn-edit" onclick="closeModal();openModalEditarManutencao(${mn.id})">✏</button>
          <button class="btn-danger" onclick="excluirManutencaoModal(${mn.id},${maqId})">✕</button>
        </div>
      </td>
    </tr>`;
  }).join('');

  openModal(`
    <div class="p-5">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;gap:12px">
        <div>
          <div class="section-title">${esc(maq.nome)}</div>
          <div style="font-size:12px;color:#6b7280;margin-top:2px">${esc(maq.tipo)} · ${esc(maq.marca)} ${esc(maq.modelo)}</div>
        </div>
        <button onclick="closeModal()" class="text-gray-500 hover:text-white shrink-0">${ICON_CLOSE}</button>
      </div>

      <!-- Stats -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px">
        <div class="card" style="padding:12px;text-align:center">
          <div style="font-size:20px;font-weight:700;color:${inativas>0?'#f87171':'#6b7280'}">${inativas}</div>
          <div style="font-size:10px;color:#6b7280;margin-top:2px">Inativas agora</div>
        </div>
        <div class="card" style="padding:12px;text-align:center">
          <div style="font-size:20px;font-weight:700;color:${abertas.length>0?'#fb923c':'#6b7280'}">${abertas.length}</div>
          <div style="font-size:10px;color:#6b7280;margin-top:2px">Em aberto</div>
        </div>
        <div class="card" style="padding:12px;text-align:center">
          <div style="font-size:16px;font-weight:700;color:#d1d5db">${fMoney(custoTotal)}</div>
          <div style="font-size:10px;color:#6b7280;margin-top:2px">Custo total</div>
        </div>
      </div>

      ${alertaInativas}

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <div style="font-size:13px;font-weight:600;color:#f3f4f6">Histórico (${mans.length})</div>
        <button class="btn-primary" style="padding:6px 14px;font-size:12px" onclick="closeModal();openModalNovaManutencao(${maqId})">+ Nova Manutenção</button>
      </div>

      ${mans.length > 0 ? `
      <div style="border:1px solid #1f2937;border-radius:10px;overflow:hidden">
        <table style="width:100%">
          <thead><tr style="background:#0d1117;border-bottom:1px solid #1f2937">
            <th style="padding:8px 12px;text-align:left;font-size:10px;color:#6b7280;font-weight:600;text-transform:uppercase">Problema / Serviço</th>
            <th style="padding:8px 8px;font-size:10px;color:#6b7280;font-weight:600;text-transform:uppercase">Tipo</th>
            <th style="padding:8px 8px;font-size:10px;color:#6b7280;font-weight:600;text-transform:uppercase">Status</th>
            <th style="padding:8px 8px;font-size:10px;color:#6b7280;font-weight:600;text-transform:uppercase">Data</th>
            <th style="padding:8px 8px;font-size:10px;color:#6b7280;font-weight:600;text-transform:uppercase">Custo</th>
            <th style="padding:8px 8px;font-size:10px;color:#6b7280;font-weight:600;text-transform:uppercase">Ações</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>` : `<div class="empty-state" style="padding:32px"><p style="color:#4b5563;font-size:13px">Nenhuma manutenção registrada para este maquinário.</p>
        <button class="btn-primary" style="margin-top:12px" onclick="closeModal();openModalNovaManutencao(${maqId})">Registrar primeira manutenção</button></div>`}
    </div>
  `, true);
}

function concluirManutencaoModal(manId, maqId) {
  concluirManutencao(manId, false);
  openModalHistoricoMaquina(maqId);
}
function excluirManutencaoModal(manId, maqId) {
  excluirManutencao(manId, false);
  openModalHistoricoMaquina(maqId);
}

// ----- CRUD -----
function openModalNovaManutencao(maqId) {
  const maqOpts = state.maquinarios.map(m =>
    `<option value="${m.id}"${m.id===maqId?' selected':''}>${esc(m.nome)}</option>`
  ).join('');

  openModal(`
    <div class="p-6">
      ${modalHeader('Nova Manutenção')}
      <form onsubmit="salvarManutencao(event,0)" class="space-y-4">
        <div class="form-group">
          <div class="form-label">Maquinário *</div>
          <select name="maquinario_id" required onchange="atualizarDispManu(this)">${maqOpts}</select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Tipo *</div>
            <select name="tipo" required>${TIPOS_MANU.map(t=>`<option>${t}</option>`).join('')}</select>
          </div>
          <div class="form-group">
            <div class="form-label">Status *</div>
            <select name="status" required>${STATUS_MANU.map(s=>`<option>${s}</option>`).join('')}</select>
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">Problema / Motivo *</div>
          <input type="text" name="descricao_problema" placeholder="Descreva o problema ou motivo da manutenção" required>
        </div>
        <div class="form-group">
          <div class="form-label">O que foi / será feito</div>
          <textarea name="descricao_servico" rows="2" placeholder="Descreva detalhadamente o serviço realizado ou a realizar..."></textarea>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Data de Abertura</div>
            <input type="date" name="data_abertura" value="${today()}">
          </div>
          <div class="form-group">
            <div class="form-label">Data de Conclusão</div>
            <input type="date" name="data_conclusao">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Responsável</div>
            <input type="text" name="responsavel" placeholder="Nome do mecânico / responsável">
          </div>
          <div class="form-group">
            <div class="form-label">Oficina</div>
            <input type="text" name="oficina" placeholder="Nome da oficina">
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">Peças Utilizadas</div>
          <input type="text" name="pecas_utilizadas" placeholder="Ex: Filtro de óleo, Mangueira hidráulica...">
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div class="form-group">
            <div class="form-label">Custo Peças (R$)</div>
            <input type="number" name="custo_pecas" value="0" min="0" step="0.01">
          </div>
          <div class="form-group">
            <div class="form-label">Custo M.O. (R$)</div>
            <input type="number" name="custo_mao_obra" value="0" min="0" step="0.01">
          </div>
          <div class="form-group">
            <div class="form-label">Unidades afetadas</div>
            <input type="number" name="quantidade_afetada" id="inp-qtd-afetada" value="0" min="0" max="99">
            <div class="tooltip-text mt-1" id="disp-manu-hint"></div>
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">Horímetro da Máquina</div>
          <input type="number" name="horimetro" min="0" placeholder="0">
        </div>
        <div class="form-group">
          <div class="form-label">Observações</div>
          <textarea name="observacoes" rows="2" placeholder="Informações adicionais..."></textarea>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn-primary">Registrar Manutenção</button>
        </div>
      </form>
    </div>`, true);

  // Inicializa hint de disponível
  const sel = document.querySelector('[name="maquinario_id"]');
  if (sel) atualizarDispManu(sel);
}

function atualizarDispManu(sel) {
  const maqId = parseInt(sel.value);
  const disp = getDisponivel(maqId);
  const hint = document.getElementById('disp-manu-hint');
  const inp  = document.getElementById('inp-qtd-afetada');
  if (hint) hint.textContent = `Disponíveis agora: ${disp}`;
  if (inp)  inp.max = maqId > 0 ? disp : 99;
}

function openModalEditarManutencao(manId) {
  const mn = getMan(manId);
  if (!mn) return;
  const maq = getMaq(mn.maquinario_id);
  openModal(`
    <div class="p-6">
      ${modalHeader('Editar Manutenção', maq ? esc(maq.nome) : '')}
      <form onsubmit="salvarManutencao(event,${manId})" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Tipo *</div>
            <select name="tipo" required>${TIPOS_MANU.map(t=>`<option${t===mn.tipo?' selected':''}>${t}</option>`).join('')}</select>
          </div>
          <div class="form-group">
            <div class="form-label">Status *</div>
            <select name="status" required>${STATUS_MANU.map(s=>`<option${s===mn.status?' selected':''}>${s}</option>`).join('')}</select>
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">Problema / Motivo *</div>
          <input type="text" name="descricao_problema" value="${esc(mn.descricao_problema)}" required>
        </div>
        <div class="form-group">
          <div class="form-label">O que foi / será feito</div>
          <textarea name="descricao_servico" rows="3">${esc(mn.descricao_servico)}</textarea>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Data de Abertura</div>
            <input type="date" name="data_abertura" value="${mn.data_abertura||''}">
          </div>
          <div class="form-group">
            <div class="form-label">Data de Conclusão</div>
            <input type="date" name="data_conclusao" value="${mn.data_conclusao||''}">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Responsável</div>
            <input type="text" name="responsavel" value="${esc(mn.responsavel)}">
          </div>
          <div class="form-group">
            <div class="form-label">Oficina</div>
            <input type="text" name="oficina" value="${esc(mn.oficina)}">
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">Peças Utilizadas</div>
          <input type="text" name="pecas_utilizadas" value="${esc(mn.pecas_utilizadas)}">
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div class="form-group">
            <div class="form-label">Custo Peças (R$)</div>
            <input type="number" name="custo_pecas" value="${mn.custo_pecas||0}" min="0" step="0.01">
          </div>
          <div class="form-group">
            <div class="form-label">Custo M.O. (R$)</div>
            <input type="number" name="custo_mao_obra" value="${mn.custo_mao_obra||0}" min="0" step="0.01">
          </div>
          <div class="form-group">
            <div class="form-label">Unidades afetadas</div>
            <input type="number" name="quantidade_afetada" value="${mn.quantidade_afetada||0}" min="0" max="99">
          </div>
        </div>
        <div class="form-group">
          <div class="form-label">Horímetro da Máquina</div>
          <input type="number" name="horimetro" value="${mn.horimetro||''}" min="0">
        </div>
        <div class="form-group">
          <div class="form-label">Observações</div>
          <textarea name="observacoes" rows="2">${esc(mn.observacoes)}</textarea>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn-primary">Salvar Alterações</button>
        </div>
      </form>
    </div>`, true);
}

function salvarManutencao(e, manId) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const novoStatus = fd.get('status');
  const qtdAfetada = parseInt(fd.get('quantidade_afetada'))||0;

  if (manId > 0) {
    // Edição
    const mn = getMan(manId);
    if (!mn) return;
    const maqId = mn.maquinario_id;
    // Validação de disponível apenas se aumentou afetadas e não está concluída
    const oldAberta = STATUS_MANU_ABERTOS.includes(mn.status);
    const newAberta = STATUS_MANU_ABERTOS.includes(novoStatus);
    if (newAberta && qtdAfetada > mn.quantidade_afetada) {
      const extra = qtdAfetada - (oldAberta ? mn.quantidade_afetada : 0);
      const disp  = getDisponivel(maqId);
      if (extra > disp) { toast(`Disponível insuficiente. Há apenas ${disp} unidade(s) disponível.`, 'red'); return; }
    }
    mn.tipo               = fd.get('tipo');
    mn.status             = novoStatus;
    mn.descricao_problema = fd.get('descricao_problema').trim();
    mn.descricao_servico  = fd.get('descricao_servico').trim();
    mn.data_abertura      = fd.get('data_abertura');
    mn.data_conclusao     = fd.get('data_conclusao');
    mn.responsavel        = fd.get('responsavel').trim();
    mn.oficina            = fd.get('oficina').trim();
    mn.pecas_utilizadas   = fd.get('pecas_utilizadas').trim();
    mn.custo_pecas        = parseFloat(fd.get('custo_pecas'))||0;
    mn.custo_mao_obra     = parseFloat(fd.get('custo_mao_obra'))||0;
    mn.quantidade_afetada = qtdAfetada;
    mn.horimetro          = parseInt(fd.get('horimetro'))||0;
    mn.observacoes        = fd.get('observacoes').trim();
    toast('Manutenção atualizada.', 'green');
  } else {
    // Criação
    const maqId = parseInt(fd.get('maquinario_id'));
    if (!maqId) { toast('Selecione um maquinário.', 'red'); return; }
    if (STATUS_MANU_ABERTOS.includes(novoStatus) && qtdAfetada > 0) {
      const disp = getDisponivel(maqId);
      if (qtdAfetada > disp) { toast(`Unidades afetadas (${qtdAfetada}) excedem as disponíveis (${disp}).`, 'red'); return; }
    }
    if (!state.manutencoes) state.manutencoes = [];
    state.manutencoes.push({
      id: state._nextManId++,
      maquinario_id: maqId,
      tipo: fd.get('tipo'),
      status: novoStatus,
      descricao_problema: fd.get('descricao_problema').trim(),
      descricao_servico:  fd.get('descricao_servico').trim(),
      data_abertura:      fd.get('data_abertura'),
      data_conclusao:     fd.get('data_conclusao'),
      responsavel:        fd.get('responsavel').trim(),
      oficina:            fd.get('oficina').trim(),
      pecas_utilizadas:   fd.get('pecas_utilizadas').trim(),
      custo_pecas:        parseFloat(fd.get('custo_pecas'))||0,
      custo_mao_obra:     parseFloat(fd.get('custo_mao_obra'))||0,
      quantidade_afetada: qtdAfetada,
      horimetro:          parseInt(fd.get('horimetro'))||0,
      observacoes:        fd.get('observacoes').trim(),
    });
    toast('Manutenção registrada.', 'green');
  }
  saveState(); closeModal(); render();
}

function concluirManutencao(manId, rerender=true) {
  const mn = getMan(manId);
  if (!mn) return;
  if (!confirm(`Marcar manutenção como Concluída?\n\n"${mn.descricao_problema}"`)) return;
  mn.status = 'Concluída';
  if (!mn.data_conclusao) mn.data_conclusao = today();
  saveState();
  toast('Manutenção concluída. Unidades liberadas automaticamente.', 'green');
  if (rerender) render();
}

function excluirManutencao(manId, rerender=true) {
  const mn = getMan(manId);
  if (!mn) return;
  if (!confirm(`Excluir este registro de manutenção?\n"${mn.descricao_problema}"`)) return;
  state.manutencoes = state.manutencoes.filter(m => m.id !== manId);
  saveState();
  toast('Manutenção excluída.', 'orange');
  if (rerender) render();
}
