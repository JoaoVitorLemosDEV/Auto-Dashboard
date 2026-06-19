# Auto Dashboard

Dashboard moderno construído com React 19, Vite, TailwindCSS e shadcn/ui.

## Tecnologias

- **React 19** + **TypeScript**
- **Vite** — build tool
- **TailwindCSS v4** — estilização
- **shadcn/ui** — componentes de UI
- **React Router v7** — navegação
- **Recharts** — gráficos interativos
- **TanStack Table** — tabelas com sorting/filtering
- **next-themes** — dark/light mode
- **Sonner** — notificações toast
- **Lucide React** — ícones

## Estrutura

```
src/
├── components/       # Componentes reutilizáveis (Sidebar, Header, Charts, Table...)
│   └── ui/           # Primitivos shadcn/ui
├── layouts/          # DashboardLayout (Sidebar + Header wrapper)
├── pages/            # Dashboard, Projetos, Configurações, Ajuda
├── routes/           # Definição de rotas
├── hooks/            # use-mobile
└── services/         # Camada de serviços
```

## Páginas

| Rota | Página |
|------|--------|
| `/` | Dashboard — cards, gráfico de área, tabela de dados |
| `/projetos` | Projetos |
| `/configuracoes` | Configurações |
| `/ajuda` | Ajuda |

## Como rodar

```bash
# Instalar dependências
bun install

# Dev server (localhost:5173)
bun dev

# Build de produção
bun build

# Preview do build
bun preview
```

## Scripts

| Comando | Descrição |
|---------|-----------|
| `bun dev` | Inicia servidor de desenvolvimento |
| `bun build` | Checagem de tipos + build |
| `bun lint` | ESLint |
| `bun format` | Prettier em arquivos TS/TSX |
| `bun typecheck` | Apenas checagem de tipos |
