// ============================================================
// OBRA DETALHE — alocação de máquinas (adicionar/finalizar/etc.)
// ============================================================
function renderObraDetalhe() {
  const obra = getObra(currentObraId);
  if (!obra) { navigate('obras'); return; }

  const maqEmUso = obra.maquinas.filter(m => m.status === 'Em uso');
  const maqFin   = obra.maquinas.filter(m => m.status === 'Finalizado');
  const canAddMaq = !['Finalizada','Cancelada'].includes(obra.status);

  setBreadcrumb(`
    <button onclick="navigate('obras')" class="text-gray-500 hover:text-white text-sm transition-colors">Obras</button>
    <svg class="w-4 h-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
    <span class="text-sm font-medium text-gray-200 truncate max-w-xs">${esc(obra.nome)}</span>
  `);
  setHeaderActions(`
    <div class="flex items-center gap-2">
      <button class="btn-secondary" onclick="openModalEditarObra(${obra.id})">Editar Obra</button>
      <button class="btn-danger" onclick="confirmarExcluirObra(${obra.id})">Excluir</button>
    </div>
  `);

  // Build Em Uso table
  const emUsoRows = maqEmUso.map(ma => {
    const maq = getMaq(ma.maquinario_id);
    if (!maq) return '';
    return `
      <tr class="table-row">
        <td class="py-3 pl-4 pr-3">
          <div class="font-medium text-gray-100 text-sm">${esc(maq.nome)}</div>
          <div class="text-xs text-gray-500">${esc(maq.tipo)}</div>
        </td>
        <td class="py-3 px-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            <button class="qty-btn" onclick="ajustarQtdEmObra(${obra.id},${ma.id},-1)" title="Diminuir">−</button>
            <span class="font-semibold text-orange-400 w-5 text-center">${ma.quantidade}</span>
            <button class="qty-btn" onclick="ajustarQtdEmObra(${obra.id},${ma.id},1)" title="Aumentar">+</button>
          </div>
        </td>
        <td class="py-3 px-3 text-center">${statusBadge('Em uso')}</td>
        <td class="py-3 px-3 text-xs text-gray-400">${fDate(ma.data_inicio)}</td>
        <td class="py-3 px-3 text-xs text-gray-400">${fMoney(maq.custo_hora)}/h</td>
        <td class="py-3 pl-2 pr-4">
          <div class="flex items-center gap-1.5">
            <button class="btn-success" onclick="finalizarMaquina(${obra.id},${ma.id})">✓ Finalizar</button>
            <button class="btn-danger" onclick="removerMaquina(${obra.id},${ma.id})">Remover</button>
          </div>
        </td>
      </tr>`;
  }).join('');

  // Build Finalizados table
  const finRows = maqFin.map(ma => {
    const maq = getMaq(ma.maquinario_id);
    if (!maq) return '';
    return `
      <tr class="table-row">
        <td class="py-3 pl-4 pr-3">
          <div class="font-medium text-gray-300 text-sm">${esc(maq.nome)}</div>
          <div class="text-xs text-gray-500">${esc(maq.tipo)}</div>
        </td>
        <td class="py-3 px-3 text-center text-sm text-gray-400">${ma.quantidade}</td>
        <td class="py-3 px-3 text-center">${statusBadge('Finalizado')}</td>
        <td class="py-3 px-3 text-xs text-gray-400">${fDate(ma.data_inicio)}</td>
        <td class="py-3 px-3 text-xs text-gray-400">${fDate(ma.data_fim)}</td>
        <td class="py-3 pl-2 pr-4">
          ${canAddMaq ? `<button class="btn-edit" onclick="reativarMaquina(${obra.id},${ma.id})">↩ Reativar</button>` : ''}
          <button class="btn-danger" style="margin-left:4px" onclick="removerMaquina(${obra.id},${ma.id})">Remover</button>
        </td>
      </tr>`;
  }).join('');

  document.getElementById('content').innerHTML = `
    <div class="max-w-5xl space-y-5">

      <!-- Header Info -->
      <div class="card">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-3 flex-wrap mb-2">
              <h2 class="text-lg font-bold text-white">${esc(obra.nome)}</h2>
              ${statusBadge(obra.status)}
            </div>
            <div class="text-xs text-gray-500 mb-3">${esc(obra.codigo)} · ${esc(obra.tipo_servico)}</div>
            ${obra.descricao ? `<p class="text-sm text-gray-400">${esc(obra.descricao)}</p>` : ''}
          </div>
          <div class="text-right shrink-0">
            <div class="text-xs text-gray-500">Orçamento</div>
            <div class="text-xl font-bold text-green-400">${fMoney(obra.orcamento)}</div>
          </div>
        </div>
        <hr class="divider my-4">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div><div class="text-gray-600 mb-0.5">Cliente</div><div class="text-gray-300">${obra.cliente?esc(obra.cliente):'—'}</div></div>
          <div><div class="text-gray-600 mb-0.5">Local</div><div class="text-gray-300">${obra.cidade?esc(obra.cidade):'—'}${obra.estado?'/'+esc(obra.estado):''}</div></div>
          <div><div class="text-gray-600 mb-0.5">Início</div><div class="text-gray-300">${fDate(obra.data_inicio)}</div></div>
          <div><div class="text-gray-600 mb-0.5">${obra.data_finalizacao?'Finalizada':'Previsão'}</div><div class="text-gray-300">${fDate(obra.data_finalizacao||obra.data_previsao)}</div></div>
        </div>
      </div>

      <!-- Máquinas Em Uso -->
      <div class="card p-0 overflow-hidden">
        <div class="flex items-center justify-between p-4 border-b border-gray-800">
          <div>
            <div class="section-title">Máquinas em Uso</div>
            <div class="text-xs text-gray-500 mt-0.5">${maqEmUso.reduce((s,m)=>s+m.quantidade,0)} unidade(s) atualmente em operação nesta obra</div>
          </div>
          ${canAddMaq ? pageActionButton('Adicionar Máquina', `openModalAdicionarMaquina(${obra.id})`) : `<div class="text-xs text-gray-600 italic">Obra ${obra.status.toLowerCase()} — não é possível adicionar máquinas</div>`}
        </div>
        ${maqEmUso.length > 0 ? `
        <table class="w-full">
          ${tableHead([
            { label:'Maquinário', pad:'py-2.5 pl-4 pr-3' },
            { label:'Quantidade', pad:'py-2.5 px-3', align:'center' },
            { label:'Status',     pad:'py-2.5 px-3', align:'center' },
            { label:'Desde',      pad:'py-2.5 px-3' },
            { label:'Custo/Hora', pad:'py-2.5 px-3' },
            { label:'Ações',      pad:'py-2.5 pl-2 pr-4' },
          ])}
          <tbody>${emUsoRows}</tbody>
        </table>` : `
        <div class="empty-state">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3" stroke-width="1"/></svg>
          <p class="text-gray-500 text-sm">Nenhuma máquina em uso no momento.</p>
          ${canAddMaq ? `<button class="btn-primary mt-3" onclick="openModalAdicionarMaquina(${obra.id})">Adicionar Máquina</button>` : ''}
        </div>`}
      </div>

      <!-- Máquinas Finalizadas -->
      ${maqFin.length > 0 ? `
      <div class="card p-0 overflow-hidden">
        <div class="p-4 border-b border-gray-800">
          <div class="section-title">Histórico — Máquinas Finalizadas</div>
          <div class="text-xs text-gray-500 mt-0.5">${maqFin.reduce((s,m)=>s+m.quantidade,0)} unidade(s) com uso encerrado nesta obra</div>
        </div>
        <table class="w-full">
          ${tableHead([
            { label:'Maquinário',    pad:'py-2.5 pl-4 pr-3' },
            { label:'Quantidade',    pad:'py-2.5 px-3', align:'center' },
            { label:'Status',        pad:'py-2.5 px-3', align:'center' },
            { label:'Início',        pad:'py-2.5 px-3' },
            { label:'Finalizado em', pad:'py-2.5 px-3' },
            { label:'Ações',         pad:'py-2.5 pl-2 pr-4' },
          ])}
          <tbody>${finRows}</tbody>
        </table>
      </div>` : ''}

    </div>
  `;
}

function openModalAdicionarMaquina(obraId) {
  const obra = getObra(obraId);
  if (!obra) return;

  // Build options: only machines with disponivel > 0
  const opts = state.maquinarios.map(m => {
    const disp = getDisponivel(m.id);
    const disabled = disp === 0 ? 'disabled style="color:#4b5563"' : '';
    return `<option value="${m.id}" data-max="${disp}" ${disabled}>${esc(m.nome)} (${disp} disponível${disp!==1?'is':''})</option>`;
  }).join('');

  const anyAvail = state.maquinarios.some(m => getDisponivel(m.id) > 0);

  openModal(`
    <div class="p-6">
      ${modalHeader('Adicionar Máquina à Obra')}
      ${!anyAvail ? `<div class="p-4 rounded-lg mb-4 text-center" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2)"><p class="text-red-300 text-sm">Todos os maquinários estão em uso no momento. Nenhum disponível para adicionar.</p></div>` : ''}
      <form onsubmit="salvarAdicionarMaquina(event,${obraId})" class="space-y-4">
        <div class="form-group">
          <div class="form-label">Maquinário *</div>
          <select name="maquinario_id" required onchange="updateQtdMax(this)" id="sel-maq-modal">
            <option value="">Selecione...</option>
            ${opts}
          </select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <div class="form-label">Quantidade *</div>
            <input type="number" name="quantidade" id="inp-qtd-modal" value="1" min="1" max="1" required>
            <div class="tooltip-text mt-1" id="qtd-hint">Selecione um maquinário primeiro</div>
          </div>
          <div class="form-group">
            <div class="form-label">Data de Início</div>
            <input type="date" name="data_inicio" value="${today()}">
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn-primary" ${!anyAvail?'disabled':''}>Adicionar</button>
        </div>
      </form>
    </div>`);
}

function updateQtdMax(sel) {
  const max = parseInt(sel.selectedOptions[0]?.getAttribute('data-max'))||0;
  const inp = document.getElementById('inp-qtd-modal');
  const hint = document.getElementById('qtd-hint');
  if (inp) { inp.max = max; inp.value = max > 0 ? 1 : 0; }
  if (hint) hint.textContent = max > 0 ? `Disponível: ${max}` : 'Indisponível';
}

function salvarAdicionarMaquina(e, obraId) {
  e.preventDefault();
  const obra = getObra(obraId);
  if (!obra) return;
  const fd = new FormData(e.target);
  const maqId = parseInt(fd.get('maquinario_id'));
  const qtd   = parseInt(fd.get('quantidade'));
  const disp  = getDisponivel(maqId);
  if (!maqId) { toast('Selecione um maquinário.', 'red'); return; }
  if (qtd < 1 || qtd > disp) { toast(`Quantidade inválida. Disponível: ${disp}`, 'red'); return; }
  obra.maquinas.push({
    id: state._nextMaqObraId++,
    maquinario_id: maqId,
    quantidade: qtd,
    status: 'Em uso',
    data_inicio: fd.get('data_inicio') || today(),
    data_fim: '',
  });
  saveState();
  closeModal();
  toast(`${qtd}x ${getMaq(maqId)?.nome} adicionado à obra.`, 'green');
  renderObraDetalhe();
}

function ajustarQtdEmObra(obraId, maqObraId, delta) {
  const obra = getObra(obraId);
  if (!obra) return;
  const ma = obra.maquinas.find(m => m.id === maqObraId);
  if (!ma || ma.status !== 'Em uso') return;
  const novaQtd = ma.quantidade + delta;
  if (novaQtd < 1) { toast('Quantidade mínima é 1. Use "Remover" para retirar da obra.', 'orange'); return; }
  const disp = getDisponivel(ma.maquinario_id);
  if (delta > 0 && disp < 1) { toast('Não há mais unidades disponíveis deste maquinário.', 'red'); return; }
  ma.quantidade = novaQtd;
  saveState();
  renderObraDetalhe();
}

function finalizarMaquina(obraId, maqObraId) {
  const obra = getObra(obraId);
  if (!obra) return;
  const ma = obra.maquinas.find(m => m.id === maqObraId);
  if (!ma) return;
  ma.status = 'Finalizado';
  ma.data_fim = today();
  saveState();
  toast(`${getMaq(ma.maquinario_id)?.nome} finalizado. ${ma.quantidade} unidade(s) devolvida(s) ao estoque.`, 'green');
  renderObraDetalhe();
}

function reativarMaquina(obraId, maqObraId) {
  const obra = getObra(obraId);
  if (!obra) return;
  const ma = obra.maquinas.find(m => m.id === maqObraId);
  if (!ma) return;
  const disp = getDisponivel(ma.maquinario_id);
  if (disp < ma.quantidade) {
    toast(`Não é possível reativar: apenas ${disp} unidade(s) disponível (precisa de ${ma.quantidade}).`, 'red');
    return;
  }
  ma.status = 'Em uso';
  ma.data_fim = '';
  saveState();
  toast(`${getMaq(ma.maquinario_id)?.nome} reativado na obra.`, 'green');
  renderObraDetalhe();
}

function removerMaquina(obraId, maqObraId) {
  const obra = getObra(obraId);
  if (!obra) return;
  const ma = obra.maquinas.find(m => m.id === maqObraId);
  if (!ma) return;
  const maq = getMaq(ma.maquinario_id);
  if (!confirm(`Remover ${maq?.nome} (${ma.quantidade} un.) desta obra?`)) return;
  obra.maquinas = obra.maquinas.filter(m => m.id !== maqObraId);
  saveState();
  if (ma.status === 'Em uso') {
    toast(`${maq?.nome} removido. ${ma.quantidade} unidade(s) devolvida(s) ao estoque.`, 'orange');
  } else {
    toast(`${maq?.nome} removido do histórico da obra.`, 'orange');
  }
  renderObraDetalhe();
}

function confirmarExcluirObra(id) {
  const o = getObra(id);
  if (!o) return;
  const emUso = o.maquinas.filter(m => m.status === 'Em uso');
  if (emUso.length > 0) {
    toast(`Esta obra tem ${emUso.length} tipo(s) de máquina em uso. Finalize-as antes de excluir.`, 'red');
    return;
  }
  if (!confirm(`Excluir a obra "${o.nome}"? Esta ação não pode ser desfeita.`)) return;
  state.obras = state.obras.filter(x => x.id !== id);
  saveState();
  toast('Obra excluída.', 'orange');
  navigate('obras');
}
