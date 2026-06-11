# Estrutura de CRM para Empresa de Obras com Operação de Máquinas

> Baseado no protocolo V.L.A.E.G. — Visão, Link, Arquitetura, Estilo e Gatilho — com foco em confiabilidade, dados primeiro, arquitetura modular e processos operacionais bem definidos.

---

## 1. Objetivo do Sistema

Criar um CRM interno para uma empresa de obras que opera com máquinas, permitindo controlar:

- Obras em andamento
- Máquinas e equipamentos
- Operadores
- Ordens de serviço
- Horímetro
- Combustível
- Manutenções preventivas e corretivas
- Custos por obra
- Documentos e fotos
- Financeiro operacional
- Relatórios administrativos

O sistema não terá área do cliente. O acesso será restrito à equipe interna da empresa.

---

## 2. Perfis de Usuário

### 2.1 Administrador

Permissões:

- Acesso total ao sistema
- Cadastro e edição de usuários
- Cadastro de obras
- Cadastro de máquinas
- Acompanhamento financeiro
- Emissão de relatórios
- Configurações gerais

### 2.2 Gestor de Obras

Permissões:

- Criar e atualizar obras
- Acompanhar andamento das obras
- Vincular máquinas e operadores às obras
- Registrar ocorrências
- Aprovar ordens de serviço
- Visualizar custos da obra

### 2.3 Operador de Máquina

Permissões:

- Visualizar máquina atribuída
- Registrar checklist diário
- Informar horímetro inicial e final
- Registrar abastecimento
- Informar problemas ou avarias
- Enviar fotos da operação ou da máquina

### 2.4 Mecânico / Manutenção

Permissões:

- Visualizar máquinas com manutenção pendente
- Criar registros de manutenção
- Atualizar status da manutenção
- Registrar peças utilizadas
- Registrar custo da manutenção
- Anexar fotos e notas

### 2.5 Financeiro

Permissões:

- Visualizar custos por obra
- Lançar despesas
- Controlar pagamentos
- Acompanhar faturamento
- Gerar relatórios financeiros

---

## 3. Módulos Principais do CRM

## 3.1 Dashboard Geral

Tela inicial com visão resumida da operação.

### Indicadores principais:

- Total de obras ativas
- Obras finalizadas no mês
- Máquinas em operação
- Máquinas paradas
- Máquinas em manutenção
- Custo total por obra
- Consumo de combustível no mês
- Horas trabalhadas por máquina
- Ordens de serviço abertas
- Ordens de serviço concluídas
- Manutenções vencidas ou próximas do vencimento

### Cards sugeridos:

- Obras em andamento
- Máquinas disponíveis
- Máquinas em uso
- Máquinas em manutenção
- Alertas de manutenção
- Alertas de abastecimento
- Pendências operacionais
- Custos do mês

---

## 3.2 Módulo de Obras

Responsável por controlar todas as obras da empresa.

### Cadastro de obra:

- Nome da obra
- Código interno
- Cliente/contratante
- Local/endereço
- Cidade/estado
- Data de início
- Previsão de término
- Status da obra
- Responsável interno
- Tipo de serviço
- Descrição da obra
- Orçamento previsto
- Custo acumulado
- Fotos e documentos

### Status da obra:

- Planejada
- Em andamento
- Pausada
- Finalizada
- Cancelada

### Tipos de serviço:

- Terraplanagem
- Escavação
- Demolição
- Pavimentação
- Drenagem
- Nivelamento de terreno
- Transporte de materiais
- Compactação de solo
- Locação com operador
- Outros

### Funcionalidades:

- Criar obra
- Editar obra
- Vincular máquinas
- Vincular operadores
- Criar ordens de serviço
- Registrar evolução diária
- Anexar fotos
- Anexar documentos
- Visualizar custos
- Gerar relatório da obra

---

## 3.3 Módulo de Máquinas

Responsável pelo controle individual de cada máquina ou equipamento.

### Cadastro de máquina:

- Nome da máquina
- Tipo de máquina
- Modelo
- Marca
- Ano
- Placa ou identificação interna
- Número de série
- Status atual
- Horímetro atual
- Custo por hora
- Consumo médio
- Obra atual vinculada
- Operador atual
- Data da última manutenção
- Próxima manutenção prevista
- Documentos
- Fotos

### Tipos de máquina:

- Escavadeira hidráulica
- Retroescavadeira
- Mini escavadeira
- Pá carregadeira
- Bobcat
- Rolo compactador
- Motoniveladora
- Trator de esteira
- Caminhão basculante
- Caminhão pipa
- Compactador
- Compressor
- Outros equipamentos

### Status da máquina:

- Disponível
- Em operação
- Em manutenção
- Parada
- Indisponível
- Vendida

### Funcionalidades:

- Cadastro completo da máquina
- Histórico de obras
- Histórico de operadores
- Histórico de manutenção
- Histórico de abastecimento
- Controle de horímetro
- Controle de documentação
- Alertas preventivos
- Relatório de produtividade

---

## 3.4 Módulo de Operadores

Responsável pelo cadastro e controle dos operadores.

### Cadastro de operador:

- Nome completo
- CPF
- Telefone
- E-mail
- Cargo/função
- CNH
- Categoria da CNH
- Validade da CNH
- Máquinas autorizadas
- Status
- Documentos
- Observações

### Status do operador:

- Ativo
- Inativo
- Afastado
- Férias
- Desligado

### Funcionalidades:

- Vincular operador à máquina
- Vincular operador à obra
- Histórico de operação
- Controle de documentos
- Alertas de CNH vencendo
- Registro de ocorrências

---

## 3.5 Módulo de Ordem de Serviço

Responsável pela criação e controle das atividades operacionais.

### Cadastro de OS:

- Número da OS
- Obra vinculada
- Máquina vinculada
- Operador responsável
- Tipo de serviço
- Data de abertura
- Data prevista
- Data de conclusão
- Status
- Prioridade
- Descrição do serviço
- Fotos antes/depois
- Observações

### Status da OS:

- Aberta
- Em execução
- Pausada
- Concluída
- Cancelada

### Prioridade:

- Baixa
- Média
- Alta
- Urgente

### Funcionalidades:

- Criar OS
- Atribuir operador
- Atribuir máquina
- Registrar início e fim
- Registrar fotos
- Registrar observações
- Gerar PDF da OS
- Finalizar OS

---

## 3.6 Módulo de Checklist Diário

Usado principalmente pelo operador antes e depois da operação.

### Checklist antes da operação:

- Nível de óleo
- Nível de água
- Nível de combustível
- Pneus/esteiras
- Sistema hidráulico
- Freios
- Luzes
- Buzina
- Vazamentos
- Condição geral da máquina
- Horímetro inicial
- Foto inicial

### Checklist após operação:

- Horímetro final
- Consumo estimado
- Avarias identificadas
- Vazamentos
- Ruídos anormais
- Necessidade de manutenção
- Foto final
- Observações do operador

### Funcionalidades:

- Checklist via celular
- Registro com data e hora
- Upload de fotos
- Alerta automático para manutenção
- Histórico por máquina
- Histórico por operador

---

## 3.7 Módulo de Horímetro

Responsável por controlar as horas trabalhadas por máquina.

### Campos:

- Máquina
- Obra
- Operador
- Data
- Horímetro inicial
- Horímetro final
- Total de horas trabalhadas
- Observações

### Regras:

- Horímetro final não pode ser menor que o inicial
- O sistema deve calcular automaticamente as horas trabalhadas
- As horas devem impactar o custo da obra
- As horas devem alimentar a manutenção preventiva

### Fórmula:

```txt
Horas Trabalhadas = Horímetro Final - Horímetro Inicial
Custo Operacional = Horas Trabalhadas x Custo por Hora da Máquina
```

---

## 3.8 Módulo de Combustível

Responsável pelo controle de abastecimento.

### Cadastro de abastecimento:

- Máquina
- Obra
- Operador
- Data
- Quantidade de litros
- Valor por litro
- Valor total
- Horímetro no abastecimento
- Posto/fornecedor
- Comprovante
- Observações

### Funcionalidades:

- Controle de consumo por máquina
- Controle de consumo por obra
- Cálculo de custo por litro
- Média de consumo por hora
- Relatório mensal
- Anexo de comprovantes

---

## 3.9 Módulo de Manutenção

Responsável por manutenções preventivas e corretivas.

### Tipos de manutenção:

- Preventiva
- Corretiva
- Emergencial
- Revisão programada

### Cadastro de manutenção:

- Máquina
- Tipo de manutenção
- Data de abertura
- Data de conclusão
- Responsável
- Oficina ou mecânico
- Descrição do problema
- Peças utilizadas
- Custo de peças
- Custo de mão de obra
- Custo total
- Horímetro da máquina
- Status
- Fotos
- Notas fiscais

### Status da manutenção:

- Aberta
- Em análise
- Em execução
- Aguardando peça
- Concluída
- Cancelada

### Alertas automáticos:

- Manutenção por horímetro
- Manutenção por data
- Documentação vencendo
- Máquina parada há muitos dias
- Custo de manutenção acima do previsto

---

## 3.10 Módulo Financeiro Operacional

Responsável por controlar custos e receitas internas.

### Custos por obra:

- Combustível
- Horas de máquina
- Mão de obra
- Manutenção
- Peças
- Transporte
- Alimentação
- Hospedagem
- Pedágios
- Outros custos

### Receitas:

- Valor contratado
- Medições
- Pagamentos recebidos
- Saldo pendente

### Indicadores:

- Custo total da obra
- Receita total
- Margem estimada
- Lucro/prejuízo
- Custo por máquina
- Custo por operador
- Custo por hora trabalhada

---

## 3.11 Módulo de Documentos e Fotos

Central para armazenar arquivos importantes.

### Documentos possíveis:

- Contratos
- Notas fiscais
- Comprovantes de abastecimento
- Fotos da obra
- Fotos da máquina
- Fotos de checklist
- Documentos de operadores
- Documentos de máquinas
- Relatórios PDF

### Organização:

```txt
Documentos
├── Obras
│   └── Nome da Obra
├── Máquinas
│   └── Nome da Máquina
├── Operadores
│   └── Nome do Operador
└── Financeiro
    └── Comprovantes
```

---

## 4. Estrutura de Frontend

## 4.1 Páginas principais

```txt
/src
├── pages
│   ├── Dashboard
│   ├── Obras
│   ├── DetalheObra
│   ├── Maquinas
│   ├── DetalheMaquina
│   ├── Operadores
│   ├── OrdensServico
│   ├── Checklist
│   ├── Manutencoes
│   ├── Combustivel
│   ├── Financeiro
│   ├── Relatorios
│   ├── Documentos
│   └── Configuracoes
```

## 4.2 Componentes principais

```txt
/components
├── Sidebar
├── Header
├── CardIndicador
├── TabelaObras
├── TabelaMaquinas
├── TabelaOperadores
├── StatusBadge
├── ModalCadastro
├── UploadArquivo
├── FiltroPeriodo
├── GraficoCustos
├── GraficoHoras
├── GraficoCombustivel
└── BotaoGerarPDF
```

## 4.3 Layout sugerido

### Sidebar:

- Dashboard
- Obras
- Máquinas
- Operadores
- Ordens de Serviço
- Checklist Diário
- Combustível
- Manutenção
- Financeiro
- Relatórios
- Documentos
- Configurações

### Estilo visual:

- Interface limpa e profissional
- Tema escuro ou claro
- Cores sugeridas:
  - Azul escuro para confiança
  - Laranja para ação e máquinas
  - Cinza para áreas operacionais
  - Verde para status concluído
  - Vermelho para alertas

---

## 5. Estrutura de Backend

## 5.1 Rotas principais

```txt
/api/auth
/api/users
/api/obras
/api/maquinas
/api/operadores
/api/ordens-servico
/api/checklists
/api/horimetros
/api/combustivel
/api/manutencoes
/api/financeiro
/api/documentos
/api/relatorios
```

## 5.2 Serviços internos

```txt
/services
├── AuthService
├── ObraService
├── MaquinaService
├── OperadorService
├── OrdemServicoService
├── ChecklistService
├── HorimetroService
├── CombustivelService
├── ManutencaoService
├── FinanceiroService
├── DocumentoService
└── RelatorioService
```

---

## 6. Modelagem de Banco de Dados

## 6.1 Tabela users

```txt
id
nome
email
senha_hash
perfil
status
created_at
updated_at
```

## 6.2 Tabela obras

```txt
id
nome
codigo
cliente_contratante
endereco
cidade
estado
data_inicio
data_previsao_termino
data_finalizacao
status
tipo_servico
responsavel_id
orcamento_previsto
custo_acumulado
descricao
created_at
updated_at
```

## 6.3 Tabela maquinas

```txt
id
nome
tipo
marca
modelo
ano
identificacao
numero_serie
status
horimetro_atual
custo_hora
consumo_medio
obra_atual_id
operador_atual_id
data_ultima_manutencao
data_proxima_manutencao
created_at
updated_at
```

## 6.4 Tabela operadores

```txt
id
nome
cpf
telefone
email
cnh
categoria_cnh
validade_cnh
status
observacoes
created_at
updated_at
```

## 6.5 Tabela ordens_servico

```txt
id
numero
obra_id
maquina_id
operador_id
tipo_servico
status
prioridade
descricao
data_abertura
data_prevista
data_conclusao
created_at
updated_at
```

## 6.6 Tabela checklists

```txt
id
maquina_id
operador_id
obra_id
data
horimetro_inicial
horimetro_final
nivel_oleo
nivel_agua
nivel_combustivel
pneus_esteiras
sistema_hidraulico
freios
luzes
buzina
vazamentos
avarias
observacoes
created_at
updated_at
```

## 6.7 Tabela abastecimentos

```txt
id
maquina_id
obra_id
operador_id
data
litros
valor_litro
valor_total
horimetro
fornecedor
comprovante_url
observacoes
created_at
updated_at
```

## 6.8 Tabela manutencoes

```txt
id
maquina_id
tipo
status
data_abertura
data_conclusao
responsavel_id
oficina
horimetro
descricao
pecas_utilizadas
custo_pecas
custo_mao_obra
custo_total
observacoes
created_at
updated_at
```

## 6.9 Tabela financeiro

```txt
id
obra_id
tipo
categoria
descricao
valor
data_lancamento
data_vencimento
status
comprovante_url
created_at
updated_at
```

## 6.10 Tabela documentos

```txt
id
entidade_tipo
entidade_id
nome_arquivo
tipo_arquivo
url
categoria
created_at
updated_at
```

---

## 7. Fluxos Operacionais

## 7.1 Fluxo de criação de obra

```txt
1. Administrador ou gestor cria a obra
2. Define responsável interno
3. Define orçamento previsto
4. Vincula máquinas necessárias
5. Vincula operadores
6. Cria ordens de serviço
7. Acompanha custos e evolução
8. Finaliza obra
9. Gera relatório final
```

## 7.2 Fluxo diário do operador

```txt
1. Operador acessa o sistema pelo celular
2. Visualiza máquina e obra atribuídas
3. Preenche checklist inicial
4. Informa horímetro inicial
5. Executa a operação
6. Preenche horímetro final
7. Registra abastecimento, se houver
8. Informa problemas ou avarias
9. Envia fotos, se necessário
```

## 7.3 Fluxo de manutenção

```txt
1. Sistema identifica alerta ou operador informa problema
2. Gestor abre manutenção
3. Máquina muda para status Em Manutenção
4. Mecânico registra diagnóstico
5. Registra peças e custos
6. Finaliza manutenção
7. Máquina volta para Disponível ou Em Operação
```

## 7.4 Fluxo financeiro por obra

```txt
1. Obra recebe orçamento previsto
2. Horas de máquinas geram custo automático
3. Abastecimentos geram custo automático
4. Manutenções podem ser vinculadas à obra
5. Financeiro lança despesas adicionais
6. Sistema calcula custo acumulado
7. Gestor acompanha margem estimada
```

---

## 8. Regras de Negócio

- Uma máquina só pode estar vinculada a uma obra ativa por vez.
- Uma máquina em manutenção não pode ser atribuída a uma nova OS operacional.
- Horímetro final nunca pode ser menor que horímetro inicial.
- Checklist diário deve ser obrigatório para máquinas em operação.
- Abastecimento deve estar vinculado a uma máquina.
- Custos de combustível devem impactar a obra vinculada.
- Manutenção preventiva deve gerar alerta automático.
- Operador com CNH vencida deve gerar alerta.
- Máquina sem checklist diário deve aparecer como pendência.
- Toda OS concluída deve ter data de conclusão.
- Relatórios devem poder ser exportados em PDF.

---

## 9. Relatórios Necessários

### Relatórios operacionais:

- Relatório geral de obras
- Relatório de máquinas em operação
- Relatório de máquinas paradas
- Relatório de horímetro por máquina
- Relatório de produtividade por obra
- Relatório de checklist diário
- Relatório de ordens de serviço

### Relatórios financeiros:

- Custo por obra
- Custo por máquina
- Custo por operador
- Consumo de combustível
- Manutenções por período
- Lucro/prejuízo estimado por obra
- Despesas mensais

### Relatórios de manutenção:

- Máquinas com manutenção pendente
- Máquinas com manutenção vencida
- Histórico de manutenção por máquina
- Custo de manutenção por período

---

## 10. Estrutura de Arquivos Recomendada

```txt
├── gemini.md
├── task_plan.md
├── findings.md
├── progress.md
├── .env
├── architecture
│   ├── pop-obras.md
│   ├── pop-maquinas.md
│   ├── pop-operadores.md
│   ├── pop-ordens-servico.md
│   ├── pop-checklist.md
│   ├── pop-combustivel.md
│   ├── pop-manutencao.md
│   ├── pop-financeiro.md
│   └── pop-relatorios.md
├── src
│   ├── pages
│   ├── components
│   ├── services
│   ├── hooks
│   ├── utils
│   └── styles
├── server
│   ├── routes
│   ├── controllers
│   ├── services
│   ├── models
│   ├── middlewares
│   └── database
└── .tmp
```

---

## 11. Arquivos de Memória do Projeto

## 11.1 task_plan.md

```md
# Plano de Tarefas — CRM Obras e Máquinas

## Fase 1 — Visão
- [ ] Confirmar módulos principais
- [ ] Confirmar perfis de usuário
- [ ] Confirmar regras de negócio
- [ ] Confirmar dados obrigatórios

## Fase 2 — Link
- [ ] Configurar banco de dados
- [ ] Configurar autenticação
- [ ] Configurar upload de arquivos
- [ ] Configurar geração de PDF

## Fase 3 — Arquitetura
- [ ] Criar estrutura de frontend
- [ ] Criar estrutura de backend
- [ ] Criar models
- [ ] Criar rotas
- [ ] Criar dashboards

## Fase 4 — Estilo
- [ ] Criar layout profissional
- [ ] Criar cards de indicadores
- [ ] Criar tabelas filtráveis
- [ ] Criar telas responsivas

## Fase 5 — Gatilho
- [ ] Deploy
- [ ] Testes finais
- [ ] Documentação
- [ ] Treinamento da equipe
```

## 11.2 findings.md

```md
# Descobertas e Restrições

- O sistema será interno, sem área do cliente.
- O CRM precisa controlar obras, máquinas, operadores, manutenção e financeiro.
- O horímetro será um ponto central para custos e manutenção.
- O checklist diário será essencial para segurança e histórico operacional.
- Relatórios em PDF serão necessários para acompanhamento administrativo.
```

## 11.3 progress.md

```md
# Progresso do Projeto

## Inicialização
- Estrutura inicial do CRM definida.
- Módulos principais organizados.
- Regras de negócio iniciais documentadas.
- Banco de dados inicial sugerido.
```

## 11.4 gemini.md

```md
# Constituição do Projeto — CRM Obras e Máquinas

## Objetivo
Criar um CRM interno para controle operacional e financeiro de uma empresa de obras que utiliza máquinas.

## Invariantes Arquiteturais
- Não criar lógica de negócio sem schema definido.
- Não permitir horímetro final menor que horímetro inicial.
- Não permitir máquina em manutenção ser vinculada a OS operacional.
- Checklist diário obrigatório para operação de máquina.
- Todos os custos devem ser rastreáveis por obra.

## Entidades Principais
- Usuários
- Obras
- Máquinas
- Operadores
- Ordens de Serviço
- Checklists
- Abastecimentos
- Manutenções
- Financeiro
- Documentos

## Regras de Segurança
- Acesso por login e senha.
- Permissões por perfil.
- Logs de alteração em dados críticos.
- Uploads devem ser validados.
- Relatórios financeiros restritos ao administrador e financeiro.
```

---

## 12. MVP Recomendado

Para a primeira versão, recomenda-se criar o sistema com os seguintes módulos:

### MVP 1:

- Login
- Dashboard
- Cadastro de obras
- Cadastro de máquinas
- Cadastro de operadores
- Ordens de serviço
- Checklist diário
- Controle de horímetro
- Controle de combustível
- Manutenção
- Relatórios básicos

### MVP 2:

- Financeiro completo
- Upload de documentos
- Geração avançada de PDF
- Alertas automáticos
- Histórico completo por máquina
- Gráficos avançados

### MVP 3:

- Aplicativo/PWA para operadores
- Notificações automáticas
- Integração com WhatsApp ou e-mail
- Controle de estoque de peças
- Controle de fornecedores

---

## 13. Sugestão de Dashboard

### Topo:

- Obras ativas
- Máquinas em operação
- Máquinas em manutenção
- Custo mensal

### Meio:

- Gráfico de custo por obra
- Gráfico de combustível por máquina
- Gráfico de horas trabalhadas

### Parte inferior:

- Últimas ordens de serviço
- Próximas manutenções
- Checklists pendentes
- Alertas críticos

---

## 14. Sugestão de Tecnologias

### Frontend:

- React
- Vite
- Tailwind CSS
- React Router
- Recharts
- React Hook Form

### Backend:

- Node.js
- Express
- Prisma ORM
- PostgreSQL
- JWT Auth
- Multer ou storage em nuvem

### Deploy:

- Vercel para frontend
- Render, Railway ou VPS para backend
- Supabase ou PostgreSQL dedicado para banco

---

## 15. Próximos Passos

1. Confirmar tipos de máquinas usadas pela empresa.
2. Confirmar se haverá controle de estoque de peças.
3. Confirmar se o operador usará celular em campo.
4. Confirmar se terá geração automática de PDF.
5. Confirmar se o financeiro será simples ou completo.
6. Definir o layout visual.
7. Iniciar o projeto com os arquivos de memória: `task_plan.md`, `findings.md`, `progress.md` e `gemini.md`.

---

## 16. Resumo Final

Este CRM foi pensado para uma empresa de obras que opera com máquinas e precisa centralizar sua gestão interna. O sistema controla desde o cadastro da obra até o custo operacional por máquina, incluindo horímetro, combustível, operadores, manutenção, ordens de serviço, documentos e relatórios.

A estrutura segue uma lógica modular, segura e escalável, permitindo iniciar com um MVP simples e evoluir para um sistema completo com automações, relatórios avançados e uso em campo por operadores.
