# 💰 Finance Pro - Aplicação de Gestão Financeira Pessoal

Uma aplicação web elegante e completa para controle de finanças pessoais, construída com tecnologias modernas e design premium.

## 🎯 Visão Geral

Finance Pro é uma solução sofisticada para gerenciar receitas, despesas, contas e gerar relatórios financeiros. A aplicação oferece uma interface intuitiva e refinada, com recursos avançados para análise e controle financeiro.

## ✨ Funcionalidades Principais

### 📊 Dashboard
- **Cards de Resumo**: Visualização rápida de saldo total, receitas, despesas e número de transações
- **Gráficos Interativos**:
  - Fluxo de caixa mensal (gráfico de linha)
  - Receitas vs Despesas (gráfico de barras)
  - Distribuição por categoria (gráfico de pizza)
- **Indicadores em Tempo Real**: Atualização automática dos dados

### 💳 Gerenciamento de Transações
- **CRUD Completo**: Criar, ler, atualizar e deletar transações
- **Tipos de Transação**: Receitas e despesas
- **Status de Transação**: Pendente, concluído, cancelado
- **Filtros Avançados**:
  - Por tipo (receita/despesa)
  - Por categoria
  - Por conta
  - Por período (data inicial e final)
  - Busca por descrição
- **Tabela Elegante**: Visualização clara de todas as transações

### 🏷️ Categorias
- Gerenciamento de categorias personalizadas
- Cores e ícones customizáveis
- Suporte a categorias de receita e despesa

### 💰 Contas Financeiras
- Suporte a múltiplas contas (conta corrente, poupança, carteira, etc.)
- Saldo individual por conta
- Cores personalizáveis para identificação rápida

### 📈 Relatórios
- Gráficos de evolução mensal
- Análise por categoria
- Exportação de dados

### 🔐 Autenticação e Segurança
- Autenticação via Supabase
- Proteção de rotas autenticadas
- Isolamento de dados por usuário
- Sessão segura com cookies

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19**: Framework JavaScript moderno
- **TypeScript**: Tipagem estática para maior segurança
- **Tailwind CSS 4**: Estilização utilitária
- **shadcn/ui**: Componentes acessíveis e customizáveis
- **Recharts**: Gráficos interativos
- **Wouter**: Roteamento leve
- **date-fns**: Manipulação de datas

### Backend
- **Express 4**: Framework web rápido
- **TypeScript**: Tipagem estática
- **Supabase**: Banco de dados PostgreSQL gerenciado
- **Drizzle ORM**: ORM type-safe
- **tRPC/REST API**: Comunicação cliente-servidor

### Banco de Dados
- **PostgreSQL** (via Supabase)
- **Migrations automáticas** com Drizzle Kit

### Deployment
- **Manus WebDev**: Hosting gerenciado
- **Autoscale**: Escalabilidade automática

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- pnpm 10+

### Passos

1. **Clone o repositório**
```bash
git clone https://github.com/mobilecosta/finance-app-angular.git
cd finance-app-angular
```

2. **Instale as dependências**
```bash
pnpm install
```

3. **Configure as variáveis de ambiente**
```bash
# Crie um arquivo .env.local com as seguintes variáveis:
VITE_SUPABASE_URL=sua_url_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
DATABASE_URL=sua_url_banco_dados
SUPABASE_SERVICE_ROLE_KEY=sua_chave_servico
```

4. **Inicie o servidor de desenvolvimento**
```bash
pnpm dev
```

5. **Acesse a aplicação**
Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🗄️ Estrutura do Projeto

```
finance-app-angular/
├── client/                          # Frontend React
│   ├── src/
│   │   ├── pages/                  # Páginas da aplicação
│   │   │   ├── Dashboard.tsx       # Dashboard com gráficos
│   │   │   ├── Transactions.tsx    # Gerenciamento de transações
│   │   │   ├── Login.tsx           # Página de login
│   │   │   └── Home.tsx            # Página inicial
│   │   ├── components/             # Componentes reutilizáveis
│   │   ├── contexts/               # Contextos React
│   │   ├── hooks/                  # Hooks customizados
│   │   │   └── useFinanceApi.ts   # Hook para API de finanças
│   │   ├── lib/                    # Utilitários
│   │   ├── config/                 # Configurações
│   │   ├── App.tsx                 # Componente raiz
│   │   └── index.css               # Estilos globais
│   └── index.html
├── server/                          # Backend Express
│   ├── services/                   # Serviços de negócio
│   │   ├── auth.service.ts        # Autenticação
│   │   ├── accounts.service.ts    # Contas
│   │   ├── categories.service.ts  # Categorias
│   │   └── transactions.service.ts # Transações
│   ├── routes/                     # Rotas Express
│   │   ├── auth.ts                # Rotas de autenticação
│   │   └── finance.ts             # Rotas de finanças
│   ├── db.ts                       # Helpers de banco de dados
│   ├── routers.ts                  # Rotas tRPC (legado)
│   └── _core/                      # Configuração interna
├── drizzle/                         # Migrations e schema
│   ├── schema.ts                   # Definição do schema
│   └── migrations/                 # Arquivos de migração
├── shared/                          # Código compartilhado
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🚀 Funcionalidades Implementadas

### ✅ Concluídas
- [x] Autenticação com Supabase
- [x] Dashboard com gráficos
- [x] CRUD de transações
- [x] Filtros avançados
- [x] Gerenciamento de categorias
- [x] Gerenciamento de contas
- [x] Design premium com tema escuro
- [x] Proteção de rotas
- [x] Validação de formulários
- [x] Mensagens de sucesso/erro

### 🔄 Em Desenvolvimento
- [ ] Página de categorias (CRUD)
- [ ] Página de contas (CRUD)
- [ ] Página de fluxo de caixa mensal
- [ ] Página de relatórios avançados
- [ ] Página de configurações/perfil
- [ ] Testes unitários
- [ ] Testes de integração

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona perfeitamente em:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🎨 Design

### Paleta de Cores
- **Primária**: Azul (#3b82f6)
- **Secundária**: Cyan (#06b6d4)
- **Sucesso**: Verde (#10b981)
- **Alerta**: Amarelo (#f59e0b)
- **Erro**: Vermelho (#ef4444)
- **Fundo**: Slate (#0f172a)

### Tipografia
- **Font**: Inter (via Google Fonts)
- **Tamanhos**: Escalas bem definidas para hierarquia visual

## 🔒 Segurança

- Autenticação segura com Supabase
- Proteção de rotas com verificação de sessão
- Isolamento de dados por usuário
- Validação de entrada no frontend e backend
- CORS configurado adequadamente
- Cookies seguros com HttpOnly

## 📊 API Endpoints

### Autenticação
- `POST /api/auth/signup` - Criar conta
- `POST /api/auth/signin` - Login
- `POST /api/auth/signout` - Logout
- `GET /api/auth/user` - Obter usuário atual

### Transações
- `GET /api/transactions` - Listar transações
- `POST /api/transactions` - Criar transação
- `PUT /api/transactions/:id` - Atualizar transação
- `DELETE /api/transactions/:id` - Deletar transação

### Categorias
- `GET /api/categories` - Listar categorias
- `POST /api/categories` - Criar categoria
- `PUT /api/categories/:id` - Atualizar categoria
- `DELETE /api/categories/:id` - Deletar categoria

### Contas
- `GET /api/accounts` - Listar contas
- `POST /api/accounts` - Criar conta
- `PUT /api/accounts/:id` - Atualizar conta
- `DELETE /api/accounts/:id` - Deletar conta

### Dashboard
- `GET /api/dashboard/metrics` - Métricas do dashboard
- `GET /api/dashboard/monthly` - Dados mensais
- `GET /api/dashboard/by-category` - Dados por categoria

## 🧪 Testes

### Executar testes
```bash
pnpm test
```

### Cobertura de testes
```bash
pnpm test:coverage
```

## 📝 Variáveis de Ambiente

```env
# Supabase
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
SUPABASE_SERVICE_ROLE_KEY=sua_chave_servico

# Banco de Dados
DATABASE_URL=postgresql://user:password@host:port/database

# Autenticação
JWT_SECRET=sua_chave_secreta_jwt

# OAuth
VITE_APP_ID=seu_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Análise
VITE_ANALYTICS_ENDPOINT=seu_endpoint_analytics
VITE_ANALYTICS_WEBSITE_ID=seu_website_id
```

## 🚀 Deploy

### Manus WebDev
A aplicação está configurada para deploy automático no Manus WebDev:

1. Crie um checkpoint com `webdev_save_checkpoint`
2. Clique no botão "Publish" na Management UI
3. A aplicação será deployada automaticamente

### Variáveis de Ambiente em Produção
Todas as variáveis de ambiente devem ser configuradas na Management UI do Manus WebDev.

## 📚 Documentação

- [Guia de Desenvolvimento](./docs/DEVELOPMENT.md)
- [Guia de API](./docs/API.md)
- [Guia de Contribuição](./CONTRIBUTING.md)

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Mobile Costa**
- GitHub: [@mobilecosta](https://github.com/mobilecosta)
- Email: seu-email@exemplo.com

## 🙏 Agradecimentos

- [Supabase](https://supabase.com) - Backend e banco de dados
- [Manus](https://manus.im) - Plataforma de desenvolvimento
- [shadcn/ui](https://ui.shadcn.com) - Componentes UI
- [Recharts](https://recharts.org) - Gráficos
- [Tailwind CSS](https://tailwindcss.com) - Estilização

## 📞 Suporte

Para suporte, envie um email para seu-email@exemplo.com ou abra uma issue no GitHub.

---

**Finance Pro** - Gestão Financeira Elegante e Intuitiva ✨
