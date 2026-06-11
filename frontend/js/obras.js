// ============================================================
// OBRAS — listagem com filtros + cadastro/edição
// ============================================================
function renderObras() {
  setBreadcrumb('Obras');
  setHeaderActions(pageActionButton('Nova Obra', 'openModalNovaObra()'));

  const filters = ['Todas','Em andamento','Planejada','Pausada','Finalizada','Cancelada'];
  const filtered = obraFilter === 'Todas' ? state.obras : state.obras.filter(o => o.status === obraFilter);

  const filterBtns = filters.map(f => {
    const active = obraFilter === f;
    return `<button onclick="setObraFilter('${f}')" class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${active ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}">${f}</button>`;
  }).join('');

  const cards = filtered.map(o => {
    const maqEmUso = o.maquinas.filter(m => m.status === 'Em uso');
    const maqFin   = o.maquinas.filter(m => m.status === 'Finalizado');
    const totalMaqUso = maqEmUso.reduce((s,m)=>s+m.quantidade,0);
    return `
      <div class="card cursor-pointer hover:border-orange-500/30 transition-all" onclick="navigate('obra-detail',${o.id})" style="border-color:${o.status==='Em andamento'?'rgba(59,130,246,0.2)':o.status==='Finalizada'?'rgba(34,197,94,0.2)':''}">
        <div class="flex items-start justify-between gap-3 mb-3">
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-gray-100 text-sm truncate">${esc(o.nome)}</div>
            <div class="text-xs text-gray-500 mt-0.5">${esc(o.codigo)} · ${esc(o.cliente)}</div>
          </div>
          ${statusBadge(o.status)}
        </div>
        <div class="text-xs text-gray-500 mb-3">${esc(o.tipo_servico)} · ${esc(o.cidade)}/${esc(o.estado)}</div>
        <div class="grid grid-cols-2 gap-2 text-xs mb-3">
          <div><span class="text-gray-600">Início:</span> <span class="text-gray-300">${fDate(o.data_inicio)}</span></div>
          <div><span class="text-gray-600">Previsão:</span> <span class="text-gray-300">${fDate(o.data_previsao)}</span></div>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-gray-800">
          <div class="flex items-center gap-3 text-xs">
            ${totalMaqUso > 0 ? `<span class="text-orange-400 font-medium">${totalMaqUso} em uso</span>` : ''}
            ${maqFin.length > 0 ? `<span class="text-gray-500">${maqFin.reduce((s,m)=>s+m.quantidade,0)} finalizados</span>` : ''}
            ${o.maquinas.length === 0 ? `<span class="text-gray-600">Sem máquinas</span>` : ''}
          </div>
          <span class="text-xs text-orange-400">Ver detalhes →</span>
        </div>
      </div>`;
  }).join('');

  document.getElementById('content').innerHTML = `
    <div class="max-w-6xl space-y-5">
      <!-- Filters -->
      <div class="flex items-center gap-2 flex-wrap">
        ${filterBtns}
        <span class="text-xs text-gray-600 ml-2">${filtered.length} obra(s)</span>
      </div>
      <!-- Cards -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${cards || `<div class="col-span-3"><div class="empty-state"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16"/></svg><p class="text-gray-500">Nenhuma obra encontrada.</p></div></div>`}
      </div>
    </div>
  `;
}

function setObraFilter(f) { obraFilter = f; renderObras(); }

function openModalNovaObra() {
  openModal(`
    <div class="p-6">
      ${modalHeader('Nova Obra')}
      <form onsubmit="salvarObra(event)" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group col-span-2">
            <div class="form-label">Nome da Obra *</div>
            <input type="text" name="nome" placeholder="Ex: Terraplanagem Loteamento Norte" required>
          </div>
          <div class="form-group">
            <div class="form-label">Código Interno</div>
            <input type="text" name="codigo" placeholder="OBR-00${state._nextObraId}">
          </div>
          <div class="form-group">
            <div class="form-label">Status *</div>
            <select name="status" required>
              ${STATUS_OBRA.map(s=>`<option value="${s}">${s}</option>`).join('')}
            </select>
          </div>
          <div class="form-group col-span-2">
            <div class="form-label">Cliente / Contratante</div>
            <input type="text" name="cliente" placeholder="Nome do cliente">
          </div>
          <div class="form-group col-span-2">
            <div class="form-label">Endereço</div>
            <input type="text" name="endereco" placeholder="Rua, número, bairro">
          </div>
          <div class="form-group">
            <div class="form-label">Cidade</div>
            <input type="text" name="cidade">
          </div>
          <div class="form-group">
            <div class="form-label">Estado</div>
            <input type="text" name="estado" maxlength="2" placeholder="SP">
          </div>
          <div class="form-group">
            <div class="form-label">Tipo de Serviço *</div>
            <select name="tipo_servico" required>
              ${TIPOS_SERVICO.map(t=>`<option value="${t}">${t}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <div class="form-label">Orçamento Previsto (R$)</div>
            <input type="number" name="orcamento" min="0" step="0.01" placeholder="0.00">
          </div>
          <div class="form-group">
            <div class="form-label">Data de Início</div>
            <input type="date" name="data_inicio" value="${today()}">
          </div>
          <div class="form-group">
            <div class="form-label">Previsão de Término</div>
            <input type="date" name="data_previsao">
          </div>
          <div class="form-group col-span-2">
            <div class="form-label">Descrição</div>
            <textarea name="descricao" rows="2" placeholder="Descreva brevemente a obra..."></textarea>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn-primary">Criar Obra</button>
        </div>
      </form>
    </div>`, true);
}

function openModalEditarObra(id) {
  const o = getObra(id);
  if (!o) return;
  openModal(`
    <div class="p-6">
      ${modalHeader('Editar Obra')}
      <form onsubmit="salvarObra(event,${id})" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group col-span-2">
            <div class="form-label">Nome da Obra *</div>
            <input type="text" name="nome" value="${esc(o.nome)}" required>
          </div>
          <div class="form-group">
            <div class="form-label">Código Interno</div>
            <input type="text" name="codigo" value="${esc(o.codigo)}">
          </div>
          <div class="form-group">
            <div class="form-label">Status *</div>
            <select name="status" required>
              ${STATUS_OBRA.map(s=>`<option value="${s}"${s===o.status?' selected':''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="form-group col-span-2">
            <div class="form-label">Cliente / Contratante</div>
            <input type="text" name="cliente" value="${esc(o.cliente)}">
          </div>
          <div class="form-group col-span-2">
            <div class="form-label">Endereço</div>
            <input type="text" name="endereco" value="${esc(o.endereco)}">
          </div>
          <div class="form-group">
            <div class="form-label">Cidade</div>
            <input type="text" name="cidade" value="${esc(o.cidade)}">
          </div>
          <div class="form-group">
            <div class="form-label">Estado</div>
            <input type="text" name="estado" value="${esc(o.estado)}" maxlength="2">
          </div>
          <div class="form-group">
            <div class="form-label">Tipo de Serviço *</div>
            <select name="tipo_servico" required>
              ${TIPOS_SERVICO.map(t=>`<option value="${t}"${t===o.tipo_servico?' selected':''}>${t}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <div class="form-label">Orçamento Previsto (R$)</div>
            <input type="number" name="orcamento" value="${o.orcamento||''}" min="0" step="0.01">
          </div>
          <div class="form-group">
            <div class="form-label">Data de Início</div>
            <input type="date" name="data_inicio" value="${o.data_inicio||''}">
          </div>
          <div class="form-group">
            <div class="form-label">Previsão de Término</div>
            <input type="date" name="data_previsao" value="${o.data_previsao||''}">
          </div>
          <div class="form-group">
            <div class="form-label">Data de Finalização</div>
            <input type="date" name="data_finalizacao" value="${o.data_finalizacao||''}">
          </div>
          <div class="form-group col-span-2">
            <div class="form-label">Descrição</div>
            <textarea name="descricao" rows="2">${esc(o.descricao)}</textarea>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn-primary">Salvar Alterações</button>
        </div>
      </form>
    </div>`, true);
}

function salvarObra(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const novoStatus = fd.get('status');

  if (id) {
    const idx = state.obras.findIndex(o => o.id === id);
    if (idx === -1) return;
    const obraAntiga = state.obras[idx];
    // Se finalizando ou cancelando, finalizar todas as máquinas "Em uso"
    if (['Finalizada','Cancelada'].includes(novoStatus) && obraAntiga.status === 'Em andamento') {
      obraAntiga.maquinas.forEach(m => {
        if (m.status === 'Em uso') { m.status = 'Finalizado'; m.data_fim = today(); }
      });
    }
    state.obras[idx] = {
      ...obraAntiga,
      nome: fd.get('nome').trim(),
      codigo: fd.get('codigo').trim(),
      cliente: fd.get('cliente').trim(),
      endereco: fd.get('endereco').trim(),
      cidade: fd.get('cidade').trim(),
      estado: fd.get('estado').trim().toUpperCase(),
      tipo_servico: fd.get('tipo_servico'),
      status: novoStatus,
      orcamento: parseFloat(fd.get('orcamento'))||0,
      data_inicio: fd.get('data_inicio'),
      data_previsao: fd.get('data_previsao'),
      data_finalizacao: fd.get('data_finalizacao'),
      descricao: fd.get('descricao').trim(),
    };
    toast('Obra atualizada.', 'green');
  } else {
    state.obras.push({
      id: state._nextObraId++,
      nome: fd.get('nome').trim(),
      codigo: fd.get('codigo').trim() || `OBR-00${state._nextObraId}`,
      cliente: fd.get('cliente').trim(),
      endereco: fd.get('endereco').trim(),
      cidade: fd.get('cidade').trim(),
      estado: fd.get('estado').trim().toUpperCase(),
      tipo_servico: fd.get('tipo_servico'),
      status: novoStatus,
      orcamento: parseFloat(fd.get('orcamento'))||0,
      data_inicio: fd.get('data_inicio'),
      data_previsao: fd.get('data_previsao'),
      data_finalizacao: fd.get('data_finalizacao'),
      descricao: fd.get('descricao').trim(),
      maquinas: [],
    });
    toast('Obra criada.', 'green');
  }
  saveState(); closeModal();
  if (id) renderObraDetalhe(); else renderObras();
}
