# Finance App - TODO

## Banco de Dados
- [x] Schema de usuários (já existe)
- [x] Schema de contas financeiras
- [x] Schema de categorias de transações
- [x] Schema de transações (receitas e despesas)
- [x] Migrations e aplicação no banco

## Backend (API REST Express + Supabase)
- [x] Endpoints REST para gerenciar contas
- [x] Endpoints REST para gerenciar categorias
- [x] Endpoints REST para criar/listar/atualizar/deletar transações
- [x] Endpoints REST para cálculos de dashboard (saldo total, receitas, despesas)
- [x] Endpoints REST para fluxo de caixa mensal
- [x] Endpoints REST para relatórios (gráficos por categoria, evolução mensal)
- [x] Middleware de autenticação e proteção de dados por usuário
- [ ] Testes unitários dos endpoints

## Frontend - Design e Layout
- [x] Definir paleta de cores refinada (elegante e premium)
- [ ] Tipografia e fontes Google
- [x] Componentes base com Tailwind e shadcn/ui
- [ ] Layout principal com sidebar/navigation
- [x] Autenticação Supabase (login/signup/logout)
- [x] Página de login com formulário elegante
- [x] Proteção de rotas autenticadas

## Frontend - Páginas
- [x] Dashboard com cards de resumo (saldo, receitas, despesas)
- [x] Gráficos no dashboard (linha, barra, pizza)
- [x] Página de transações (listagem, filtros, busca)
- [x] Modal/formulário de nova transação
- [x] Filtros por data e categoria na página de transações
- [ ] Página de categorias (CRUD)
- [ ] Página de contas (CRUD)
- [ ] Página de fluxo de caixa mensal
- [ ] Página de relatórios com gráficos
- [ ] Página de configurações/perfil

## Funcionalidades Adicionais
- [ ] Filtros por período, categoria, tipo
- [ ] Busca de transações
- [ ] Suporte a múltiplas contas com saldo individual
- [ ] Ícones e cores personalizáveis por categoria
- [ ] Isolamento de dados por usuário
- [ ] Validação de formulários
- [ ] Mensagens de sucesso/erro

## Testes e Validação
- [ ] Testes unitários backend
- [ ] Testes de integração
- [ ] Validação visual do design
- [ ] Testes de responsividade
- [ ] Verificação de performance

## Deployment
- [ ] Configuração Vercel
- [ ] Variáveis de ambiente
- [ ] Checkpoint final
