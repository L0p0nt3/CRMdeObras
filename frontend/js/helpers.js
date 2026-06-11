// ============================================================
// COMPUTED HELPERS — cálculos derivados de disponibilidade
// ============================================================
function getEmUso(maqId) {
  return state.obras.reduce((sum, obra) => {
    return sum + obra.maquinas
      .filter(m => m.maquinario_id === maqId && m.status === 'Em uso')
      .reduce((s, m) => s + m.quantidade, 0);
  }, 0);
}
function getInativas(maqId) {
  return (state.manutencoes || [])
    .filter(m => m.maquinario_id === maqId && STATUS_MANU_ABERTOS.includes(m.status))
    .reduce((s, m) => s + (m.quantidade_afetada || 0), 0);
}
function getDisponivel(maqId) {
  const m = state.maquinarios.find(x => x.id === maqId);
  if (!m) return 0;
  return Math.max(0, m.quantidade_total - getEmUso(maqId) - getInativas(maqId));
}
function getMan(id) { return (state.manutencoes||[]).find(m => m.id === id); }
function getMaq(id) { return state.maquinarios.find(m => m.id === id); }
function getObra(id) { return state.obras.find(o => o.id === id); }
function today() { return new Date().toISOString().slice(0,10); }

// Totais agregados da frota (somam o resultado por máquina)
function sumFrota(fn)       { return state.maquinarios.reduce((s,m) => s + fn(m), 0); }
function getTotalUnidades() { return sumFrota(m => m.quantidade_total); }
function getTotalEmUso()    { return sumFrota(m => getEmUso(m.id)); }
function getTotalDisponivel(){ return sumFrota(m => getDisponivel(m.id)); }
function getTotalInativas() { return sumFrota(m => getInativas(m.id)); }
