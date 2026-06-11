// ============================================================
// MAQUINÁRIOS — listagem, cadastro/edição e ajustes de estoque
// ============================================================
function renderMaquinarios() {
  setBreadcrumb('Maquinários');
  setHeaderActions(pageActionButton('Novo Maquinário', 'openModalNovaMaquina()'));

  const alertBanner = bannerInativas({ marginBottom: true });

  const rows = state.maquinarios.map(m => {
    const emUso   = getEmUso(m.id);
    const inativas = getInativas(m.id);
    const disp    = getDisponivel(m.id);
    const pct     = m.quantidade_total > 0 ? Math.round(((emUso + inativas) / m.quantidade_total)*100) : 0;
    const barColor = inativas > 0 ? '#ef4444' : pct >= 90 ? '#f97316' : '#22c55e';
    const dispBadge = disp > 0
      ? `<span style="color:#4ade80;font-weight:600">${disp}</span>`
      : `<span style="color:#f87171;font-weight:600">0</span>`;
    const inativasBadge = inativas > 0
      ? `<span style="display:inline-flex;align-items:center;gap:4px;background:rgba(239,68,68,0.15);color:#f87171;border:1px solid rgba(239,68,68,0.25);border-radius:20px;padding:2px 8px;font-size:11px;font-weight:600">⚠ ${inativas}</span>`
      : `<span style="color:#374151;font-size:12px">—</span>`;
    const manCount = (state.manutencoes||[]).filter(mn => mn.maquinario_id === m.id).length;
    return `
      <tr class="table-row" style="${inativas > 0 ? 'background:rgba(239,68,68,0.03)' : ''}">
        <td class="py-3 pl-4 pr-2">
          <div class="font-medium text-gray-100 text-sm">${esc(m.nome)}</div>
          <div class="text-xs text-gray-500">${esc(m.tipo)}</div>
        </td>
        <td class="py-3 px-3 text-xs text-gray-400">${esc(m.marca)} ${esc(m.modelo)}</td>
        <td class="py-3 px-3 text-xs text-gray-400">${m.ano}</td>
        <td class="py-3 px-3">
          <div class="flex items-center gap-2">
            <button class="qty-btn" onclick="ajustarQtd(${m.id},-1)" title="Diminuir total">−</button>
            <span class="text-sm font-semibold text-gray-200 w-6 text-center">${m.quantidade_total}</span>
            <button class="qty-btn" onclick="ajustarQtd(${m.id},1)" title="Aumentar total">+</button>
          </div>
        </td>
        <td class="py-3 px-3 text-center">
          <span class="text-sm font-semibold text-orange-400">${emUso}</span>
        </td>
        <td class="py-3 px-3 text-center">${inativasBadge}</td>
        <td class="py-3 px-3 text-center">${dispBadge}</td>
        <td class="py-3 px-3">
          <div class="progress-bar w-20">
            <div class="progress-fill" style="width:${pct}%;background:${barColor}"></div>
          </div>
        </td>
        <td class="py-3 px-3 text-xs text-gray-400">${fMoney(m.custo_hora)}/h</td>
        <td class="py-3 pl-2 pr-4">
          <div class="flex items-center gap-1.5 flex-wrap">
            <button style="background:rgba(168,85,247,0.15);color:#c084fc;padding:5px 10px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid rgba(168,85,247,0.25)" onclick="openModalHistoricoMaquina(${m.id})">Histórico${manCount > 0 ? ' ('+manCount+')' : ''}</button>
            <button class="btn-edit" onclick="openModalEditarMaquina(${m.id})">Editar</button>
            <button class="btn-danger" onclick="excluirMaquinario(${m.id})">Excluir</button>
          </div>
        </td>
      </tr>`;
  }).join('');

  const totalTotal = getTotalUnidades();
  const totalEmUso = getTotalEmUso();
  const totalDisp  = getTotalDisponivel();

  document.getElementById('content').innerHTML = `
    <div class="max-w-7xl space-y-4">
      <!-- Resumo -->
      <div class="grid grid-cols-3 gap-4">
        <div class="card text-center">
          <div class="text-2xl font-bold text-gray-100">${totalTotal}</div>
          <div class="text-xs text-gray-500 mt-1">Unidades no Total</div>
        </div>
        <div class="card text-center">
          <div class="text-2xl font-bold text-orange-400">${totalEmUso}</div>
          <div class="text-xs text-gray-500 mt-1">Em Uso</div>
        </div>
        <div class="card text-center">
          <div class="text-2xl font-bold text-green-400">${totalDisp}</div>
          <div class="text-xs text-gray-500 mt-1">Disponíveis</div>
        </div>
      </div>

      <!-- Alerta de inativas -->
      ${alertBanner}

      <!-- Tabela -->
      <div class="card p-0 overflow-hidden">
        <table class="w-full">
          ${tableHead([
            { label:'Maquinário',    pad:'py-3 pl-4 pr-2' },
            { label:'Marca / Modelo',pad:'py-3 px-3' },
            { label:'Ano',           pad:'py-3 px-3' },
            { label:'Total',         pad:'py-3 px-3' },
            { label:'Em Uso',        pad:'py-3 px-3', align:'center' },
            { label:'Inativas',      pad:'py-3 px-3', align:'center', style:'color:#f87171' },
            { label:'Disponível',    pad:'py-3 px-3', align:'center' },
            { label:'Ocup.',         pad:'py-3 px-3' },
            { label:'Custo/h',       pad:'py-3 px-3' },
            { label:'Ações',         pad:'py-3 pl-2 pr-4' },
          ])}
          <tbody>${rows || `<tr><td colspan="10" class="py-12 text-center text-gray-600">Nenhum maquinário cadastrado.</td></tr>`}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openModalNovaMaquina() {
  openModal(`
    <div class="p-6">
      ${modalHeader('Novo Maquinário')}
      <form onsubmit="salvarMaquinario(event)" class="space-y-4">
        <div class="form-group">
          <div class="form-label">Nome / Identificação *</div>
          <input type="text" name="nome" placeholder="Ex: Escavadeira CAT 320" required>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Tipo *</div>
            <select name="tipo" required>
              ${TIPOS_MAQUINA.map(t => `<option value="${t}">${t}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <div class="form-label">Ano</div>
            <input type="number" name="ano" placeholder="2023" min="1990" max="2030">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Marca</div>
            <input type="text" name="marca" placeholder="Caterpillar">
          </div>
          <div class="form-group">
            <div class="form-label">Modelo</div>
            <input type="text" name="modelo" placeholder="320">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Quantidade Total *</div>
            <input type="number" name="quantidade_total" value="1" min="1" max="999" required>
          </div>
          <div class="form-group">
            <div class="form-label">Custo por Hora (R$)</div>
            <input type="number" name="custo_hora" placeholder="0.00" min="0" step="0.01">
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn-primary">Salvar Maquinário</button>
        </div>
      </form>
    </div>`);
}

function openModalEditarMaquina(id) {
  const m = getMaq(id);
  if (!m) return;
  const emUso = getEmUso(id);
  openModal(`
    <div class="p-6">
      ${modalHeader('Editar Maquinário')}
      ${emUso > 0 ? `<div class="mb-4 p-3 rounded-lg" style="background:rgba(249,115,22,0.1);border:1px solid rgba(249,115,22,0.2)"><p class="text-xs text-orange-300"><strong>${emUso}</strong> unidade(s) atualmente em uso. A quantidade total não pode ficar menor que isso.</p></div>` : ''}
      <form onsubmit="salvarMaquinario(event,${id})" class="space-y-4">
        <div class="form-group">
          <div class="form-label">Nome / Identificação *</div>
          <input type="text" name="nome" value="${esc(m.nome)}" required>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Tipo *</div>
            <select name="tipo" required>
              ${TIPOS_MAQUINA.map(t => `<option value="${t}"${t===m.tipo?' selected':''}>${t}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <div class="form-label">Ano</div>
            <input type="number" name="ano" value="${m.ano||''}" min="1990" max="2030">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Marca</div>
            <input type="text" name="marca" value="${esc(m.marca)}">
          </div>
          <div class="form-group">
            <div class="form-label">Modelo</div>
            <input type="text" name="modelo" value="${esc(m.modelo)}">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Quantidade Total *</div>
            <input type="number" name="quantidade_total" value="${m.quantidade_total}" min="${emUso||1}" max="999" required>
            ${emUso > 0 ? `<div class="tooltip-text mt-1">Mínimo: ${emUso} (em uso)</div>` : ''}
          </div>
          <div class="form-group">
            <div class="form-label">Custo por Hora (R$)</div>
            <input type="number" name="custo_hora" value="${m.custo_hora||''}" min="0" step="0.01">
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn-primary">Salvar Alterações</button>
        </div>
      </form>
    </div>`);
}

function salvarMaquinario(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const qtd = parseInt(fd.get('quantidade_total'));
  if (id) {
    const emUso = getEmUso(id);
    if (qtd < emUso) { toast(`Quantidade total não pode ser menor que ${emUso} (em uso).`, 'red'); return; }
    const idx = state.maquinarios.findIndex(m => m.id === id);
    if (idx === -1) return;
    state.maquinarios[idx] = {
      ...state.maquinarios[idx],
      nome: fd.get('nome').trim(),
      tipo: fd.get('tipo'),
      marca: fd.get('marca').trim(),
      modelo: fd.get('modelo').trim(),
      ano: parseInt(fd.get('ano'))||null,
      quantidade_total: qtd,
      custo_hora: parseFloat(fd.get('custo_hora'))||0,
    };
    toast('Maquinário atualizado.', 'green');
  } else {
    state.maquinarios.push({
      id: state._nextMaqId++,
      nome: fd.get('nome').trim(),
      tipo: fd.get('tipo'),
      marca: fd.get('marca').trim(),
      modelo: fd.get('modelo').trim(),
      ano: parseInt(fd.get('ano'))||null,
      quantidade_total: qtd,
      custo_hora: parseFloat(fd.get('custo_hora'))||0,
    });
    toast('Maquinário cadastrado.', 'green');
  }
  saveState(); closeModal(); renderMaquinarios();
}

function ajustarQtd(id, delta) {
  const m = getMaq(id);
  if (!m) return;
  const emUso = getEmUso(id);
  const novoTotal = m.quantidade_total + delta;
  if (novoTotal < 1) { toast('A quantidade mínima é 1.', 'red'); return; }
  if (novoTotal < emUso) { toast(`Não pode ser menor que ${emUso} (em uso em obras ativas).`, 'red'); return; }
  m.quantidade_total = novoTotal;
  saveState(); renderMaquinarios();
}

function excluirMaquinario(id) {
  const m = getMaq(id);
  if (!m) return;
  const emUso = getEmUso(id);
  if (emUso > 0) { toast('Este maquinário está em uso em obras ativas e não pode ser excluído.', 'red'); return; }
  if (!confirm(`Excluir "${m.nome}"?`)) return;
  state.maquinarios = state.maquinarios.filter(x => x.id !== id);
  saveState(); toast('Maquinário excluído.', 'orange'); renderMaquinarios();
}
