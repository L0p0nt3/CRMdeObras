// ============================================================
// PERSISTENCE — leitura/escrita do estado no localStorage
// ============================================================
function loadState() {
  try {
    const s = localStorage.getItem('crm_ag_state');
    return s ? JSON.parse(s) : JSON.parse(JSON.stringify(INITIAL));
  } catch { return JSON.parse(JSON.stringify(INITIAL)); }
}
function saveState() {
  localStorage.setItem('crm_ag_state', JSON.stringify(state));
}
function resetState() {
  if (!confirm('Isso vai apagar todos os dados e restaurar o estado inicial. Confirmar?')) return;
  localStorage.removeItem('crm_ag_state');
  state = JSON.parse(JSON.stringify(INITIAL));
  saveState();
  render();
  toast('Dados restaurados para o estado inicial.', 'blue');
}
