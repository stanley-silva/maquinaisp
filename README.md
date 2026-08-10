# 🚀 Máquina.ISP — Landing Page de Alta Conversão com Agentes de IA

A **Máquina.ISP** é uma solução completa de Inteligência Artificial desenvolvida exclusivamente para provedores de internet (ISPs). A plataforma automatiza processos críticos de vendas, cobranças, atendimento e retenção de clientes 24 horas por dia, integrando-se diretamente aos sistemas ERP e CRM que o provedor já utiliza.

---

## 🛠️ Tecnologias Utilizadas

- **Core:** [Next.js 16 (App Router)](https://nextjs.org/)
- **UI & Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animações & Ícones:** [Lucide React](https://lucide.dev/)
- **Integração de Leads:** Google Sheets Webhook (Google Apps Script / Webhooks)

---

## 📁 Estrutura do Projeto

```text
c:/Projetos/maquinaisp/
├── app/
│   ├── globals.css         # Variáveis de tema e estilos globais Tailwind CSS
│   ├── layout.tsx          # Layout raiz com injeção de fontes e cabeçalho
│   └── page.tsx            # Página principal agregando todas as seções
├── components/
│   ├── layout/             # Componentes de navegação (Header, Footer)
│   ├── sections/           # Seções da Landing Page (Hero, Section01..06, FAQ)
│   └── ui/                 # Componentes reutilizáveis (Button, Container, Section, AnimatedElement)
├── lib/
│   └── utils.ts            # Utilitários de classes e auxiliares
├── public/
│   └── images/             # Assets de imagens, backgrounds e fotos dos agentes
├── .env.local              # Variáveis de ambiente (URL do Webhook do Google Sheets)
├── README.md               # Documentação técnica do repositório
└── tsconfig.json           # Configurações do TypeScript
```

---

## 🚀 Como Executar o Projeto Localmente

### 1. Pré-requisitos
- Node.js 18+ instalado.

### 2. Instalação de Dependências
```bash
npm install
```

### 3. Execução em Modo de Desenvolvimento
```bash
npm run dev
```
Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## 📊 Configuração de Captura de Leads (Google Sheets)

Para capturar os leads do formulário em tempo real no Google Sheets:

1. Crie um arquivo `.env.local` na raiz do projeto.
2. Defina a variável de ambiente com a URL do seu Webhook:
```env
NEXT_PUBLIC_GOOGLE_SHEETS_URL="https://script.google.com/macros/s/SEU_WEBHOOK_AQUI/exec"
```

---

## 📦 Gerando o Build para Produção (Go Live)

Para validar e gerar o pacote de produção otimizado:

```bash
# Validação de Linting
npm run lint

# Build de Produção
npm run build
```

---

## 📄 Licença e Direitos Autorais

Develcode© 2026 Todos os direitos reservados.
