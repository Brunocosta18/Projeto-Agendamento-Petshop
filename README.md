# Mundo Pet · Agenda de Atendimentos

Sistema de agendamento para pet shop com tema dark, validação estrita e prevenção de conflitos de horário.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript 5** (tipagem estrita)
- **Tailwind CSS 4** + **shadcn/ui**
- **react-hook-form** + **zod** (formulário + validação)
- **date-fns** (manipulação de datas)
- **lucide-react** (ícones)

## Pré-requisitos

- **Node.js 20+** (recomendado 22 LTS) — https://nodejs.org
- **npm 10+** (já vem com Node) ou **pnpm** / **bun** (opcionais, mais rápidos)

## Como rodar localmente (passo a passo)

### 1. Descompacte o arquivo

```bash
unzip mundo-pet-agenda.zip
cd mundo-pet-agenda
```

### 2. Instale as dependências

Escolha **um** dos gerenciadores abaixo:

```bash
# Opção A — npm (padrão, já vem com Node.js)
npm install

# Opção B — pnpm (mais rápido e econômico em disco)
npm install -g pnpm   # instala o pnpm uma única vez
pnpm install

# Opção C — bun (o mais rápido de todos)
# Instale o bun primeiro: https://bun.sh
bun install
```

### 3. Rode o servidor de desenvolvimento

```bash
npm run dev     # ou: pnpm dev  /  bun run dev
```

### 4. Abra no navegador

```
http://localhost:3000
```

Pronto! Você verá a agenda do Mundo Pet com alguns agendamentos de exemplo já carregados.

## Estrutura do projeto

```
mundo-pet-agenda/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Layout raiz (força tema dark)
│   │   ├── page.tsx                # Renderiza <AgendaDashboard />
│   │   └── globals.css             # Tailwind + tokens de tema
│   │
│   ├── components/
│   │   ├── agenda/                 # Módulo Agenda
│   │   │   ├── AgendaDashboard.tsx # Pai: estado global + filtragem
│   │   │   ├── DateSelector.tsx    # Header com navegação de datas
│   │   │   ├── PeriodSection.tsx   # Agrupa Manhã / Tarde / Noite
│   │   │   ├── AppointmentCard.tsx # Card individual + botão excluir
│   │   │   └── ScheduleModal.tsx   # Modal acessível p/ novo agendamento
│   │   │
│   │   └── ui/                     # Componentes shadcn/ui usados
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── textarea.tsx
│   │       ├── toast.tsx
│   │       └── toaster.tsx
│   │
│   ├── hooks/
│   │   ├── use-appointments.ts     # Estado da agenda (CRUD + regras)
│   │   └── use-toast.ts            # Notificações toast
│   │
│   └── lib/
│       ├── types.ts                # Tipagens estritas
│       ├── schema.ts               # Schema Zod com validações pt-BR
│       ├── appointments.ts         # Utilitários de datas/turnos/agrupamento
│       └── utils.ts                # cn() helper do shadcn
│
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── README.md
```

## Funcionalidades

### Agenda
- Agendamentos agrupados por turno:
  - **Manhã** (09h - 12h) — ícone Sunrise
  - **Tarde** (13h - 18h) — ícone Sunset
  - **Noite** (18h - 21h) — ícone Moon
- Cada card mostra: horário, nome do pet, tutor, serviço, telefone e botão excluir
- Navegação entre datas: anterior / hoje / próximo

### Modal "Agende um atendimento"
- Overlay escuro bloqueando o fundo
- Foco inicial no primeiro input (Nome do tutor)
- Fecha com ESC, no X ou clicando fora
- 6 campos obrigatórios: tutor, pet, telefone, serviço, data, hora
- Validação Zod com mensagens em português abaixo de cada campo
- **Bloqueia conflito** de horário na mesma data (toast de erro)
- **Valida janela** de atendimento (apenas 09h às 21h)

### Responsividade
- Layout mobile-first
- Modal vira bottom sheet em telas pequenas
- Cards reorganizam verticalmente em mobile

## Scripts disponíveis

```bash
npm run dev       # Servidor de desenvolvimento (porta 3000)
npm run build     # Build de produção
npm run start     # Servidor de produção (após build)
npm run lint      # Verificação ESLint
```

## Próximos passos sugeridos

1. **Persistência**: substituir o hook `useAppointments` por chamadas a uma API route + Prisma
2. **Edição**: adicionar botão "Editar" no `AppointmentCard` que abre o modal em modo edição
3. **Filtros**: busca por nome do pet/tutor e visão semanal
4. **Persistência local**: usar `localStorage` no hook para manter dados entre recargas

## Licença

Projeto de demonstração — livre para uso educacional.
