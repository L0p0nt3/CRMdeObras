// ============================================================
// CONFIG — constantes de domínio e dados iniciais (seed)
// ============================================================
const TIPOS_MAQUINA   = ['Escavadeira hidráulica','Retroescavadeira','Mini escavadeira','Pá carregadeira','Bobcat','Rolo compactador','Motoniveladora','Trator de esteira','Caminhão basculante','Caminhão pipa','Compactador','Compressor','Outros equipamentos'];
const TIPOS_SERVICO   = ['Terraplanagem','Escavação','Demolição','Pavimentação','Drenagem','Nivelamento de terreno','Transporte de materiais','Compactação de solo','Locação com operador','Outros'];
const STATUS_OBRA     = ['Planejada','Em andamento','Pausada','Finalizada','Cancelada'];
const TIPOS_MANU      = ['Preventiva','Corretiva','Emergencial','Revisão programada'];
const STATUS_MANU     = ['Aberta','Em análise','Em execução','Aguardando peça','Concluída','Cancelada'];
const STATUS_MANU_ABERTOS = ['Aberta','Em análise','Em execução','Aguardando peça'];

const INITIAL = {
  maquinarios: [
    { id:1,  nome:'Escavadeira Hidráulica CAT 320', tipo:'Escavadeira hidráulica',  marca:'Caterpillar',   modelo:'320',        ano:2020, quantidade_total:2, custo_hora:450  },
    { id:2,  nome:'Retroescavadeira JCB 3CX',        tipo:'Retroescavadeira',         marca:'JCB',           modelo:'3CX',        ano:2019, quantidade_total:1, custo_hora:280  },
    { id:3,  nome:'Mini Escavadeira Volvo EC55',      tipo:'Mini escavadeira',         marca:'Volvo',         modelo:'EC55',       ano:2021, quantidade_total:1, custo_hora:220  },
    { id:4,  nome:'Pá Carregadeira CAT 924K',         tipo:'Pá carregadeira',          marca:'Caterpillar',   modelo:'924K',       ano:2018, quantidade_total:1, custo_hora:380  },
    { id:5,  nome:'Bobcat S650',                      tipo:'Bobcat',                   marca:'Bobcat',        modelo:'S650',       ano:2022, quantidade_total:2, custo_hora:180  },
    { id:6,  nome:'Rolo Compactador Dynapac CA250',   tipo:'Rolo compactador',         marca:'Dynapac',       modelo:'CA250',      ano:2020, quantidade_total:1, custo_hora:320  },
    { id:7,  nome:'Motoniveladora Komatsu GD555',     tipo:'Motoniveladora',           marca:'Komatsu',       modelo:'GD555',      ano:2019, quantidade_total:1, custo_hora:400  },
    { id:8,  nome:'Caminhão Basculante Volvo FM 8x4', tipo:'Caminhão basculante',      marca:'Volvo',         modelo:'FM 8x4',     ano:2021, quantidade_total:3, custo_hora:250  },
    { id:9,  nome:'Caminhão Pipa Ford Cargo 1723',    tipo:'Caminhão pipa',            marca:'Ford',          modelo:'Cargo 1723', ano:2020, quantidade_total:1, custo_hora:200  },
    { id:10, nome:'Compactador de Placas Wacker',     tipo:'Compactador',              marca:'Wacker Neuson', modelo:'VP1550A',    ano:2023, quantidade_total:4, custo_hora:80   },
    { id:11, nome:'Compressor de Ar Schulz SRP 40',   tipo:'Compressor',               marca:'Schulz',        modelo:'SRP 40',     ano:2022, quantidade_total:2, custo_hora:60   },
  ],
  obras: [
    {
      id:1, nome:'Terraplanagem Residencial Park Norte', codigo:'OBR-001',
      cliente:'Construtora Park Norte Ltda', endereco:'Loteamento Park Norte, Quadra 12',
      cidade:'São Paulo', estado:'SP', tipo_servico:'Terraplanagem', status:'Em andamento',
      data_inicio:'2026-03-01', data_previsao:'2026-07-30', data_finalizacao:'',
      orcamento:250000, descricao:'Terraplanagem e compactação do terreno para loteamento residencial.',
      maquinas:[
        { id:1, maquinario_id:1, quantidade:1, status:'Em uso',    data_inicio:'2026-03-01', data_fim:'' },
        { id:2, maquinario_id:8, quantidade:2, status:'Em uso',    data_inicio:'2026-03-01', data_fim:'' },
        { id:3, maquinario_id:10,quantidade:2, status:'Finalizado',data_inicio:'2026-03-01', data_fim:'2026-03-25' },
      ]
    },
    {
      id:2, nome:'Drenagem Pluvial Rua das Flores', codigo:'OBR-002',
      cliente:'Prefeitura Municipal', endereco:'Rua das Flores, trecho 500–1200',
      cidade:'Campinas', estado:'SP', tipo_servico:'Drenagem', status:'Em andamento',
      data_inicio:'2026-04-15', data_previsao:'2026-08-30', data_finalizacao:'',
      orcamento:180000, descricao:'Instalação de sistema de drenagem pluvial em via pública.',
      maquinas:[
        { id:4, maquinario_id:2, quantidade:1, status:'Em uso', data_inicio:'2026-04-15', data_fim:'' },
        { id:5, maquinario_id:3, quantidade:1, status:'Em uso', data_inicio:'2026-04-15', data_fim:'' },
      ]
    },
    {
      id:3, nome:'Pavimentação Estrada Rural MG-450', codigo:'OBR-003',
      cliente:'Cooperativa Agro Vale', endereco:'Estrada Rural MG-450, km 12–28',
      cidade:'Uberlândia', estado:'MG', tipo_servico:'Pavimentação', status:'Finalizada',
      data_inicio:'2026-01-10', data_previsao:'2026-04-30', data_finalizacao:'2026-04-28',
      orcamento:420000, descricao:'Pavimentação asfáltica de estrada rural com 16 km de extensão.',
      maquinas:[
        { id:6, maquinario_id:6, quantidade:1, status:'Finalizado', data_inicio:'2026-01-10', data_fim:'2026-04-28' },
        { id:7, maquinario_id:7, quantidade:1, status:'Finalizado', data_inicio:'2026-01-10', data_fim:'2026-04-28' },
        { id:8, maquinario_id:8, quantidade:1, status:'Finalizado', data_inicio:'2026-01-10', data_fim:'2026-04-28' },
      ]
    }
  ],
  manutencoes: [
    { id:1, maquinario_id:1, tipo:'Corretiva', status:'Em execução',
      data_abertura:'2026-06-01', data_conclusao:'', responsavel:'Carlos Ferreira',
      oficina:'Oficina AntiGravity', descricao_problema:'Vazamento no sistema hidráulico da lança',
      descricao_servico:'Substituição de mangueiras hidráulicas e kit de vedação — serviço em andamento',
      pecas_utilizadas:'Mangueira hidráulica 1" x 2m (2 un.), Kit de vedação #42',
      custo_pecas:850, custo_mao_obra:400, quantidade_afetada:1, horimetro:3250, observacoes:'' },
    { id:2, maquinario_id:8, tipo:'Preventiva', status:'Concluída',
      data_abertura:'2026-05-10', data_conclusao:'2026-05-12', responsavel:'Paulo Manutenção',
      oficina:'Oficina AntiGravity', descricao_problema:'Revisão preventiva de 500 horas',
      descricao_servico:'Troca de óleo motor, filtros de óleo e ar, ajuste e revisão de freios traseiros',
      pecas_utilizadas:'Óleo 15W40 20L, Filtro de óleo, Filtro de ar, Pastilha de freio traseiro',
      custo_pecas:620, custo_mao_obra:280, quantidade_afetada:0, horimetro:4980, observacoes:'' },
    { id:3, maquinario_id:4, tipo:'Corretiva', status:'Aguardando peça',
      data_abertura:'2026-06-08', data_conclusao:'', responsavel:'Carlos Ferreira',
      oficina:'Oficina AntiGravity', descricao_problema:'Falha no sistema de freio — pedal sem pressão',
      descricao_servico:'Diagnóstico concluído. Aguardando peça: cilindro mestre de freio.',
      pecas_utilizadas:'Cilindro mestre de freio (pendente)',
      custo_pecas:0, custo_mao_obra:200, quantidade_afetada:1, horimetro:6100, observacoes:'Pedido feito em 09/06. Previsão 3 dias úteis.' },
  ],
  _nextMaqId: 12,
  _nextObraId: 4,
  _nextMaqObraId: 9,
  _nextManId: 4,
};
