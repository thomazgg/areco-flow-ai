# Areco Flow AI

**Automação empresarial assistida por IA, com revisão humana, validação e controle de permissões.**

[GitHub](https://github.com/thomazgg/areco-flow-ai)
[Youtube](https://youtu.be/Wii0Il1gl1g)

Protótipo desenvolvido para o desafio de Front-end Design Engineer da Areco. A proposta é transformar descrições em linguagem natural em fluxos visuais de automação, permitindo que pessoas revisem, editem e autorizem sua publicação.

> **A IA sugere. A pessoa revisa e decide.**

---

## Visão geral

**Problema:** configurar automações exige conhecimento técnico sobre gatilhos, condições, campos e ações.

**Público:** analistas e gestores que conhecem os processos empresariais, mas não necessariamente sua implementação técnica.

**Hipótese:** transformar descrições em fluxos visuais editáveis pode reduzir o esforço de configuração e facilitar a compreensão das automações.

### Fluxo principal

| Etapa | Responsável | Descrição |
|:---:|:---:|---|
| **01** | Pessoa | Descreve o processo em linguagem natural. |
| **02** | IA | Interpreta a solicitação e propõe um fluxo. |
| **03** | Pessoa | Revisa, edita ou remove etapas. |
| **04** | Sistema | Valida campos, configurações e permissões. |
| **05** | Pessoa | Analisa o resumo e os possíveis impactos. |
| **06** | Pessoa | Confirma explicitamente a publicação. |
| **07** | Sistema | Atualiza o status e registra o evento de auditoria. |

> **Regra de publicação:** A publicação exige confirmação de uma pessoa autorizada.

---

## Páginas

| Página | Rota | Funcionalidade |
|---|---|---|
| Dashboard | `/dashboard` | Indicadores, atividades e visão geral. |
| Automações | `/automations` | Listagem e gerenciamento. |
| Criar | `/automations/new` | Prompt e geração simulada de fluxos. |
| Editor | `/automations/:id` | Edição, validação e publicação. |
| Não encontrada | `*` | Tratamento de rotas inválidas. |

---

## Arquitetura

A aplicação utiliza uma estrutura modular, com separação entre páginas, componentes, dados, hooks e estilos.

### AppLayout

Estrutura compartilhada das páginas internas, responsável por:

- `MenuTopbar`: cabeçalho e controle do perfil.
- `MenuSidebar`: navegação lateral responsiva.
- `Outlet`: renderização das páginas via React Router.
- `Outlet Context`: compartilhamento do perfil e alteração de permissões.
- `useGlobalShortcuts`: atalhos globais.
- Estado da sidebar e menu mobile.
- Ocultação da sidebar durante a criação de automações.

A página de erro 404 utiliza uma rota independente, sem o layout principal.

### Estrutura de diretórios

| Diretório | Responsabilidade |
|---|---|
| `app/` | Layout e roteamento. |
| `components/ui/` | Componentes reutilizáveis. |
| `components/layout/` | Elementos estruturais. |
| `components/automation/` | Componentes de automação. |
| `components/utils/` | Elementos auxiliares. |
| `data/` | Dados fictícios e configurações. |
| `hooks/` | Lógica reutilizável. |
| `pages/` | Composição das páginas. |
| `styles/` | Tokens e estilos globais. |

---

## IA, validação e permissões

A geração é simulada localmente, sem conexão com modelos externos.

| IA pode | Pessoa decide | IA não pode |
|---|---|---|
| Interpretar prompts | Revisar sugestões | Publicar sozinha |
| Sugerir etapas | Editar configurações | Conceder permissões |
| Explicar propostas | Corrigir erros | Inventar recursos |
| Apontar ambiguidades | Autorizar publicação | Executar ações reais |

**Perfis simulados:**
- `Analyst`: cria e edita rascunhos.
- `Manager`: aprova e publica.

**Validações:** campos disponíveis, configurações obrigatórias, ações permitidas e permissões do usuário.

Erros críticos bloqueiam a publicação. A ativação exige confirmação explícita e gera um registro fictício de auditoria.

---

## Escopo e limitações

**Implementado no protótipo:**
- Dashboard e listagem de automações.
- Geração simulada por linguagem natural.
- Editor visual de workflows.
- Edição de condições e ações.
- Validação e controle de permissões.
- Revisão e confirmação de publicação.
- Histórico fictício de auditoria.

**Fora do escopo:**
- Backend e banco de dados real.
- Integrações com ERP ou APIs externas.
- Modelo de IA conectado.
- Autenticação real.
- Execução de automações e notificações.
- Gestão avançada de usuários.

Todos os dados, usuários, permissões e eventos são fictícios.

---

## Tecnologias

| Tecnologia | Aplicação |
|---|---|
| React | Interface baseada em componentes |
| TypeScript | Tipagem estática |
| Vite | Desenvolvimento e build |
| Tailwind CSS | Estilização |
| React Router | Navegação |
| Motion | Animações |
| Lucide React | Ícones |
| Class Variance Authority | Variantes de componentes |

---

## Instalação

**Requisitos:** Node.js e npm.

```bash
git clone https://github.com/thomazgg/areco-flow-ai.git
cd areco-flow-ai
npm install
npm run dev
```

**Comandos adicionais:**

```bash
npm run build    # Build de produção
npm run preview  # Pré-visualização
npm run lint     # Verificação de código
```

---

## Uso de IA no desenvolvimento

Ferramentas de IA generativa foram utilizadas como apoio na exploração de soluções, revisão de código, identificação de problemas e aprimoramento da interface.

As sugestões foram analisadas, testadas e adaptadas durante o desenvolvimento. As decisões finais de arquitetura, implementação e experiência permaneceram sob responsabilidade do desenvolvedor.

---

## Próximas evoluções

1. Integração com um modelo real de IA.
2. Backend e persistência de dados.
3. Integrações com sistemas empresariais.
4. Autenticação e permissões reais.
5. Ampliação do catálogo de automações.
6. Testes de usabilidade com usuários.

---

**Areco Flow AI — Inteligência artificial para simplificar processos, sem retirar o controle de quem decide.**
